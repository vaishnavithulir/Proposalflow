# ProposalFlow AI: Technical Proposal Automation Platform

An autonomous, open-source platform that transforms customer RFP/RFI data into technical proposals, architecture diagrams, and demo scaffolds. Designed to replace enterprise tools like AWS Bedrock and Claude with 100% open-source alternatives.

## 🎯 Project Objective
Design and implement a platform that automates:
- **Requirements Extraction** from RFP/RFI documents (PDF/Word).
- **Architecture Mapping** to open-source and cloud services.
- **Diagram Generation** using Mermaid.
- **Document & Deck Creation** via Pandoc and Marp.

## 🏗️ Architecture Stack

Based on your requirements, we have integrated the following modern stack:

| Component | Choice | Purpose |
| :--- | :--- | :--- |
| **Agents (AgentCore)** | **LangChain** | Framework for building modular agents with memory and tool-calling capabilities. |
| **Knowledge Base** | **Flowwise** | Visual low-code platform for multi-agent RAG pipelines. |
| **LLM Engine** | **Ollama** | Local LLM hosting (Llama 3, Mistral, etc.) for privacy and performance. |
| **Vector Index** | **ChromaDB** | High-performance semantic retrieval and similarity search. |
| **Storage (S3)** | **MinIO** | S3-compatible object storage for document ingestion. |
| **Diagrams** | **Mermaid** | Automated architectural visualization. |
| **Version Control** | **GitHub** | Managing versioned outputs and feedback loops. |

## 🚀 Getting Started

1. **Infrastructure**: All components are containersized. Run `docker-compose up -d` to launch the stack.
2. **Frontend**: Open `index.html` to access the Management Dashboard.
3. **Agent Logic**: Located in the `/agents` directory.

## 🎨 Design System
- **Theme**: Obsidian Dark
- **Accents**: Cyber Blue (#00f2ff) & Electric Purple (#7000ff)
- **Typography**: Inter / Outfit
