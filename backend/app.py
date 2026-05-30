from langchain_community.llms import Ollama
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import OllamaEmbeddings
from langchain.agents import initialize_agent, Tool
from langchain.agents import AgentType

# 1. Initialize local LLM via Ollama
llm = Ollama(model="llama3", base_url="http://localhost:11434")

# 2. Vector Store Setup (Chroma)
embeddings = OllamaEmbeddings(model="llama3")
vector_store = Chroma(
    persist_directory="./chroma_db", 
    embedding_function=embeddings
)

# 3. Define Tools for the Agent
def search_knowledge_base(query):
    """Searches the local ChromaDB for relevant project documentation."""
    docs = vector_store.similarity_search(query)
    return "\n".join([doc.page_content for doc in docs])

tools = [
    Tool(
        name="SearchKnowledgeBase",
        func=search_knowledge_base,
        description="Useful for when you need to answer questions about the current project architecture."
    )
]

# 4. Initialize the Agent
agent = initialize_agent(
    tools, 
    llm, 
    agent=AgentType.ZERO_SHOT_REACT_DESCRIPTION, 
    verbose=True
)

if __name__ == "__main__":
    print("Agentic Core initialized. Ready for requirements extraction.")
    # Example usage:
    # agent.run("Analyze the latest S3 bucket updates in MinIO and suggest a security policy.")
