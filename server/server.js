require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { connectDB, getDbStatus } = require('./config/db');
const { buildRagIndex } = require('./services/ragService');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database & initialize RAG knowledge index
connectDB().then(() => {
  buildRagIndex()
    .then(status => console.log(`[RAG Engine] Indexed ${status.indexedChunks} chunks from ${status.sourcesCount} sources.`))
    .catch(err => console.warn('[RAG Engine Warning]', err.message));
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/inquiries', require('./routes/inquiryRoutes'));
app.use('/api/calculator', require('./routes/calculatorRoutes'));
app.use('/api/stats', require('./routes/statsRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    company: 'GOLDENKEY CONSTRUCTIONS & SOLAR ENERGY',
    timestamp: new Date().toISOString(),
    database: getDbStatus()
  });
});

// Root API Welcome
app.get('/', (req, res) => {
  res.send('GoldenKey Constructions & Solar Energy API is running.');
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` GOLDENKEY CONSTRUCTIONS & SOLAR ENERGY BACKEND API `);
  console.log(` Running on: http://localhost:${PORT}`);
  console.log(` Health check: http://localhost:${PORT}/api/health`);
  console.log(`====================================================`);
});
