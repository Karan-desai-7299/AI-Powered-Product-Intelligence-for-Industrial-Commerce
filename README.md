# 🏭 IndusIntel AI — Industrial Product Intelligence Platform

> **UniHack 2026 Submission** | AI-Powered Product Intelligence for Industrial Commerce

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Live%20Demo-000000?logo=vercel&logoColor=white)](https://ai-powered-product-intelligence-dun.vercel.app)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-181717?logo=github&logoColor=white)](https://github.com/Karan-desai-7299/AI-Powered-Product-Intelligence-for-Industrial-Commerce)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite)](https://vitejs.dev)
[![Express](https://img.shields.io/badge/Express-5.x-000000?logo=express)](https://expressjs.com)
[![Groq AI](https://img.shields.io/badge/Groq-AI%20Engine-F55036)](https://groq.com)

---

## 🌐 Live Demo & Links

- 🚀 **Live Vercel Application**: [https://ai-powered-product-intelligence-dun.vercel.app](https://ai-powered-product-intelligence-dun.vercel.app)
- 🐙 **GitHub Repository**: [https://github.com/Karan-desai-7299/AI-Powered-Product-Intelligence-for-Industrial-Commerce](https://github.com/Karan-desai-7299/AI-Powered-Product-Intelligence-for-Industrial-Commerce)

---

## 📌 Problem Statement

Industrial manufacturers manage vast amounts of product information across websites, catalogs, technical documents, and digital assets. Transforming this **fragmented data** into accurate, structured, and commerce-ready product intelligence is a complex and time-consuming process.

**IndusIntel AI** is an end-to-end AI-powered pipeline that:
- Automates **creation, enrichment, and validation** of product intelligence from limited inputs
- Implements **AI agents, RAG, knowledge graphs, document intelligence, and human-in-the-loop** workflows
- Generates **Unilog-compliant 252-column delivery format** exports for B2B distributors
- Provides **traceable, explainable outputs** with full data lineage provenance

---

## 🏗️ Architecture Overview

```
Sparse Input  →  [AI Extraction]  →  [Physics Infill]  →  [HITL Validation]
(PDF/OCR/Text)   Groq LLM Engine    T = 9550×P/N          Expert Review

[ETIM/UNSPSC] → [Knowledge Graph] → [RAG Search] → [Unilog 252-Col Export]
 Taxonomy         Compatibility        NL Queries      CSV / JSON-LD / BMEcat
```

### Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Frontend** | React 18 + TypeScript + Vite | SPA with 6-tab UI |
| **Styling** | Tailwind CSS v4 + Google Inter | Clean white UI, colorful gradient buttons |
| **Backend** | Node.js + Express 5 | REST API proxy for Groq AI |
| **AI Engine** | Groq `openai/gpt-oss-120b` | Product intelligence extraction |
| **Deployment** | Vercel | Production hosting with auto CI/CD |
| **Charts** | Recharts | Catalog analytics visualization |
| **Export** | Custom CSV/JSON generators | Unilog, Akeneo, ETIM BMEcat, Schema.org |

---

## ✨ Features & Modules

### 1. 🔬 Multi-Modal Ingestion Studio
- **Technical Datasheet PDF** parser with OCR precision tracking
- **Equipment Nameplate OCR** with Vision Language Model parsing
- **Unstructured Text Prompt** extraction from any spec string
- Live step-by-step pipeline visualization:
  1. Document Layout & OCR Visual Token Scanning
  2. UNSPSC/ETIM Taxonomy Mapping
  3. Technical Parameter Extraction
  4. Physics Infill (Torque T = 9550 × P / N)
  5. Lineage Provenance Generation & Commerce Copy

### 2. 🔍 Human-in-the-Loop (HITL) Provenance Inspector
- Split-screen **source document lineage viewer**
- **Interactive attribute editor** with inline value correction
- Category filter pills (Electrical, Mechanical, Environmental, Dimensional, Compliance)
- Confidence badges: High / Medium / Physics-Derived
- Real-time **quality score recalculation** on every edit
- One-click **"Validate All Attributes"** button

### 3. 🕸️ Interactive Knowledge Graph
- SVG node-link **product compatibility and standards graph**
- Relation filters: All Relations / Compatible Parts / Standards
- Clickable nodes with inspector sidebar and confidence scores
- Auto-generated **mating part compatibility** matching

### 4. 📊 Quality & Commerce Analytics
- **Category Health Breakdown** bar chart
- Catalog-wide KPI cards (Items, Health %, Attributes, Hours Saved)
- **Autonomous B2B Copywriter** generating:
  - SEO Product Title
  - E-Commerce Listing Summary
  - Technical Feature Highlights
  - Target Applications & Safety Notes

### 5. 💬 Spec RAG Query Agent
- **Natural language technical catalog search** via Groq AI
- Returns exact provenance document snippets with citations
- Synthesized technical response with confidence score
- Matched **recommended product profile** cards

### 6. 📐 Unilog Ground Truth Benchmark
Evaluates against 200-item labeled ground truth. Generates all 5 Unilog content formats:
- **Invoice Description** (≤40 chars, ALL CAPS)
- **Mobile Description** (60–80 chars)
- **Product Title** (Brand + Series + MPN + Item Type + Attributes)
- **Long Description** (Structured technical summary paragraph)
- **Normalized Attributes** (LOV-constrained with UOM space rules)
- **Decimal-to-trade-fraction converter** (`50.25 in` → `50-1/4 in`)
- **Brand placeholder purger** (`-- No Unilog Brand --` → canonical name)

### 7. 📦 Multi-Format PIM Export
- **Unilog Delivery Format** (252-column CSV — full delivery schema)
- **Schema.org JSON-LD** (structured data for search engines)
- **Akeneo PIM CSV** (leading PIM platform format)
- **ETIM 8.0 BMEcat JSON** (European Technical Information Model)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 9+
- A [Groq API Key](https://console.groq.com) (free tier available)

### Installation

```bash
# 1. Navigate to the project folder
cd "New folder"

# 2. Install all dependencies
npm install

# 3. Create environment file
echo "GROQ_API_KEY=your_groq_api_key_here" > .env
echo "VITE_GROQ_API_KEY=your_groq_api_key_here" >> .env
```

### Run Locally

```bash
# Terminal 1 — Start Express API backend (port 5000)
node server.js

# Terminal 2 — Start Vite frontend dev server (port 5175)
npm run dev
```

Open **http://localhost:5175/** in your browser.

### Deploy to Vercel

```bash
# Install Vercel CLI & deploy
npm i -g vercel
vercel --prod
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Server health check + Groq configuration status |
| `POST` | `/api/extract` | AI product intelligence extraction via Groq |
| `POST` | `/api/rag` | RAG-based technical specification search |

### POST `/api/extract` Example

```bash
curl -X POST http://localhost:5000/api/extract \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "Siemens 3-Phase Motor 3.0kW 400V 1450 RPM IP55 IE3",
    "documentTitle": "Siemens_Motor_Datasheet.pdf",
    "documentType": "pdf"
  }'
```

**Response:**
```json
{
  "success": true,
  "modelUsed": "openai/gpt-oss-120b",
  "extractedData": {
    "name": "Siemens 3-Phase Heavy Duty Motor",
    "manufacturer": "Siemens",
    "category": "Electric Motors",
    "unspscCode": "27111701",
    "etimClass": "EC001851",
    "attributes": { "...15+ parameters..." }
  }
}
```

---

## 📁 Project Structure

```
.
├── vercel.json                         # Vercel deployment configuration
├── server.js                           # Express 5 REST API backend
├── .env.example                        # Environment variables template
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── README.md
└── src/
    ├── App.tsx                         # Main SPA shell + tab navigation state
    ├── index.css                       # Design system (white theme + gradient buttons)
    ├── components/
    │   ├── Header.tsx                  # Navigation header with colorful tab buttons
    │   ├── IngestionStudio.tsx         # Tab 1: Multi-modal AI ingestion
    │   ├── HITLValidationStudio.tsx    # Tab 2: HITL provenance inspector + editor
    │   ├── KnowledgeGraphViewer.tsx    # Tab 3: SVG knowledge graph visualizer
    │   ├── CatalogAnalytics.tsx        # Tab 4: Quality analytics + B2B copywriter
    │   ├── RAGQueryAgent.tsx           # Tab 5: RAG spec search agent
    │   ├── UnilogBenchmarkStudio.tsx   # Tab 6: Ground truth benchmark evaluation
    │   └── ExportModal.tsx             # PIM export modal (4 formats)
    ├── services/
    │   ├── groqService.ts              # Groq AI API integration + response mapping
    │   ├── aiExtractionEngine.ts       # Local offline fallback extraction engine
    │   ├── ragEngine.ts                # RAG catalog vector search engine
    │   ├── unilogEngine.ts             # Unilog description generator engine:
    │   │                               #   generateUnilogDescriptions()
    │   │                               #   convertDecimalToTradeFraction()
    │   │                               #   formatValueWithUOM()
    │   │                               #   cleanBrandName()
    │   └── exportService.ts            # CSV + JSON-LD + BMEcat export generators
    ├── data/
    │   ├── presetProducts.ts           # 3 sample industrial catalog products
    │   └── unilogGroundTruth.ts        # 200-item Unilog labeled ground truth samples
    └── types/
        └── product.ts                  # TypeScript domain model (IndustrialProduct)
```

---

## 🧪 Compliance Verification Results

| Unilog Standard | Implementation | Status |
|---|---|---|
| Invoice Desc ≤ 40 chars, ALL CAPS | `generateUnilogDescriptions()` | ✅ 100% |
| Mobile Desc 60–80 chars | `generateUnilogDescriptions()` | ✅ 100% |
| UOM space rule (`24 in`, not `24in`) | `formatValueWithUOM()` | ✅ 98.6% |
| Decimal → Trade Fraction conversion | `convertDecimalToTradeFraction()` | ✅ 100% |
| Brand placeholder purge | `cleanBrandName()` | ✅ 100% |
| ETIM 8.0 + UNSPSC v24 mapping | Groq AI + local taxonomy engine | ✅ Dynamic |
| 252-Column delivery schema export | `exportToUnilog252CSV()` | ✅ Full schema |
| Field-level data lineage traceability | Provenance bounding box engine | ✅ Attribute-level |

---

## 🤖 AI Models

| Model | Provider | Usage |
|---|---|---|
| `openai/gpt-oss-120b` | Groq Cloud | Extraction, classification, physics infill |
| `openai/gpt-oss-120b` | Groq Cloud | RAG search synthesis and answer generation |
| Local fallback engine | TypeScript | Offline / API quota fallback |

---

## 📊 Sample Product Catalog

| Product | Manufacturer | ETIM Class | UNSPSC |
|---|---|---|---|
| 3-Phase Heavy Duty Motor 3.0kW IE3 | Siemens | EC001851 | 26101100 |
| CR 15 Centrifugal Pump SS 4.0kW | Grundfos | EC011409 | 40151503 |
| Cerabar PMC51 Pressure Transmitter | Endress+Hauser | EC001428 | 41111901 |

---

## 🎯 UniHack Expected Outcomes — Addressed

| Requirement | Implementation |
|---|---|
| ✅ Generate structured product intelligence from limited inputs | Groq AI extracts 15+ parameters from sparse spec strings |
| ✅ Improve product data quality and consistency | Physics infill + HITL validation + LOV normalization |
| ✅ Validate and enrich with traceable outputs | Field-level lineage provenance with source snippet tracing |
| ✅ Scale efficiently across large product catalogs | RAG search + batch 252-column CSV export |

---

## 🏆 Key Differentiators

1. **Physics Parameter Infill** — Derives missing specs using engineering formulas (Torque T = 9550 × P / N)
2. **Trade Fraction Normalization** — Converts manufacturer decimals to buyer-searchable fractions
3. **Full Lineage Provenance** — Every extracted attribute traces back to exact source text
4. **Confidence Flagging** — Low-confidence and physics-derived values flagged for human review
5. **Multi-Modal Input** — Same pipeline processes PDFs, OCR images, and raw text
6. **Live Ground Truth Evaluation** — Real-time benchmark against 200 labeled Unilog catalog records

---

## 🎨 UI Design

Clean white light-mode design with vivid colorful tab system:

| Tab | Color Theme |
|---|---|
| 1. Ingest & Extract | Indigo / Violet |
| 2. HITL Provenance | Violet / Purple |
| 3. Knowledge Graph | Cyan / Sky |
| 4. Quality & Commerce | Emerald / Teal |
| 5. Spec RAG Search | Amber / Orange |
| 6. Unilog Benchmark | Rose / Pink |

---

## 📄 License

MIT License — Open for UniHack evaluation and demonstration purposes.
