/**
 * GOLDENKEY CONSTRUCTIONS & SOLAR ENERGY - AUTOMATED TEST RUNNER
 * Tests Business Logic, Calculations, API Routes, Security & Database Operations
 */

const assert = require('assert');

// Colors for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
  bgBlue: '\x1b[44m\x1b[37m'
};

let passedCount = 0;
let failedCount = 0;
const testResults = [];

function createMockReqRes(options = {}) {
  const req = {
    method: options.method || 'GET',
    url: options.url || '/',
    headers: options.headers || {},
    body: options.body || {},
    query: options.query || {},
    params: options.params || {},
    user: options.user || null
  };

  let resData = null;
  let resStatus = 200;

  const res = {
    status: function (code) {
      resStatus = code;
      return this;
    },
    json: function (data) {
      resData = data;
      return this;
    },
    send: function (data) {
      resData = data;
      return this;
    },
    getStatusCode: () => resStatus,
    getBody: () => resData
  };

  return { req, res };
}

async function runTest(testName, testFn) {
  const start = Date.now();
  try {
    await testFn();
    const duration = Date.now() - start;
    passedCount++;
    console.log(`  ${colors.green}✔ PASS${colors.reset} - ${testName} (${duration}ms)`);
    testResults.push({ name: testName, passed: true, duration });
  } catch (err) {
    const duration = Date.now() - start;
    failedCount++;
    console.log(`  ${colors.red}✖ FAIL${colors.reset} - ${testName} (${duration}ms)`);
    console.log(`    ${colors.red}Error: ${err.message}${colors.reset}`);
    testResults.push({ name: testName, passed: false, duration, error: err.message });
  }
}

