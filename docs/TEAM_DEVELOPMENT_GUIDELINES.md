# UdyogIQ — Team Development Guidelines

**Repository:** `udyog-iq`  
**Tagline:** Buy Smarter. Calculate Accurately. Quote Profitably.  
**Purpose:** Establish one shared development standard for all contributors.

---

## 1. Core Team Rules

All contributors must:
1. Follow the agreed folder structure and naming conventions.
2. Never push development work directly to `main`—always use task-specific branches and Pull Requests.
3. Keep each environment local (`.venv/` for Python, `node_modules/` for React); never commit them.
4. Keep secrets, credentials, and real database passwords out of Git. Use `.env` locally and keep `.env.example` with blank placeholders.
5. Update `requirements.txt` (backend/ML) or `package.json` (frontend) whenever a new library is added, and notify teammates.
6. Coordinate before editing shared files (database schema, API contracts, costing formulas, or ML interfaces).
7. Keep all financial calculations (landed cost, total cost, margin, selling price, variance) deterministic using transparent math formulas—never black-box AI guesses.

---

## 2. Standard Repository Structure

```text
udyog-iq/
├── README.md
├── requirements.txt
├── .gitignore
├── .env.example
├── data/
│   ├── raw/
│   │   └── synthetic_manufacturing_orders.csv
│   └── processed/
│       └── .gitkeep
├── docs/
│   ├── assets/                        # Workflow & architecture diagrams
│   ├── Documentation.pdf              # Detailed project report
│   ├── project_architecture.md        # System flow & technical overview
│   └── TEAM_DEVELOPMENT_GUIDELINES.md # This file
├── ml/
│   ├── notebooks/                     # Forecasting & cost estimation notebooks
│   └── src/                           # Reusable Python ML modules
├── backend/                           # Python Flask REST API & ReportLab PDF export
├── frontend/                          # React.js dashboard & What-if simulator
└── tests/                             # Formula & validation unit tests
```

---

## 3. Naming Conventions

| Element | Convention | Example |
| :--- | :--- | :--- |
| **Python files & modules** | `snake_case` | `price_forecaster.py`, `cost_estimator.py` |
| **Python functions & variables** | `snake_case` | `calculate_landed_cost()`, `target_margin` |
| **React components** | `PascalCase` | `SupplierComparison.jsx`, `WhatIfSimulator.jsx` |
| **Constants** | `UPPER_CASE` | `DEFAULT_TAX_RATE`, `MODEL_VERSION` |
| **Git branches** | `feature/task-name` or `bugfix/issue` | `feature/quote-pdf`, `bugfix/margin-calc` |
| **Notebooks** | Numbered `snake_case` | `01_wpi_price_forecasting.ipynb` |
| **Test files** | `test_` prefix | `test_costing_formulas.py` |

---

## 4. Shared Domain & Data Conventions

- **Estimated vs. Confirmed Prices:** Any supplier price adjusted by market forecast `%` change must always be labeled as an **estimate** with its market data source, forecast period, and last supplier quotation date.
- **No Double-Counting:** If inbound freight is included in a material's landed cost, do not add it again under order transportation expenses.
- **Margin vs. Markup:** Profit margin is always `Profit ÷ Selling Price` (not `Profit ÷ Cost`).
- **Missing Costs ≠ Zero:** Missing or unusual expense entries should be flagged by the **Hidden Cost Detector** for owner review, not silently filled with `0`.
- **Synthetic Data Transparency:** `data/raw/synthetic_manufacturing_orders.csv` is strictly for prototype demonstration of Model 2 (Production Cost Estimation). Never claim it represents live factory records.

---

## 5. Local Environment Setup

### Backend & ML (Python)
```bash
python -m venv .venv

# Windows PowerShell
.\.venv\Scripts\Activate.ps1

# Install dependencies
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

---

## 6. Git & GitHub Workflow

1. Pull the latest `main` before starting a new task:
   ```bash
   git switch main
   git pull origin main
   ```
2. Create a task-specific branch:
   ```bash
   git switch -c feature/supplier-comparison
   ```
3. Make changes, test locally, and commit with a clear message:
   ```bash
   git status
   git add .
   git commit -m "Add supplier comparison landed cost calculation"
   git push -u origin feature/supplier-comparison
   ```
4. Open a **Pull Request (PR)** on GitHub, briefly describe what changed and how you tested it, and get a teammate review before merging into `main`.

---

## 7. Team Responsibility Split

| Role / Area | Primary Focus | Main Folders |
| :--- | :--- | :--- |
| **Frontend Lead** | UI screens, comparison tables, What-if Profit Simulator, Plotly charts | `frontend/` |
| **Backend & DB Lead** | Flask REST APIs, MySQL schema, deterministic costing formulas, ReportLab PDF export | `backend/`, `tests/` |
| **ML & Data Lead** | WPI Mild Steel price forecasting, synthetic cost estimation model, notebooks | `ml/`, `data/` |

*(Adjust or share ownership as needed, but keep one clear owner per task/PR.)*

---

## 8. Pull Request Checklist

Before opening a Pull Request, confirm:
- [ ] Branch is up to date with the latest `main`.
- [ ] Code follows the folder structure and naming conventions.
- [ ] No hardcoded local paths (e.g., `C:\Users\...`), `.env`, `.venv/`, or `node_modules/` are committed.
- [ ] Core financial formulas are tested and verified.
- [ ] Notebooks (if modified) run cleanly from top to bottom without errors.
- [ ] PR description explains what changed and how it was tested.