import pdfplumber
from langchain_community.llms import Ollama
from langchain.prompts import PromptTemplate
import json

class RequirementsAgent:
    def __init__(self, model="llama3"):
        self.llm = Ollama(model=model)
        self.template = """
        You are a Technical Requirements Extractor. Analyze the following RFP text and extract the key technical requirements.
        Format the output as a JSON object with categories like 'Database', 'Security', 'Frontend', 'Integrations'.
        
        RFP Text:
        {text}
        
        Requirements JSON:
        """
        self.prompt = PromptTemplate(template=self.template, input_variables=["text"])

    def extract(self, pdf_path):
        text = ""
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                text += page.extract_text()
        
        chain = self.prompt | self.llm
        response = chain.invoke({"text": text[:4000]}) # Limit text for demo
        return response

if __name__ == "__main__":
    # Mock usage
    # agent = RequirementsAgent()
    # print(agent.extract("data/inputs/campus-rfi.pdf"))
    print("Requirements Agent ready.")