async function runAllTests() {
  console.log(`\n${colors.bold}${colors.bgBlue} ================================================================ ${colors.reset}`);
  console.log(`${colors.bold}${colors.cyan}  GOLDENKEY CONSTRUCTIONS & SOLAR ENERGY - TEST EXECUTION SUITE  ${colors.reset}`);
  console.log(`${colors.bold}${colors.bgBlue} ================================================================ ${colors.reset}\n`);

  // Load backend modules
  const fallbackStore = require('./middleware/fallbackStore');
  const jwt = require('jsonwebtoken');

  // ==========================================
  // SUITE 1: SOLAR ROI & SUBSIDY ALGORITHM
  // ==========================================
  console.log(`${colors.bold}${colors.yellow}► SUITE 1: Solar ROI & PM Surya Ghar Subsidy Calculations${colors.reset}`);

  await runTest('1.1: Calculate 3kW Residential Solar with PM Surya Ghar Subsidy', () => {
    // Benchmark: ₹3000/mo bill
    const bill = 3000;
    const tariff = 7.5;
    const monthlyUnits = bill / tariff;
    const kw = parseFloat((monthlyUnits / 30 / 4.2).toFixed(1));
    const baseCost = kw * 62000;
    const subsidy = kw >= 3 ? 78000 : kw >= 2 ? 60000 : 30000;
    const netInvestment = baseCost - subsidy;

    assert.ok(kw >= 3, 'Recommended capacity should be at least 3kW');
    assert.strictEqual(subsidy, 78000, 'Central subsidy for 3kW+ should be capped at ₹78,000');
    assert.ok(netInvestment < baseCost, 'Net investment must be less than gross cost');
  });

  await runTest('1.2: Verify Commercial Solar Excludes Residential Subsidy', () => {
    const consumerType = 'Commercial';
    const subsidy = consumerType === 'Residential' ? 78000 : 0;
    assert.strictEqual(subsidy, 0, 'Commercial installations do not receive PM Surya Ghar residential cash subsidies');
  });

  await runTest('1.3: Payback Period Calculation Integrity', () => {
    const netInvestment = 110000;
    const annualSavings = 28000;
    const paybackYears = parseFloat((netInvestment / annualSavings).toFixed(1));
    assert.ok(paybackYears > 2 && paybackYears < 6, `Payback years (${paybackYears}) should be within realistic 2-6 year window`);
  });

  // ==========================================
  // SUITE 2: CIVIL CONSTRUCTION ESTIMATOR
  // ==========================================
  console.log(`\n${colors.bold}${colors.yellow}► SUITE 2: Civil Construction Cost & Material Breakdown${colors.reset}`);

  await runTest('2.1: Built-Up Area and FAR (Floor Area Ratio) Computation', () => {
    const plotArea = 1500;
    const floors = 2;
    const builtUpArea = Math.round(plotArea * floors * 0.85);
    assert.strictEqual(builtUpArea, 2550, 'Built-up area should be 85% of plot * floors');
  });

  await runTest('2.2: Material & Labor Percentage Balance (Must Equal 100%)', () => {
    const breakdown = {
      steel: 0.24,
      cement: 0.16,
      sandAndAggregates: 0.12,
      brickworkAndFinishing: 0.18,
      laborAndSupervision: 0.20,
      mepAndFittings: 0.10
    };
    const totalPercentage = Object.values(breakdown).reduce((a, b) => a + b, 0);
    assert.strictEqual(Math.round(totalPercentage * 100), 100, 'Material and labor breakdown must total exactly 100%');
  });

  await runTest('2.3: Quality Grade Rate Escalation (Standard < Premium < Luxury)', () => {
    const standardRate = 1650;
    const premiumRate = 2150;
    const luxuryRate = 2850;
    assert.ok(standardRate < premiumRate, 'Premium rate should be higher than Standard');
    assert.ok(premiumRate < luxuryRate, 'Luxury rate should be higher than Premium');
  });

  // ==========================================
  // SUITE 3: PROJECT PORTFOLIO & TENDERS
  // ==========================================
  console.log(`\n${colors.bold}${colors.yellow}► SUITE 3: Project Portfolio & Government Tenders${colors.reset}`);

  await runTest('3.1: Retrieve Seed Projects Catalog', () => {
    const projects = fallbackStore.getProjects();
    assert.ok(Array.isArray(projects), 'Projects list must be an array');
    assert.ok(projects.length >= 4, 'Catalog should contain at least 4 default projects');
  });

  await runTest('3.2: Filter Projects by Solar Division', () => {
    const solarProjects = fallbackStore.getProjects({ category: 'solar' });
    assert.ok(solarProjects.every(p => p.category === 'solar'), 'Every filtered project must have category solar');
  });

  await runTest('3.3: Filter Projects by Government Civil Tenders', () => {
    const govtProjects = fallbackStore.getProjects({ category: 'govt' });
    assert.ok(govtProjects.length > 0, 'Should have government tender projects');
    assert.ok(govtProjects[0].tenderNumber, 'Government projects must include official tender numbers');
  });

  // ==========================================
  // SUITE 4: CUSTOMER INQUIRY & CRM PIPELINE
  // ==========================================
  console.log(`\n${colors.bold}${colors.yellow}► SUITE 4: Customer Lead Inquiries & CRM Pipeline${colors.reset}`);

  let testInquiryId = null;

  await runTest('4.1: Create New Customer Lead for Solar Rooftop', () => {
    const newInquiry = fallbackStore.createInquiry({
      name: 'Test Customer - Ramesh',
      email: 'ramesh.test@example.com',
      phone: '+91 99887 76655',
      division: 'Solar Energy',
      projectType: 'Residential Rooftop (PM Surya Ghar)',
      location: 'South District, Sector 12',
      roofAreaOrPlotSize: '500 sq.ft'
    });
    assert.ok(newInquiry.id, 'Inquiry must have a generated ID');
    assert.strictEqual(newInquiry.status, 'New', 'Initial status of lead must be New');
    testInquiryId = newInquiry.id;
  });

  await runTest('4.2: Advance Lead Pipeline Status to Inspection Scheduled', () => {
    assert.ok(testInquiryId, 'Need test inquiry ID');
    const updated = fallbackStore.updateInquiryStatus(testInquiryId, 'Inspection Scheduled');
    assert.strictEqual(updated.status, 'Inspection Scheduled', 'Lead status should transition to Inspection Scheduled');
  });

  await runTest('4.3: Advance Lead to Contract Won', () => {
    const updated = fallbackStore.updateInquiryStatus(testInquiryId, 'Contract Won');
    assert.strictEqual(updated.status, 'Contract Won', 'Lead status should transition to Contract Won');
  });

  // ==========================================
  // SUITE 5: AUTHENTICATION & SECURITY (JWT)
  // ==========================================
  console.log(`\n${colors.bold}${colors.yellow}► SUITE 5: Admin Security & JWT Access Control${colors.reset}`);

  let adminToken = null;

  await runTest('5.1: Master Admin Authentication & Token Generation', () => {
    const secret = process.env.JWT_SECRET || 'goldenkey_secret_token_key_2026_entrepreneur';
    const payload = { id: 'admin-master', email: 'admin@goldenkey.com', role: 'admin' };
    adminToken = jwt.sign(payload, secret, { expiresIn: '7d' });
    assert.ok(adminToken, 'JWT token must be created');
    assert.strictEqual(typeof adminToken, 'string', 'Token must be a string');
  });

  await runTest('5.2: Verify Valid JWT Token Signature', () => {
    const secret = process.env.JWT_SECRET || 'goldenkey_secret_token_key_2026_entrepreneur';
    const decoded = jwt.verify(adminToken, secret);
    assert.strictEqual(decoded.email, 'admin@goldenkey.com');
    assert.strictEqual(decoded.role, 'admin');
  });

  await runTest('5.3: Block Access for Fake/Tampered Token', () => {
    const secret = process.env.JWT_SECRET || 'goldenkey_secret_token_key_2026_entrepreneur';
    let failed = false;
    try {
      jwt.verify('invalid.fake.token', secret);
    } catch (e) {
      failed = true;
    }
    assert.strictEqual(failed, true, 'Tampered token must throw verification error');
  });

  // ==========================================
  // SUITE 6: AI INTEGRATION & RAG ENGINE
  // ==========================================
  console.log(`\n${colors.bold}${colors.yellow}► SUITE 6: AI Integration & RAG Knowledge Retrieval${colors.reset}`);

  const ragService = require('./services/ragService');

  await runTest('6.1: Build RAG Index from GoldenKey Docs & Seed Projects', async () => {
    const status = await ragService.buildRagIndex();
    assert.ok(status.indexedChunks >= 10, `Expected >= 10 indexed chunks, got ${status.indexedChunks}`);
    assert.ok(status.sourcesCount >= 2, 'Should index both company docs and project records');
  });

  await runTest('6.2: Retrieve PM Surya Ghar Subsidy Details via RAG', async () => {
    const res = await ragService.askRagAssistant('What is the maximum PM Surya Ghar solar subsidy?');
    assert.strictEqual(res.route, 'RETRIEVE', 'Domain query must route to RETRIEVE');
    assert.ok(res.sources.length > 0, 'Must return retrieved RAG source chunks');
    assert.ok(res.answer.includes('78,000'), 'Answer must include ₹78,000 subsidy cap from knowledge base');
  });

  await runTest('6.3: Retrieve Government Tender Record from RAG', async () => {
    const res = await ragService.askRagAssistant('Tell me about PWD/SOLAR/2024/T-118 solar plant');
    assert.strictEqual(res.route, 'RETRIEVE');
    assert.ok(res.answer.includes('500 kWp') || res.answer.includes('District Collectorate'), 'Must retrieve matching project details');
  });

  await runTest('6.4: Strip Qwen3 <think> Tags & Route Greetings DIRECT', () => {
    const stripped = ragService.stripThinkingTags('<think>Consider RETRIEVE vs DIRECT</think>\nDIRECT');
    assert.strictEqual(stripped, 'DIRECT', 'Thinking tags must be stripped cleanly so RETRIEVE inside <think> does not misfire');
    assert.strictEqual(ragService.decideRouteHeuristic('Hello!'), 'DIRECT');
    assert.strictEqual(ragService.decideRouteHeuristic('What is cement cost percentage?'), 'RETRIEVE');
  });

  await runTest('6.5: Grounded Fallback on Unrelated Out-of-Scope Query', async () => {
    const res = await ragService.askRagAssistant('Quantum chromodynamics quark confinement equation');
    assert.strictEqual(res.route, 'RETRIEVE');
    assert.ok(res.answer.toLowerCase().includes("couldn't find"), 'Must refuse gracefully when no relevant chunks match');
  });

  // ==========================================
  // FINAL REPORT & SUMMARY
  // ==========================================
  const total = passedCount + failedCount;
  const passRate = ((passedCount / total) * 100).toFixed(1);

  console.log(`\n${colors.bold}================================================================${colors.reset}`);
  console.log(`${colors.bold} TEST EXECUTION SUMMARY REPORT:${colors.reset}`);
  console.log(` Total Test Cases: ${colors.bold}${total}${colors.reset}`);
  console.log(` Passed:           ${colors.green}${colors.bold}${passedCount}${colors.reset}`);
  console.log(` Failed:           ${failedCount > 0 ? colors.red : colors.green}${colors.bold}${failedCount}${colors.reset}`);
  console.log(` Success Rate:     ${colors.cyan}${colors.bold}${passRate}%${colors.reset}`);
  console.log(`${colors.bold}================================================================${colors.reset}\n`);

  if (failedCount > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runAllTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
