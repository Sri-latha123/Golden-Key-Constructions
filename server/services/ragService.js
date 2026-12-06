const fs = require('fs');
const path = require('path');
const http = require('http');
const { execFile } = require('child_process');
const mongoose = require('mongoose');
const Project = require('../models/Project');
const fallbackStore = require('../middleware/fallbackStore');

const ROOT_DIR = path.resolve(__dirname, '..', '..');
const NESTED_AI_DIR = path.join(ROOT_DIR, 'Golden-Key-Constructions');
const GOLDENKEY_AI_DIR = fs.existsSync(path.join(ROOT_DIR, 'documents'))
  ? ROOT_DIR
  : NESTED_AI_DIR;
const DOCS_DIR = path.join(GOLDENKEY_AI_DIR, 'documents');
const CHROMA_DIR = path.join(GOLDENKEY_AI_DIR, 'chroma_db');
const RAG_TOOL_PATH = path.join(GOLDENKEY_AI_DIR, 'rag_tool.py');

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he',
  'how', 'in', 'is', 'it', 'its', 'me', 'my', 'of', 'on', 'or', 'that', 'the',
  'this', 'to', 'us', 'was', 'we', 'what', 'when', 'where', 'which', 'who',
  'why', 'will', 'with', 'you', 'your', 'can', 'could', 'would', 'should',
  'tell', 'about', 'give', 'show', 'please', 'does', 'do', 'did', 'have', 'had'
]);

const GREETING_PATTERNS = [
  /^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening)|greetings)[\s!?.]*$/i,
  /^(thanks|thank\s*you|ok|okay|bye|goodbye)[\s!?.]*$/i,
  /^(who\s+are\s+you|what\s+can\s+you\s+do)[\s!?.]*$/i
];

let indexState = {
  chunks: [],
  idf: new Map(),
  docVectors: [],
  lastIndexedAt: null,
  sourcesCount: 0
};

/**
 * Remove <think>...</think> reasoning blocks emitted by Qwen3 models.
 */
function stripThinkingTags(text = '') {
  return String(text)
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .trim();
}

/**
 * Tokenize text into normalized lowercase terms, filtering stop words.
 */
function tokenize(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9₹/\-.\s]/g, ' ')
    .split(/\s+/)
    .map(t => t.replace(/^[.\-/]+|[.\-/]+$/g, ''))
    .filter(t => t.length > 1 && !STOP_WORDS.has(t));
}

/**
 * Split markdown or plain text into coherent, overlapping chunks.
 */
