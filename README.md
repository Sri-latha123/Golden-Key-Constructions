# GOLDENKEY CONSTRUCTIONS & SOLAR ENERGY

Full-Stack EPC Web Application & RAG AI Assistant (Entrepreneurial Mini-Project)

---

## Team & Contributors

| Contributor | GitHub | Role & Responsibilities |
|---|---|---|
| **Sri Balaji R** | [SriBalajiR28](https://github.com/SriBalajiR28) | **Full-Stack Web Application** — React.js + Tailwind CSS frontend, Express.js REST API, MongoDB & MySQL integration, PM Surya Ghar Solar & Civil Construction Calculators, Govt Tenders Portal, Admin CRM Dashboard, Automated Test Suite, and Web RAG Chatbot Integration |
| **Srilatha** | [Sri-latha123](https://github.com/Sri-latha123) | **AI & RAG Pipeline (`Golden-Key-Constructions/`)** — Document ingestion & chunking, ChromaDB vector store (`create_database.py`), SentenceTransformers semantic retrieval (`rag_tool.py`), and Ollama (`qwen3:1.7b`) routing RAG agent (`agent.py`) |

---

## Project Overview

**GOLDENKEY CONSTRUCTIONS & SOLAR ENERGY** is a unified digital platform for a dual-division Engineering, Procurement, and Construction (EPC) business:

1. **Solar Energy EPC Division**: Turnkey residential rooftop solar systems under the **PM Surya Ghar Muft Bijli Yojana** (direct DBT central subsidies up to ₹78,000), Commercial & Industrial (C&I) megawatt solar plants, net-metering approvals, and **PM-KUSUM** agricultural solar pumps.
2. **Civil & Government Infrastructure Division**: Class-A Public Works Department (**PWD**) tenders, municipal flyovers, district government hospital complexes, commercial towers, and industrial PEB warehouses.
3. **AI & RAG Assistant**: A Retrieval-Augmented Generation (RAG) chatbot embedded into the website that answers customer, pricing, subsidy, and tender queries using company knowledge base documents and live database records.

---

## Technology Stack

| Layer | Technology | Details |
|---|---|---|
| **Frontend** | React.js 18 (Vite) | Tailwind CSS, Lucide React icons, React Router v6, floating AI Chat Widget |
| **Backend** | Express.js (Node.js) | RESTful API, JWT Authentication, Hybrid TF-IDF RAG Engine, Ollama & ChromaDB bridge |
| **Primary Database** | MongoDB (Mongoose ODM) | Stores projects, govt tenders, customer inquiries, and admin users (with automatic local fallback) |
| **Relational Database** | MySQL | Relational SQL schema included at `server/data/mysql_schema.sql` |
| **Python AI / RAG** | ChromaDB, SentenceTransformers, Ollama (`qwen3:1.7b`) | Vector embeddings (`all-MiniLM-L6-v2`), PDF/Markdown indexing, and local LLM routing |

---

## Key Features

### 1. Interactive PM Surya Ghar Solar ROI & Subsidy Estimator
- Calculates recommended capacity (`kWp`), estimated panel count, roof-area sufficiency, gross EPC cost, **Central Govt Subsidy (up to ₹78,000)**, net investment, monthly and annual savings, payback period (years), and annual CO2 offset.
- Supports one-click **"Claim Subsidy & Book Free Site Survey"** to pre-fill and submit an inquiry directly into the CRM pipeline.

### 2. Civil Construction Cost & Material Breakdown Tool
- Estimates built-up area and total construction budget across **Standard (₹1,650/sq.ft)**, **Premium (₹2,150/sq.ft)**, and **Luxury (₹2,850/sq.ft)** grades.
- Provides itemized material and labor cost splits: **Steel (24%)**, **Cement (16%)**, **Sand & Aggregates (12%)**, **Finishing & Tiles (18%)**, **Labor & Supervision (20%)**, and **MEP & Fittings (10%)**.

### 3. Government Tenders & Project Portfolio
- Searchable and filterable catalog of completed and ongoing PWD, Municipal, Hospital, and Solar EPC contracts with tender numbers, departments, capacities, and budgets.

### 4. RAG-Powered GoldenKey AI Advisor
- Floating chatbot available across the site with **`DIRECT` vs `RETRIEVE`** query routing.
- Displays expandable **RAG Source Citations & Relevance Scores** beneath answers.
- Automatically refreshes its index whenever projects or tenders are added, updated, or deleted in the Admin CRM.
- Works offline out-of-the-box via the Node.js TF-IDF RAG engine and automatically upgrades when local **Ollama** (`qwen3:1.7b`) or **ChromaDB** is running.

### 5. Admin Operations & CRM Dashboard (`/admin`)
- JWT-authenticated admin portal (`admin@goldenkey.com` / `admin123`).
- Manage customer leads (`New` -> `Inspection Scheduled` -> `Feasibility Review` -> `Quotation Sent` -> `Contract Won` -> `Closed`), create/delete projects, monitor MongoDB connection status, and trigger RAG re-indexing.

---

## Project Structure

```text
Mini_Project/
├── .gitignore                        # Git ignore rules (Node, Python, ChromaDB, .env)
├── package.json                      # Root helper scripts
├── README.md                         # Project documentation
├── SIMPLE_PROJECT_GUIDE.md           # Non-technical overview
├── start-project.bat                 # Windows launcher for backend + frontend
├── run-tests.bat                     # Windows runner for automated tests
├── view-database.bat                 # Windows script to inspect MongoDB records
├── client/                           # React.js Frontend (Vite + Tailwind CSS)
│   ├── public/goldenkey-logo.jpg     # Company logo
│   └── src/
│       ├── components/               # Navbar, Footer, ProjectCard, Calculators, AiChatWidget, InquiryModal
│       ├── context/AuthContext.jsx   # Admin JWT session context
│       ├── pages/                    # Home, Solar, Construction, GovtProjects, Calculators, Contact, Admin
│       └── services/api.js           # REST API client
├── server/                           # Express.js Backend API
│   ├── config/                       # MongoDB connection (db.js) & seeder (seed.js)
│   ├── data/                         # defaultSeedData.json & mysql_schema.sql
│   ├── middleware/                   # JWT authMiddleware.js & fallbackStore.js
│   ├── models/                       # Mongoose schemas (Project, Inquiry, User)
│   ├── routes/                       # auth, projects, inquiries, calculator, stats, ai
│   ├── services/ragService.js        # Hybrid RAG indexing, routing & Ollama bridge
│   ├── server.js                     # Express entry point
│   └── test-runner.js                # 20 automated unit & RAG integration tests
└── Golden-Key-Constructions/         # Python AI & ChromaDB RAG Pipeline
    ├── documents/                    # Knowledge base docs & PDFs
    ├── create_database.py            # Chunking & ChromaDB vector store builder
    ├── rag_tool.py                   # Semantic retrieval helper
    ├── agent.py                      # Ollama (qwen3:1.7b) routing RAG agent
    └── requirements.txt              # Python AI dependencies
```

---

## Installation & Setup

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**
- **MongoDB Community Server** (optional — app includes automatic local fallback if MongoDB is offline)
- **Python 3.10+** and **Ollama** (optional — only needed if running the standalone Python + ChromaDB + `qwen3:1.7b` pipeline)

### 1. Clone & Install Dependencies

```bash
git clone <repository-url>
cd Mini_Project

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Configure Environment Variables

Verify or update `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/goldenkey_db
JWT_SECRET=goldenkey_secret_token_key_2026_entrepreneur
ADMIN_EMAIL=admin@goldenkey.com
ADMIN_PASSWORD=admin123
OLLAMA_URL=http://127.0.0.1:11434
OLLAMA_MODEL=qwen3:1.7b
```

### 3. Seed Sample Data (Optional, requires MongoDB running)

```bash
cd server
npm run seed
```

### 4. Run the Application

**Option A — Windows One-Click Launcher:**
Double-click `start-project.bat` in the root folder.

**Option B — Manual Terminal Startup:**

```bash
# Terminal 1: Start Express Backend (http://localhost:5000)
cd server
npm start

# Terminal 2: Start React Frontend (http://localhost:5173)
cd client
npm run dev
```

- **Web Application:** `http://localhost:5173`
- **Admin CRM Portal:** `http://localhost:5173/admin/login`
  - **Email:** `admin@goldenkey.com`
  - **Password:** `admin123`

---

## API Endpoints Overview

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Server & database health status |
| `GET` | `/api/stats` | Public | Business KPIs and project counts |
| `GET` | `/api/projects` | Public | List/filter solar, civil, and govt projects |
| `POST` / `PUT` / `DELETE` | `/api/projects/:id` | Admin | Create, update, or remove projects |
| `POST` | `/api/inquiries` | Public | Submit quote or site survey request |
| `GET` / `PATCH` / `DELETE` | `/api/inquiries/:id` | Admin | View leads and update pipeline status |
| `POST` | `/api/calculator/solar` | Public | Solar kWp, PM Surya Ghar subsidy & ROI calculation |
| `POST` | `/api/calculator/construction` | Public | Civil cost & material breakdown calculation |
| `POST` | `/api/ai/chat` | Public | RAG AI assistant Q&A with source citations |
| `POST` | `/api/ai/search` | Public | Semantic chunk retrieval |
| `GET` | `/api/ai/status` | Public | RAG index chunk count and source status |
| `POST` | `/api/ai/reindex` | Admin | Rebuild RAG index from docs and MongoDB |
| `POST` | `/api/auth/login` | Public | Admin authentication (returns JWT) |

---

## Running Automated Tests

The test suite verifies solar subsidy logic, construction breakdowns, project filtering, inquiry pipeline transitions, JWT authentication, and RAG retrieval/routing (20 tests total).

```bash
npm test
```

Or on Windows, double-click `run-tests.bat`.

---

## Optional: Standalone Python RAG Pipeline (`Golden-Key-Constructions/`)

If you want to index PDFs into ChromaDB and run the standalone Python CLI agent:

```bash
cd Golden-Key-Constructions
pip install -r requirements.txt
ollama pull qwen3:1.7b
python create_database.py
python agent.py
```

---

## Database Options

- **MongoDB (Default):** Connects to `mongodb://127.0.0.1:27017/goldenkey_db`. If the MongoDB daemon is stopped, the server switches to its built-in fallback store so the site remains functional.
- **MySQL (Relational Alternative):** Import `server/data/mysql_schema.sql` into MySQL Workbench or phpMyAdmin to create the `goldenkey_db` tables and sample records.
