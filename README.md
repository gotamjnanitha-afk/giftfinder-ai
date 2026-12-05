# GiftFinder AI

A full-stack capstone starter project for personalized gift recommendations.

## Technology stack

- Frontend: React + Vite + CSS
- Backend: Python Flask
- Database: SQLite
- AI: Google Gemini API (optional until an API key is configured)

## Requirements

Install:
- Python 3.10 or newer
- Node.js LTS and npm
- Visual Studio Code

## 1. Open the project

Extract `GiftFinder-AI.zip`, then open the extracted `GiftFinder-AI` folder in VS Code.

## 2. Start the backend (Terminal 1)

In PowerShell:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate
pip install -r requirements.txt
Copy-Item .env.example .env
python app.py
```

Keep this terminal open. Flask runs at `http://127.0.0.1:5000`.

If PowerShell blocks virtual-environment activation, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate
```

## 3. Start the frontend (Terminal 2)

Open a second VS Code terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

Vite proxies `/api` requests to Flask on port 5000.

## 4. Enable Gemini AI (optional)

1. Visit https://aistudio.google.com/apikey
2. Create or copy a Gemini API key.
3. Open `backend/.env`.
4. Set:

```env
GEMINI_API_KEY=PASTE_YOUR_API_KEY_HERE
GEMINI_MODEL=gemini-2.0-flash
```

5. Stop and restart Flask.

Without a key, the app returns clearly labelled demo gift ideas so you can test the complete frontend/backend flow.

Keep `.env` private. Never put the API key in frontend code or commit it to GitHub.

## 5. Useful URLs

- Frontend: http://localhost:5173
- Backend: http://127.0.0.1:5000
- Health check: http://127.0.0.1:5000/api/health
- Recommendation history: http://127.0.0.1:5000/api/history

## API

- `GET /api/health` — backend and database status
- `POST /api/recommend` — generate recommendations and save history
- `GET /api/history` — retrieve recent recommendation history

## Troubleshooting

- If `python` is not recognized, install Python and enable “Add Python to PATH”.
- If `npm` is not recognized, install Node.js LTS and reopen VS Code.
- If port 5173 or 5000 is already in use, stop the other process using that port.
- If Gemini fails, check the API key, model name, internet connection, and backend terminal output.
