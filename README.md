# Developer Productivity Insights Dashboard

A full-stack web application that analyzes engineering productivity data from an Excel workbook and surfaces developer metrics, visual trends, AI-style insights, and actionable recommendations.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18 + Tailwind CSS + Recharts |
| Backend   | Flask + Pandas + OpenPyXL         |
| Transport | REST API (JSON)                   |
| Upload    | Excel (.xlsx) via multipart/form  |

---

## Project Structure

```
app/
├── server/                    # Flask backend
│   ├── app.py                 # Entry point + CORS
│   ├── requirements.txt
│   ├── routes/
│   │   └── upload.py          # POST /upload endpoint
│   ├── services/
│   │   ├── metrics.py         # All metric calculations
│   │   └── insights.py        # Rule-based insights + recommendations
│   └── utils/
│       └── excel_parser.py    # Workbook parsing with openpyxl
│
├── client/                    # React frontend
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── services/
│       │   └── api.js          # fetch wrapper
│       ├── pages/
│       │   └── Dashboard.jsx   # Main page with tabs
│       └── components/
│           ├── Navbar.jsx
│           ├── FileUpload.jsx   # Drag-and-drop upload zone
│           ├── MetricCards.jsx  # 5 KPI cards
│           ├── TrendCharts.jsx  # Recharts area + bar charts
│           ├── InsightsPanel.jsx
│           └── TeamBreakdown.jsx # Expandable per-developer cards
│
└── sample_data.xlsx            # Sample workbook for testing
```

---

## Excel Workbook Schema

Your `.xlsx` file must contain exactly these 5 sheets:

### Developers
| Column      | Type    | Example          |
|-------------|---------|------------------|
| DeveloperID | integer | 1                |
| Name        | string  | Rahul Sharma     |
| Team        | string  | Backend          |

### Issues
| Column      | Type    | Example       |
|-------------|---------|---------------|
| IssueID     | integer | 42            |
| DeveloperID | integer | 1             |
| Status      | string  | Done          |
| StartDate   | date    | 2024-01-15    |
| DoneDate    | date    | 2024-01-20    |

### PullRequests
| Column      | Type    | Example    |
|-------------|---------|------------|
| PRID        | integer | 7          |
| DeveloperID | integer | 1          |
| OpenDate    | date    | 2024-01-18 |
| MergeDate   | date    | 2024-01-19 |

### Deployments
| Column       | Type    | Example    |
|--------------|---------|------------|
| DeploymentID | integer | 3          |
| PRID         | integer | 7          |
| DeployDate   | date    | 2024-01-20 |
| Status       | string  | Success    |

### Bugs
| Column        | Type    | Example    |
|---------------|---------|------------|
| BugID         | integer | 5          |
| DeveloperID   | integer | 1          |
| FoundDate     | date    | 2024-01-22 |
| ProductionBug | boolean | True       |

---

## Metrics Calculated

| Metric               | Formula                                            |
|----------------------|----------------------------------------------------|
| **Lead Time**        | Avg days from PR `OpenDate` → successful `DeployDate` |
| **Cycle Time**       | Avg days from Issue `StartDate` → `DoneDate`       |
| **Bug Rate**         | Production bugs ÷ completed issues × 100           |
| **Deploy Frequency** | Count of successful deployments                    |
| **PR Throughput**    | Count of merged pull requests                      |

---

## Getting Started

### 1. Clone / Unzip

```bash
cd app
```

### 2. Start the Backend

```bash
cd server
chmod +x start.sh
./start.sh
# Server runs at http://localhost:5000
```

Or manually:
```bash
cd server
pip install -r requirements.txt
python app.py
```

### 3. Start the Frontend

```bash
cd client
chmod +x start.sh
./start.sh
# App runs at http://localhost:3000
```

Or manually:
```bash
cd client
npm install
npm run dev
```

### 4. Open the App

Visit **http://localhost:3000** and upload the included `sample_data.xlsx` to see the dashboard in action.

---

## API Reference

### `POST /upload`

Accepts a multipart form upload of an `.xlsx` file.

**Response:**
```json
{
  "overall": {
    "metrics": {
      "leadTime": 4.47,
      "cycleTime": 8.44,
      "bugRate": 23.08,
      "deploymentFrequency": 15,
      "prThroughput": 30
    },
    "insights": ["🚨 Critical bug rate detected!"],
    "recommendations": ["Improve unit and integration test coverage before merging PRs."]
  },
  "developers": [
    {
      "developerID": 1,
      "developer": "Rahul Sharma",
      "team": "Backend",
      "metrics": { ... },
      "insights": [ ... ],
      "recommendations": [ ... ]
    }
  ],
  "trends": {
    "leadTime":    [{ "month": "2024-01", "value": 5.2 }],
    "cycleTime":   [{ "month": "2024-01", "value": 7.1 }],
    "deployments": [{ "month": "2024-01", "value": 3 }]
  },
  "summary": {
    "totalDevelopers": 5,
    "totalIssues": 50,
    "totalPRs": 40,
    "totalDeployments": 18,
    "totalBugs": 15
  }
}
```

### `GET /health`

Returns `{ "status": "ok" }` — use for readiness checks.

---

## Dashboard Features

### Overview Tab
- **5 KPI metric cards** color-coded by health (green/amber/red thresholds)
- **AI Insights panel** with severity-tagged signals
- **Recommendations panel** with numbered action items

### Trends Tab
- Lead time area chart (monthly)
- Cycle time area chart (monthly)
- Deployment frequency bar chart (monthly)

### Team Tab
- Expandable developer cards sorted by bug rate
- Per-developer metrics, insights, and actions

---

## Insight Engine Rules

| Condition               | Severity | Insight                                        |
|-------------------------|----------|------------------------------------------------|
| Lead Time > 14 days     | 🚨 Critical | Deployment pipeline has severe bottlenecks   |
| Lead Time > 7 days      | ⚠️ Warning | Slow deployment cycle detected               |
| Cycle Time > 10 days    | ⚠️ Warning | Issues taking too long to complete           |
| Bug Rate > 20%          | 🚨 Critical | Over 20% of issues result in production bugs |
| Bug Rate > 10%          | ⚠️ Warning | Elevated production bug rate                 |
| Deploy Frequency = 0    | 🚨 Critical | No successful deployments recorded           |
| PR Throughput < 5       | ⚠️ Warning | Low PR throughput                            |
| Lead Time ≤ 3 days      | ✅ Good    | Excellent lead time                          |
| Bug Rate ≤ 5%           | ✅ Good    | Low bug rate, healthy code quality           |

---

## Environment Variables

| Variable       | Default                  | Description              |
|----------------|--------------------------|--------------------------|
| `VITE_API_URL` | `` (empty, uses proxy)   | Backend API base URL     |
| `PORT`         | `5000` (Flask default)   | Backend server port      |

For production deployments, set `VITE_API_URL=https://your-api.example.com` before building.

---

## Production Build

```bash
# Build the frontend
cd client
npm run build
# Output in client/dist/

# Serve with Flask (optional)
# Copy dist/ to server/static/ and add a catch-all route
```
