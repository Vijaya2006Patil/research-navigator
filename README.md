# Research Navigator - Student Research Guidance Platform

Core pages: **Home, Learn, Topic Finder, My Plan, Library, and Saved Plans**, with **login and account creation** and an **AI chatbot on every page**.

| Part | Technology |
|---|---|
| Frontend | React.js (Vite), HTML5, CSS3, JavaScript |
| Backend | Python Flask (REST API) |
| Database | MongoDB when available, with local SQLite fallback for accounts and saved plans |
| AI | Google Gemini API (chatbot, level-based explanations, personalised plans) |
| Papers | OpenAlex API, with Crossref DOI search as a fallback |
| Plan PDF | ReportLab (server side) |
| Version control | Git and GitHub |

## 1. Prerequisites
- Python 3.10+, Node.js 18+ (MongoDB is optional; when it is unavailable, saved plans use local SQLite)
- A free Gemini API key from https://aistudio.google.com/apikey

## 2. Run the backend
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate      macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # set GEMINI_API_KEY and replace SECRET_KEY with a unique random value
python app.py               # http://localhost:5000
```
Check it works: open http://localhost:5000/api/health

## 3. Run the frontend (new terminal)
```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```
Vite forwards `/api` to Flask, so no extra setup is needed. For production set `VITE_API_URL` to your deployed API URL.

## 4. REST API
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/chat | Chatbot answer (Gemini; adds real OpenAlex papers when you ask about papers) |
| POST | /api/explain | Level-based AI explanation for the Learn page |
| POST | /api/topics/suggest | Suggest focused research topics and prerequisite skills |
| POST | /api/auth/register | Create an account and sign in |
| POST | /api/auth/login | Sign in to an existing account |
| GET | /api/auth/me | Get the current signed-in account |
| POST | /api/auth/logout | Sign out |
| POST | /api/topics/suggest | Suggest focused research topics, keywords, and prerequisite skills |
| POST | /api/plan/generate | Personalised roadmap from domain, title, problem, level, goal, weeks |
| POST | /api/plan/pdf | Plan as a PDF download |
| GET | /api/papers?q= | Search papers on OpenAlex |
| POST | /api/papers/compare | Compare abstracts for cautious, possible gap suggestions |
| POST | /api/papers/compare | Compare selected paper abstracts for cautious, possible gap suggestions |
| POST / GET | /api/plans | Save / list saved plans (MongoDB or SQLite fallback) |
| DELETE | /api/plans/<id> | Delete a saved plan |

All main app pages require a signed-in account; only login and account creation are available before signing in. Account passwords are stored as salted hashes; sessions use HTTP-only cookies. If MongoDB is unavailable at backend startup, accounts and saved plans use local SQLite in `backend/plans.sqlite3`. For a cross-site HTTPS deployment, set `SESSION_COOKIE_SECURE=true`, `SESSION_COOKIE_SAMESITE=None`, a strong `SECRET_KEY`, and `FRONTEND_ORIGIN` to the exact frontend origin. Accounts currently have no email verification or password-recovery flow. Plans created before logging in remain under that browser's guest id and are not automatically moved into an account.

## 5. Git and GitHub
```bash
git init
git add .
git commit -m "Research Navigator: first version"
git branch -M main
git remote add origin https://github.com/<your-username>/research-navigator.git
git push -u origin main
```
`.env` is in `.gitignore`, so your API key is never uploaded.

## Troubleshooting
- **"GEMINI_API_KEY is not set"**: create `backend/.env` and restart Flask.
- **"Gemini rejected the request"**: check the key, or set `GEMINI_MODEL` in `.env` to a model name currently listed in Google AI Studio.
- Gemini calls use `GEMINI_FALLBACK_MODEL` after transient overloads; set it to another model enabled for your API key. Calls use short retries and briefly avoid a model that just returned a server error.
- Paper searches try OpenAlex first and retry transient GET failures. If OpenAlex is unreachable, the backend searches Crossref and returns DOI-backed records. If both indexes are blocked, check outbound HTTPS/DNS access from the backend host; local browser internet access alone is not enough.
- **Accounts or saved plans cannot be stored**: MongoDB is optional for local development; if it is unavailable when the backend starts, the backend automatically uses `backend/plans.sqlite3`. Restart Flask after changing database configuration.
# research-navigator-
