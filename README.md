# 🚀 ProposalFlow AI

[![Frontend](https://img.shields.io/badge/Frontend-React%20%7C%20Vite-blue.svg)](#)
[![Backend](https://img.shields.io/badge/Backend-FastAPI-009688.svg)](#)
[![AI Stack](https://img.shields.io/badge/AI-LangChain%20%7C%20Ollama-ff69b4.svg)](#)

**ProposalFlow AI** is an autonomous, full-stack platform designed to instantly transform complex customer RFP/RFI documents into structured technical proposals, architectural diagrams, and executive presentations.

By leveraging powerful Large Language Models and Retrieval-Augmented Generation (RAG), this platform replaces expensive enterprise solutions with a highly scalable, privacy-first alternative.

## ✨ Key Features
- **Intelligent Requirements Extraction:** Automatically parses unstructured PDF and Word documents to extract core objectives and metadata.
- **RAG-Powered Analysis:** Utilizes **LangChain** and **ChromaDB** to map extracted requirements against historical datasets for highly accurate proposal generation.
- **Local & Cloud AI Engines:** Supports flexible LLM orchestration via **Ollama** (for local privacy) and **Groq** (for blazing-fast cloud inference).
- **Automated Document Generation:** Instantly outputs formatted `.docx` proposals and `.pptx` slide decks using Python document processing libraries.
- **Dynamic Frontend Dashboard:** Features a beautiful, responsive React dashboard with a built-in AI Chatbot for iterative proposal refinement.

## 🛠️ Technology Stack
### Frontend
- **React 18** (Vite)
- **Lucide Icons**
- **Vanilla CSS** (Custom Glassmorphism Design System)
- Hosted on **Netlify**

### Backend
- **FastAPI** (Python 3)
- **Uvicorn**
- **LangChain**
- Hosted on **Render**

### Data & AI
- **ChromaDB** (Vector Indexing)
- **Groq API / Ollama** (LLM inference)
- **pdfplumber / python-docx** (Document processing)

## 💻 Local Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/vaishnavithulir/Proposalflow.git
cd Proposalflow
```

### 2. Start the Backend
```bash
cd backend
pip install -r ../requirements.txt
export GROQ_API_KEY="your-api-key"
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### 3. Start the Frontend
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The dashboard will be available at `http://localhost:5173`.
