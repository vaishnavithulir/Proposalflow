from langchain_community.llms import Ollama
from langchain.prompts import PromptTemplate

class DiagramAgent:
    def __init__(self, model="llama3"):
        self.llm = Ollama(model=model)
        self.template = """
        You are a Systems Designer. Generate a Mermaid.js diagram code for the following architecture mapping.
        Use 'graph TD' or 'sequenceDiagram'.
        
        Mapping:
        {mapping}
        
        Mermaid Code:
        """
        self.prompt = PromptTemplate(template=self.template, input_variables=["mapping"])

    def generate(self, mapping):
        chain = self.prompt | self.llm
        return chain.invoke({"mapping": mapping})

if __name__ == "__main__":
    print("Diagram Agent ready.")
