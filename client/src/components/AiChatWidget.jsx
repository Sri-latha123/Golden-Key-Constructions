import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  X,
  Send,
  Sparkles,
  FileText,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sun,
  Building2,
  Database
} from 'lucide-react';
import { api } from '../services/api';

const QUICK_PROMPTS = [
  'What is the PM Surya Ghar solar subsidy?',
  'Show government hospital & PWD tenders',
  'What is the construction cost per sq.ft?',
  'How do I contact GoldenKey for a site survey?'
];

export default function AiChatWidget({ onOpenQuoteModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [expandedSources, setExpandedSources] = useState({});
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      route: 'DIRECT',
      engine: 'GoldenKey RAG Engine',
      text:
        'Namaste! I am the **GoldenKey AI Advisor** powered by RAG (Retrieval-Augmented Generation).\n' +
        'Ask me about **Solar Subsidies (PM Surya Ghar)**, **PWD Government Tenders**, **Civil Construction Rates**, or our **Project Portfolio**.',
      sources: []
    }
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, loading]);

  const sendQuestion = async (questionText) => {
    const clean = (questionText || input).trim();
    if (!clean || loading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: clean
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.askAi(clean, 4);
      const data = res.data || {};
      setMessages(prev => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'assistant',
          route: data.route || 'RETRIEVE',
          engine: data.engine || 'GoldenKey RAG Engine',
          text: data.answer || 'No response generated.',
          sources: Array.isArray(data.sources) ? data.sources : []
        }
      ]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          route: 'ERROR',
          engine: 'Offline',
          text: 'Sorry, I could not reach the GoldenKey RAG backend right now. Please ensure the server is running on port 5000.',
          sources: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const toggleSources = (msgId) => {
    setExpandedSources(prev => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  const handleReset = () => {
    setMessages([messages[0]]);
    setExpandedSources({});
  };

  const renderFormattedText = (text) => {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
          {parts.map((part, j) =>
            part.startsWith('**') && part.endsWith('**') ? (
              <strong key={j} className="font-bold text-slate-900">
                {part.slice(2, -2)}
              </strong>
            ) : (
              <span key={j}>{part}</span>
            )
          )}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Floating Chat Panel */}
      {isOpen && (
        <div className="mb-3 w-[92vw] sm:w-[410px] h-[560px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-slate-950 text-white px-5 py-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-slate-950 shadow-md">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-sm heading-font">GoldenKey AI Advisor</h3>
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    RAG Live
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  Solar Subsidies • Civil Cost • Govt Tenders
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                title="Clear conversation"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Minimize chat"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-slate-900 text-white rounded-br-sm'
                      : 'bg-white text-slate-700 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  {msg.role === 'user' ? msg.text : renderFormattedText(msg.text)}

                  {/* RAG Metadata & Retrieved Sources Toggle */}
                  {msg.role === 'assistant' && msg.id !== 'welcome' && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
                      <span className="flex items-center gap-1 font-semibold">
                        <Database className="w-3 h-3 text-amber-500" />
                        <span>{msg.route} • {msg.engine}</span>
                      </span>

                      {msg.sources && msg.sources.length > 0 && (
                        <button
                          type="button"
                          onClick={() => toggleSources(msg.id)}
                          className="text-amber-600 hover:text-amber-700 font-bold flex items-center gap-0.5"
                        >
                          <FileText className="w-3 h-3" />
                          <span>{msg.sources.length} RAG Sources</span>
                          {expandedSources[msg.id] ? (
                            <ChevronUp className="w-3 h-3" />
                          ) : (
                            <ChevronDown className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>
                  )}

                  {/* Expandable RAG Chunks Drawer */}
                  {expandedSources[msg.id] && msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2 space-y-1.5 bg-slate-50 p-2 rounded-xl border border-slate-200/80 text-[10px] text-slate-600">
                      {msg.sources.map((src, idx) => (
                        <div key={idx} className="bg-white p-2 rounded-lg border border-slate-200/70">
                          <div className="flex justify-between items-center font-bold text-slate-800 mb-0.5">
                            <span className="truncate max-w-[190px]">{src.source}</span>
                            <span className="text-emerald-600">Score: {src.score}</span>
                          </div>
                          <p className="line-clamp-3 text-slate-500">{src.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 text-xs text-slate-500 shadow-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span>Retrieving documents & generating answer...</span>
                </div>
              </div>
            )}

            {/* Quick Prompt Chips (only on initial state) */}
            {messages.length === 1 && !loading && (
              <div className="pt-2 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block px-1">
                  Try asking:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendQuestion(q)}
                      className="text-left text-[11px] bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-900 border border-slate-200 hover:border-amber-300 px-2.5 py-1.5 rounded-xl transition-colors font-medium"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Quick Quote Action Strip */}
          {onOpenQuoteModal && (
            <div className="px-4 py-1.5 bg-amber-50 border-t border-amber-100 flex items-center justify-between text-[11px]">
              <span className="text-amber-900 font-medium flex items-center gap-1">
                <Sun className="w-3.5 h-3.5 text-amber-600" />
                Need an engineer site visit?
              </span>
              <button
                type="button"
                onClick={onOpenQuoteModal}
                className="font-bold text-amber-700 hover:underline"
              >
                Book Free Survey →
              </button>
            </div>
          )}

          {/* Input Box */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about subsidies, tenders, costs..."
              className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 p-2.5 rounded-xl font-bold transition-colors shadow-sm"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-slate-950 hover:bg-slate-900 text-white px-4 py-3.5 rounded-full shadow-2xl border border-amber-500/40 flex items-center gap-2.5 group transition-all hover:scale-105"
        aria-label="Open GoldenKey AI Assistant"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center">
          {isOpen ? <X className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
        </div>
        <div className="text-left pr-1">
          <span className="block text-xs font-extrabold leading-tight">GoldenKey AI</span>
          <span className="block text-[10px] text-amber-400 font-semibold">RAG Assistant</span>
        </div>
      </button>
    </div>
  );
}
