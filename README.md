# 🛡️ AI Secure Data Intelligence Platform

> An intelligent security scanning platform — **AI Gateway · Data Scanner · Log Analyzer · Risk Engine**

---

## What This Project Does

This platform scans any text, log file, SQL query, or uploaded document and automatically detects sensitive data leaks, exposed credentials, and security vulnerabilities. It generates intelligent risk reports and applies security policies to block or mask dangerous content.

**In simple terms:** You paste or upload content → it finds passwords, API keys, tokens, and other secrets → tells you exactly what was found, how dangerous it is, and what to do about it.

---

## Features

- Detects 15+ types of sensitive data — passwords, API keys, tokens, credentials, and more
- Analyzes log files line by line with color-coded visual highlighting
- AI-powered security insights explaining each finding in plain language
- Risk scoring system — Low, Medium, High, Critical
- Policy engine that automatically blocks or masks sensitive content
- Supports file uploads — PDF, DOCX, TXT, LOG, SQL, CSV
- Clean modern web interface with drag-and-drop support

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Backend | Python + FastAPI | API server and processing engine |
| Backend | Uvicorn | Runs the FastAPI server |
| Backend | Pydantic | Data validation |
| Backend | PyPDF2 | PDF text extraction |
| Backend | python-docx | Word document extraction |
| Frontend | React + Vite | Web interface |
| Frontend | Axios | Connects frontend to backend |
| AI | LLM API | Generates security insights |

---

## Prerequisites

You need three things installed before you begin.

### 1. Python 3.10 or higher
Download from **https://python.org/downloads**

> ⚠️ **Windows:** During installation check the box **"Add Python to PATH"** before clicking Install.

Check it works:
```
python --version
```

### 2. Node.js 18 or higher
Download the LTS version from **https://nodejs.org**

Check it works:
```
node --version
npm --version
```

### 3. AI API Key
This project uses an AI API for generating security insights. You will need to obtain an API key and add it to the configuration file as described in the setup steps below.

---

## Project Structure

```
ai-secure-platform/
├── backend/
│   ├── main.py                 # Server entry point
│   ├── requirements.txt        # Python packages to install
│   ├── .env                    # Your configuration (API key goes here)
│   ├── routers/
│   │   └── analyze.py          # API endpoints
│   ├── models/
│   │   └── schemas.py          # Request and response formats
│   ├── services/
│   │   ├── ai_service.py       # AI integration
│   │   └── policy_engine.py    # Block / Mask / Allow logic
│   └── utils/
│       ├── detection.py        # Pattern detection rules
│       └── file_parser.py      # File reading (PDF, DOCX, TXT)
└── frontend/
    ├── index.html
    ├── package.json            # Node packages to install
    ├── vite.config.js          # Frontend configuration
    └── src/
        ├── App.jsx             # Main application
        ├── index.css           # Styling
        ├── services/
        │   └── api.js          # Backend communication
        └── components/         # UI components
            ├── Header.jsx
            ├── InputPanel.jsx
            ├── FileUpload.jsx
            ├── ResultPanel.jsx
            ├── RiskMeter.jsx
            ├── FindingsTable.jsx
            ├── InsightsPanel.jsx
            └── LogViewer.jsx
```

---

## Configuration

Before running the project, you must configure the API key.

Open the file `backend/.env` in any text editor (Notepad on Windows).

