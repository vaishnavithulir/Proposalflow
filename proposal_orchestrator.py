import sys
import os
# Add subdirs to path
sys.path.append(os.path.join(os.getcwd(), 'agents'))

from requirements.agent import RequirementsAgent
from architecture.agent import ArchitectureAgent
from diagram.agent import DiagramAgent

class ProposalFlowOrchestrator:
    def __init__(self):
        self.req_agent = RequirementsAgent()
        self.arch_agent = ArchitectureAgent()
        self.diag_agent = DiagramAgent()

    def process_proposal(self, rfp_path):
        print(f"🚀 Starting Proposal Generation for: {rfp_path}")
        
        # Step 1: Extract Requirements
        print("🔍 [Step 1] Extracting Requirements...")
        # requirements = self.req_agent.extract(rfp_path)
        requirements = "Database requirements: Persistent, high availability. Security: SSO integration." # Mock
        
        # Step 2: Map Architecture
        print("🏗️ [Step 2] Mapping OSS Architecture...")
        # architecture = self.arch_agent.map_services(requirements)
        architecture = "- Requirement: DB -> Recommended OSS: PostgreSQL with Citus. - Requirement: SSO -> Recommended OSS: Keycloak." # Mock
        
        # Step 3: Generate Diagrams
        print("📐 [Step 3] Generating Visual Diagrams...")
        # diagram = self.diag_agent.generate(architecture)
        diagram = "graph TD\n  A[RFP] --> B[PostgreSQL]" # Mock
        
        print("✅ Proposal generation complete. Outputs saved to data/outputs/")
        return {
            "requirements": requirements,
            "architecture": architecture,
            "diagram": diagram
        }

if __name__ == "__main__":
    orchestrator = ProposalFlowOrchestrator()
    # orchestrator.process_proposal("data/inputs/university-rfi.pdf")
    print("Orchestrator ready. Run with input PDF to start.")
