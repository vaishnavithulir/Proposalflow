from langchain_community.llms import Ollama
from langchain.prompts import PromptTemplate

class ArchitectureAgent:
    def __init__(self, model="llama3"):
        self.llm = Ollama(model=model)
        self.template = """
        You are a Cloud Solution Architect. Based on the requirements below, map them to the best open-source alternatives.
        Requirements:
        {requirements}
        
        Format:
        - Requirement: [The Need]
        - Recommended OSS: [The Tool]
        - Justification: [Why this tool?]
        
        Architecture Mapping:
        """
        self.prompt = PromptTemplate(template=self.template, input_variables=["requirements"])

    def map_services(self, requirements_json):
        chain = self.prompt | self.llm
        return chain.invoke({"requirements": requirements_json})

if __name__ == "__main__":
    print("Architecture Agent ready.")