It will contain:
```
ANTHROPIC_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with the actual API key provided to you.

The file should look like this when done:
```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxxxxxx
```

**Rules:**
- No quotes around the key
- No extra spaces
- The file should contain exactly this one line

---

## Setup and Installation

### Step 1 — Extract the project

Unzip the project folder to any location on your computer, for example:
- Windows: `C:\Projects\ai-secure-platform`
- Mac/Linux: `~/Projects/ai-secure-platform`

---

### Step 2 — Set up the backend

Open **Command Prompt** (Windows) or **Terminal** (Mac/Linux).

Go into the backend folder:
```
cd ai-secure-platform/backend
```

Create a virtual environment:
```
python -m venv venv
```

Activate it:

**Windows:**
```
venv\Scripts\activate
```

**Mac/Linux:**
```
source venv/bin/activate
```

You will see `(venv)` appear at the start of your terminal line. This confirms it is active.

Install all dependencies:
```
pip install -r requirements.txt
```

Wait for this to finish completely before moving on.

---

### Step 3 — Set up the frontend

Open a **second terminal window**.

Go into the frontend folder:
```
cd ai-secure-platform/frontend
```

Install all dependencies:
```
npm install
```

Wait for this to finish completely before moving on.

---

## Running the Project

You need **two terminal windows open at the same time.**

### Terminal 1 — Backend

```
cd ai-secure-platform/backend
```

Activate the virtual environment:

Windows:
```
venv\Scripts\activate
```

Mac/Linux:
```
source venv/bin/activate
```

Set the API key for this session:

Windows:
```
set ANTHROPIC_API_KEY=your_api_key_here
```

Mac/Linux:
```
export ANTHROPIC_API_KEY=your_api_key_here
```

Start the server:
```
uvicorn main:app --reload --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete.
```

Keep this terminal open.

---

### Terminal 2 — Frontend

```
cd ai-secure-platform/frontend
npm run dev
```

You should see:
```
VITE ready
Local: http://localhost:5173/
```

Keep this terminal open.

---

### Open the App

Go to this address in your browser:
```
http://localhost:5173
```

Click **RUN SAMPLE LOG ANALYSIS** to verify everything is working.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Check server is running |
| POST | `/api/analyze` | Analyze text, log, SQL, or chat content |
| POST | `/api/analyze/file` | Upload and analyze a file |

### POST /api/analyze — Request Format

```json
{
  "input_type": "log",
  "content": "your content here",
  "options": {
    "mask": true,
    "block_high_risk": true,
    "log_analysis": true
  }
}
```

| Field | Values | Description |
|-------|--------|-------------|
| input_type | text, log, sql, chat, file | Type of content |
| content | any string | The content to analyze |
| mask | true / false | Replace secrets with [MASKED] tags |
| block_high_risk | true / false | Block action on critical risk |
| log_analysis | true / false | Enable line-by-line tracking |

### Response Format

```json
{
  "summary": "Content contains exposed credentials",
  "content_type": "log",
  "findings": [
    {
      "type": "password",
      "value": "adm***123",
      "risk": "critical",
      "line": 1,
      "description": "Password in plain text"
    }
  ],
  "risk_score": 15,
  "risk_level": "critical",
  "action": "blocked",
  "insights": ["Hardcoded password found on line 1"],
  "masked_content": "[MASKED:PASSWORD]"
}
```

---

## Detection Capabilities

| Type | Risk Level |
|------|-----------|
| Password | Critical |
| Database connection URL | Critical |
| AWS access key | Critical |
| Private key block | Critical |
| Credit card number | Critical |
| API key | High |
| Secret key | High |
| JWT token | High |
| Auth token | High |
| Brute force login pattern | High |
| Stack trace / error leak | Medium |
| Email address | Low |
| Phone number | Low |
| IP address | Low |

---

## Troubleshooting

**`python` not recognized**
Reinstall Python and check "Add Python to PATH" during installation. Restart terminal after.

**`(venv)` not showing**
Make sure you are inside the `backend` folder before running the activate command.

**`npm` not recognized**
Reinstall Node.js from https://nodejs.org and restart your terminal.

**Port permission error on Windows**
Run the frontend on a different port:
```
npm run dev -- --port 5173
```
Then open http://localhost:5173

**Blank page in browser**
Confirm `index.html` exists directly inside the `frontend/` folder. Restart `npm run dev`.

**AI insights not working**
Check that the API key in `backend/.env` is correct with no spaces or quotes around it.

**Frontend cannot reach backend**
Make sure both terminals are running. Backend must be on port 8000 and frontend on port 5173.

---

## Starting the Project After Closing

Each time you want to run the project again:

**Terminal 1:**
```
cd ai-secure-platform/backend
venv\Scripts\activate
set ANTHROPIC_API_KEY=your_api_key_here
uvicorn main:app --reload --port 8000
```

**Terminal 2:**
```
cd ai-secure-platform/frontend
npm run dev
```

Open: **http://localhost:5173**