function chunkDocumentText(text, source, maxChunkLen = 750) {
  const sections = String(text)
    .split(/\n(?=#{1,3}\s+)/)
    .map(s => s.trim())
    .filter(Boolean);

  const chunks = [];
  sections.forEach((section, secIdx) => {
    if (section.length <= maxChunkLen) {
      chunks.push({
        id: `${source}#sec_${secIdx}`,
        source,
        type: 'document',
        text: section
      });
      return;
    }

    const paragraphs = section.split(/\n\s*\n/).filter(p => p.trim());
    let buffer = '';
    let partIdx = 0;

    for (const para of paragraphs) {
      if ((buffer + '\n\n' + para).trim().length > maxChunkLen && buffer) {
        chunks.push({
          id: `${source}#sec_${secIdx}_${partIdx++}`,
          source,
          type: 'document',
          text: buffer.trim()
        });
        buffer = para;
      } else {
        buffer = buffer ? `${buffer}\n\n${para}` : para;
      }
    }
    if (buffer.trim()) {
      chunks.push({
        id: `${source}#sec_${secIdx}_${partIdx}`,
        source,
        type: 'document',
        text: buffer.trim()
      });
    }
  });

  return chunks;
}

/**
 * Load all live projects (MongoDB if connected, else fallbackStore) as structured RAG chunks.
 */
async function loadProjectChunks() {
  let projects = [];
  try {
    if (mongoose.connection.readyState === 1) {
      projects = await Project.find().lean();
    } else {
      projects = fallbackStore.getProjects();
    }
  } catch (err) {
    projects = fallbackStore.getProjects();
  }

  return projects.map((proj, idx) => {
    const metricsObj = proj.metrics instanceof Map
      ? Object.fromEntries(proj.metrics)
      : (proj.metrics || {});
    const metricsText = Object.entries(metricsObj)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');

    const text = [
      `Project: ${proj.title}`,
      `Category: ${proj.category} | Client Type: ${proj.clientType || 'N/A'} | Status: ${proj.status}`,
      proj.department ? `Department/Division: ${proj.department}` : null,
      proj.tenderNumber ? `Tender Number: ${proj.tenderNumber}` : null,
      `Location: ${proj.location} | Capacity/Area: ${proj.capacityOrArea}`,
      proj.budget ? `Contract Budget: ${proj.budget}` : null,
      proj.completionDate ? `Completion/Target Date: ${proj.completionDate}` : null,
      `Details: ${proj.description}`,
      metricsText ? `Key Metrics: ${metricsText}` : null
    ].filter(Boolean).join('\n');

    return {
      id: `project:${proj.id || proj._id || idx}`,
      source: `Live Project Portfolio (${proj.tenderNumber || proj.category})`,
      type: 'project',
      text
    };
  });
}

/**
 * Build TF-IDF vectors over all chunks for fast hybrid semantic retrieval.
 */
async function buildRagIndex() {
  const chunks = [];
  const sources = new Set();

  // 1. Ingest Markdown and Text documents from Golden-Key-Constructions/documents
  if (fs.existsSync(DOCS_DIR)) {
    const files = fs.readdirSync(DOCS_DIR).sort();
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (ext === '.md' || ext === '.txt') {
        const content = fs.readFileSync(path.join(DOCS_DIR, file), 'utf8');
        const docChunks = chunkDocumentText(content, file);
        chunks.push(...docChunks);
        sources.add(file);
      } else if (ext === '.pdf') {
        sources.add(`${file} (PDF via Python ChromaDB)`);
      }
    }
  }

  // 2. Ingest Live Projects & Govt Tenders from MongoDB / FallbackStore
  const projectChunks = await loadProjectChunks();
  chunks.push(...projectChunks);
  if (projectChunks.length > 0) {
    sources.add('MongoDB Projects & Tenders');
  }

  // 3. Compute Document Frequency (DF) & IDF
  const docTokens = chunks.map(c => tokenize(`${c.source} ${c.text}`));
  const df = new Map();
  const numDocs = Math.max(1, chunks.length);

  for (const tokens of docTokens) {
    const unique = new Set(tokens);
    for (const token of unique) {
      df.set(token, (df.get(token) || 0) + 1);
    }
  }

  const idf = new Map();
  for (const [token, count] of df.entries()) {
    idf.set(token, Math.log((numDocs + 1) / (count + 1)) + 1);
  }

  // 4. Compute normalized TF-IDF vectors
  const docVectors = docTokens.map(tokens => {
    const tf = new Map();
    for (const t of tokens) {
      tf.set(t, (tf.get(t) || 0) + 1);
    }
    const vec = new Map();
    let normSq = 0;
    for (const [t, count] of tf.entries()) {
      const weight = (1 + Math.log(count)) * (idf.get(t) || 1);
      vec.set(t, weight);
      normSq += weight * weight;
    }
    return { vec, norm: Math.sqrt(normSq) || 1 };
  });

  indexState = {
    chunks,
    idf,
    docVectors,
    lastIndexedAt: new Date().toISOString(),
    sourcesCount: sources.size,
    sourcesList: Array.from(sources)
  };

  return getRagStatus();
}

/**
 * Retrieve top-K relevant chunks using TF-IDF cosine similarity + exact match boost.
 */
async function retrieveChunks(question, topK = 4) {
  if (indexState.chunks.length === 0) {
    await buildRagIndex();
  }

  const cleanQ = String(question || '').trim();
  if (!cleanQ) return [];

  const qTokens = tokenize(cleanQ);
  if (qTokens.length === 0) return [];

  const qTf = new Map();
  for (const t of qTokens) {
    qTf.set(t, (qTf.get(t) || 0) + 1);
  }

  const qVec = new Map();
  let qNormSq = 0;
  for (const [t, count] of qTf.entries()) {
    const weight = (1 + Math.log(count)) * (indexState.idf.get(t) || 1);
    qVec.set(t, weight);
    qNormSq += weight * weight;
  }
  const qNorm = Math.sqrt(qNormSq) || 1;
  const qLower = cleanQ.toLowerCase();

  const scored = indexState.chunks.map((chunk, idx) => {
    const { vec, norm } = indexState.docVectors[idx];
    let dot = 0;
    for (const [term, qWeight] of qVec.entries()) {
      if (vec.has(term)) {
        dot += qWeight * vec.get(term);
      }
    }
    let cosine = dot / (qNorm * norm);

    // Exact keyword & tender number boost
    const chunkLower = chunk.text.toLowerCase();
    let boost = 0;
    for (const token of qTokens) {
      if (token.length >= 4 && chunkLower.includes(token)) {
        boost += 0.04;
      }
    }
    if (chunkLower.includes(qLower) && qLower.length >= 4) {
      boost += 0.25;
    }

    const score = Number(Math.min(0.99, cosine + boost).toFixed(4));
    return {
      rank: 0,
      id: chunk.id,
      source: chunk.source,
      type: chunk.type,
      score,
      text: chunk.text
    };
  });

  scored.sort((a, b) => b.score - a.score);

  const filtered = scored
    .filter(item => item.score >= 0.12)
    .slice(0, Math.max(1, topK))
    .map((item, i) => ({ ...item, rank: i + 1 }));

  return filtered;
}

/**
 * Optionally query Python ChromaDB (Golden-Key-Constructions/rag_tool.py) if Chroma DB exists.
 */
function tryPythonChromaSearch(question, topK = 3) {
  return new Promise((resolve) => {
    if (!fs.existsSync(CHROMA_DIR) || !fs.existsSync(RAG_TOOL_PATH)) {
      return resolve([]);
    }
    execFile(
      'python',
      [RAG_TOOL_PATH, '-q', question, '-k', String(topK), '--json'],
      { timeout: 6000, cwd: GOLDENKEY_AI_DIR },
      (err, stdout) => {
        if (err || !stdout) return resolve([]);
        try {
          const parsed = JSON.parse(stdout);
          const chunks = Array.isArray(parsed.chunks) ? parsed.chunks : [];
          return resolve(chunks.map((c, idx) => ({
            rank: idx + 1,
            id: `chroma_${idx}`,
            source: c.source || 'ChromaDB Document',
            type: 'chromadb',
            score: c.distance != null ? Number(Math.max(0.1, 1 - Number(c.distance) / 2).toFixed(4)) : 0.75,
            text: c.text
          })));
        } catch {
          return resolve([]);
        }
      }
    );
  });
}

/**
 * Call local Ollama API if available (quick timeout so app never blocks).
 */
function callOllamaChat(messages, model, temperature = 0) {
  return new Promise((resolve, reject) => {
    const baseUrl = process.env.OLLAMA_URL || 'http://127.0.0.1:11434';
    const url = new URL('/api/chat', baseUrl);
    const payload = JSON.stringify({
      model: model || process.env.OLLAMA_MODEL || 'qwen3:1.7b',
      messages,
      stream: false,
      options: { temperature }
    });

    const req = http.request(
      {
        hostname: url.hostname,
        port: url.port || 11434,
        path: url.pathname,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload)
        },
        timeout: 12000
      },
      (res) => {
        let raw = '';
        res.on('data', chunk => { raw += chunk; });
        res.on('end', () => {
          if (res.statusCode < 200 || res.statusCode >= 300) {
            return reject(new Error(`Ollama HTTP ${res.statusCode}`));
          }
          try {
            const data = JSON.parse(raw);
            const content = stripThinkingTags(data?.message?.content || '');
            resolve(content);
          } catch (e) {
            reject(e);
          }
        });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error('Ollama connection timed out'));
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

/**
 * Check whether local Ollama is reachable.
 */
function checkOllamaAvailable() {
  return new Promise((resolve) => {
    const baseUrl = process.env.OLLAMA_URL || 'http://127.0.0.1:11434';
    const url = new URL('/api/tags', baseUrl);
    const req = http.get(
      { hostname: url.hostname, port: url.port || 11434, path: url.pathname, timeout: 1000 },
      (res) => {
        let body = '';
        res.on('data', d => { body += d; });
        res.on('end', () => {
          try {
            const parsed = JSON.parse(body);
            const models = (parsed.models || []).map(m => m.name);
            resolve({ available: res.statusCode === 200, models });
          } catch {
            resolve({ available: false, models: [] });
          }
        });
      }
    );
    req.on('timeout', () => {
      req.destroy();
      resolve({ available: false, models: [] });
    });
    req.on('error', () => resolve({ available: false, models: [] }));
  });
}

/**
 * Determine whether a question needs RAG retrieval (RETRIEVE) or direct reply (DIRECT).
 */
function decideRouteHeuristic(question) {
  const clean = String(question || '').trim();
  if (GREETING_PATTERNS.some(rx => rx.test(clean))) {
    return 'DIRECT';
  }
  return 'RETRIEVE';
}

/**
 * Synthesize a grounded response directly from retrieved RAG chunks when Ollama is offline.
 */
function synthesizeGroundedAnswer(question, chunks) {
  const qLower = question.toLowerCase();

  if (GREETING_PATTERNS[0].test(question.trim())) {
    return (
      'Hello! Welcome to **GOLDENKEY CONSTRUCTIONS & SOLAR ENERGY**. ' +
      'I am your RAG-powered AI Advisor. Ask me about:\n' +
      '• **PM Surya Ghar Solar Subsidies** (up to ₹78,000 DBT)\n' +
      '• **Civil Construction Costs & Material Breakdowns**\n' +
      '• **PWD Government Tenders & Past Projects**\n' +
      '• **Site Survey Bookings & Contact Details**'
    );
  }

  if (GREETING_PATTERNS[1].test(question.trim())) {
    return 'You are welcome! Feel free to reach out anytime or use our **Solar & Construction Calculators** for instant estimates.';
  }

  if (GREETING_PATTERNS[2].test(question.trim())) {
    return (
      'I am the **GoldenKey AI Assistant**, powered by Retrieval-Augmented Generation (RAG). ' +
      'I search our official company knowledge base, solar subsidy guidelines, civil engineering benchmarks, and live MongoDB project/tender records to answer your questions accurately.'
    );
  }

  if (!chunks || chunks.length === 0) {
    return (
      "I couldn't find specific information matching that query in GoldenKey's knowledge base or project records. " +
      'You can ask about our **Solar Energy EPC services (PM Surya Ghar / PM-KUSUM)**, **Class-A PWD Civil Construction**, **ongoing/completed projects**, or **contact details (+91 98765 43210)**.'
    );
  }

  // Format concise grounded summary from top retrieved chunks
  const topLines = [];
  const seen = new Set();

  for (const chunk of chunks.slice(0, 3)) {
    const lines = chunk.text
      .split('\n')
      .map(l => l.replace(/^#{1,3}\s+/, '').trim())
      .filter(Boolean);

    // Score lines inside the chunk relative to the user's question
    const qTokens = tokenize(qLower);
    const rankedLines = lines.map((line, idx) => {
      const lLower = line.toLowerCase();
      let hits = 0;
      for (const t of qTokens) {
        if (lLower.includes(t)) hits += 1;
      }
      return { line, hits, idx };
    });

    rankedLines.sort((a, b) => b.hits - a.hits || a.idx - b.idx);

    const chosen = rankedLines
      .filter((r, i) => r.hits > 0 || i < 3)
      .slice(0, 4)
      .sort((a, b) => a.idx - b.idx);

    for (const item of chosen) {
      if (!seen.has(item.line)) {
        seen.add(item.line);
        topLines.push(item.line);
      }
    }
  }

  return topLines.slice(0, 10).join('\n');
}

/**
 * Main RAG Q&A entrypoint used by Express routes and tests.
 */
async function askRagAssistant(question, { topK = 4 } = {}) {
  const cleanQuestion = String(question || '').trim();
  if (!cleanQuestion) {
    return {
      route: 'DIRECT',
      engine: 'RAG Knowledge Engine',
      answer: 'Please enter a question about GoldenKey Constructions, Solar Energy, or Government Tenders.',
      sources: []
    };
  }

  if (indexState.chunks.length === 0) {
    await buildRagIndex();
  }

  // Check if Ollama is running
  const ollamaInfo = await checkOllamaAvailable();
  const targetModel = process.env.OLLAMA_MODEL || 'qwen3:1.7b';
  const useOllama = ollamaInfo.available && ollamaInfo.models.some(m => m.startsWith(targetModel.split(':')[0]));

  let route = decideRouteHeuristic(cleanQuestion);

  if (useOllama) {
    try {
      const routeRaw = await callOllamaChat([
        {
          role: 'system',
          content: (
            'You are a routing assistant for GoldenKey Constructions & Solar Energy.\n'
            + 'Choose RETRIEVE if the question asks about solar, subsidies, construction, tenders, projects, pricing, company info, or any document.\n'
            + 'Choose DIRECT only for simple greetings or small talk.\n'
            + 'Return only one word: RETRIEVE or DIRECT.'
          )
        },
        { role: 'user', content: cleanQuestion }
      ], targetModel, 0);

      const cleanRoute = stripThinkingTags(routeRaw).toUpperCase();
      if (/\bDIRECT\b/.test(cleanRoute) && !/\bRETRIEVE\b/.test(cleanRoute)) {
        route = 'DIRECT';
      } else if (/\bRETRIEVE\b/.test(cleanRoute)) {
        route = 'RETRIEVE';
      }
    } catch {
      // Keep heuristic route
    }
  }

  if (route === 'DIRECT') {
    if (useOllama) {
      try {
        const directAnswer = await callOllamaChat([
          {
            role: 'system',
            content: 'You are GoldenKey AI Advisor for GoldenKey Constructions & Solar Energy. Reply concisely and politely.'
          },
          { role: 'user', content: cleanQuestion }
        ], targetModel, 0.2);
        return {
          route: 'DIRECT',
          engine: `Ollama (${targetModel})`,
          answer: directAnswer || synthesizeGroundedAnswer(cleanQuestion, []),
          sources: []
        };
      } catch {
        // Fallback to local grounded reply
      }
    }

    return {
      route: 'DIRECT',
      engine: 'GoldenKey RAG Engine',
      answer: synthesizeGroundedAnswer(cleanQuestion, []),
      sources: []
    };
  }

  // RETRIEVE route: query Node.js TF-IDF vector store + optional Python ChromaDB
  const [nodeChunks, chromaChunks] = await Promise.all([
    retrieveChunks(cleanQuestion, topK),
    tryPythonChromaSearch(cleanQuestion, topK)
  ]);

  const combined = [...nodeChunks];
  for (const ch of chromaChunks) {
    if (!combined.some(n => n.text.slice(0, 80) === ch.text.slice(0, 80))) {
      combined.push(ch);
    }
  }
  const finalSources = combined.slice(0, topK);

  if (useOllama && finalSources.length > 0) {
    try {
      const contextText = finalSources
        .map(s => `Retrieved chunk ${s.rank} [Source: ${s.source}]:\n${s.text}`)
        .join('\n\n');

      const llmAnswer = await callOllamaChat([
        {
          role: 'system',
          content: (
            'You are GoldenKey AI Advisor. Answer the question using ONLY the retrieved document context below. '
            + 'Do not invent facts or prices. If the context does not contain the answer, say: '
            + '"I couldn\'t find that information in the retrieved text."'
          )
        },
        {
          role: 'user',
          content: `Question:\n${cleanQuestion}\n\nRetrieved document context:\n<context>\n${contextText}\n</context>`
        }
      ], targetModel, 0);

      if (llmAnswer) {
        return {
          route: 'RETRIEVE',
          engine: `Ollama (${targetModel}) + RAG`,
          answer: llmAnswer,
          sources: finalSources
        };
      }
    } catch {
      // Fallback gracefully to deterministic grounded RAG synthesizer
    }
  }

  return {
    route: 'RETRIEVE',
    engine: 'GoldenKey RAG Engine (TF-IDF + Live DB)',
    answer: synthesizeGroundedAnswer(cleanQuestion, finalSources),
    sources: finalSources
  };
}

function getRagStatus() {
  return {
    indexedChunks: indexState.chunks.length,
    sourcesCount: indexState.sourcesCount,
    sources: indexState.sourcesList || [],
    lastIndexedAt: indexState.lastIndexedAt,
    chromaDbPresent: fs.existsSync(CHROMA_DIR),
    goldenKeyAiDirPresent: fs.existsSync(GOLDENKEY_AI_DIR)
  };
}

module.exports = {
  buildRagIndex,
  retrieveChunks,
  askRagAssistant,
  getRagStatus,
  stripThinkingTags,
  decideRouteHeuristic
};
