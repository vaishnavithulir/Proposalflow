# ProposalFlow AI - Startup Script

Write-Host "--- ProposalFlow AI Stack ---" -ForegroundColor Yellow

# Check for Ollama
Write-Host "[1/3] Checking Ollama Status..." -ForegroundColor Cyan
try {
    $ollamaStatus = Invoke-WebRequest -Uri "http://localhost:11434/api/tags" -ErrorAction SilentlyContinue
    if ($ollamaStatus.StatusCode -eq 200) {
        Write-Host "  -> Ollama is running." -ForegroundColor Green
    }
} catch {
    Write-Host "  -> Warning: Ollama not detected at localhost:11434. Local LLM features may be disabled." -ForegroundColor Red
}

# Start Backend
Write-Host "[2/3] Starting FastAPI Backend..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; python main.py"

# Start Frontend
Write-Host "[3/3] Starting Vite Frontend..." -ForegroundColor Green
cd frontend
npm run dev
