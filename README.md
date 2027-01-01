# UdyogIQ

**Buy Smarter. Calculate Accurately. Quote Profitably.**

UdyogIQ is an AI-powered decision-support web platform built for small manufacturing businesses (MSMEs) to make smarter purchasing and pricing decisions, estimate complete manufacturing costs, and minimize the risk of quoting orders at a loss.

---

## Problem Statement
Small factories often receive customer enquiries that require quick selling-price estimates. Accurate pricing is difficult because:
- Raw-material prices fluctuate constantly, and owners cannot contact every supplier for a fresh quotation on every enquiry.
- Historical supplier quotes differ in material grade, unit, freight/transport charges, and payment terms—making direct comparison hard.
- Indirect manufacturing expenses (labour, electricity, machine usage, wastage, packaging, transport, overheads) are frequently overlooked during manual costing.
- Post-order estimated vs. actual expenses are rarely tracked, causing recurring estimation mistakes and hidden losses.

---

## Core Modules

### 1. Smart Supplier Management & Comparison
- Maintain structured supplier profiles and dated historical quotations (details, material specifications, prices, quantities, transportation charges, and payment terms).
- **Market-to-Supplier Price Estimation:** Analyses publicly available historical market price data (e.g., WPI monthly Mild Steel series from `eaindustry.nic.in`) to forecast market percentage trends and applies that `%` change to each supplier's **last recorded quotation**.
  - *Example:* If a supplier's last quote was **₹100/kg** and the predicted market trend is **+5%**, the estimated updated price is **₹105/kg**.
- Compares suppliers by estimated landed cost, material specifications, transport charges, payment terms, and historical records to recommend suitable options.
- **Transparency Rule:** Clearly distinguishes **estimated prices** from **confirmed supplier quotations** (displaying market data source, forecast period, and last quote date).

### 2. Production Cost Intelligence
- Calculates complete manufacturing expenses across: raw materials, labour, electricity, machine operation, wastage, packaging, transportation, and other overheads.
- Retrieves available historical material prices and suggests previous expense values while keeping owners in control to review and update entries.
- **Hidden Cost Detector:** Flags potentially missing or unusual expense entries before they silently shrink profit margins.
- **ML Production Cost Estimation:** A separate regression model trained on a **synthetically generated manufacturing dataset** (`data/raw/synthetic_manufacturing_orders.csv`) demonstrates ML-based order cost prediction alongside transparent formula costing.

### 3. Smart Quotation Generator & What-if Profit Simulator
- Recommends a selling price from total estimated production cost and desired target profit margin using deterministic math:
  $$\text{Selling Price} = \frac{\text{Total Production Cost}}{1 - \text{Profit Margin}}$$
- Identifies potentially loss-making quotations and evaluates whether a customer-proposed price covers costs and target profit.
- **What-if Profit Simulator:** Lets owners test scenarios (material price shifts, labour changes, order quantities, selling price adjustments) and see the instant impact on total cost, selling price, and expected profit.
- Exports professional **PDF customer quotations** (via ReportLab) with validity periods to account for raw-material price fluctuations.

### 4. Profitability Dashboard
- Tracks customer orders, estimated vs. actual expenses, expected profits, historical material prices, supplier performance, and purchasing comparisons.
- Post-order variance tracking lets owners record actual expenses after delivery, highlighting recurring estimation errors.
- Builds a growing historical database that improves future market-trend calibration and gradually replaces synthetic baseline data with real factory records.

---

## Machine Learning & AI Strategy

| Model / Layer | Approach & Data | Purpose |
| :--- | :--- | :--- |
| **1. Supplier Price Forecasting** | Public historical market data (WPI Mild Steel) | Forecasts market `%` change and applies it to each supplier's last recorded quotation. |
| **2. Production Cost Estimation** | Linear Regression / Random Forest Regressor on synthetic MSME order dataset | Demonstrates ML-based order cost estimation (prototype; to be validated on real factory data). |
| **Recommendation Engine** | Estimated landed cost + specs + terms + factory preferences | Compares and ranks suitable suppliers transparently. |
| **Financial Calculations** | Deterministic mathematical formulas | Computes total cost, profit margin, and recommended selling price (never black-box AI guesses). |

---

## Technology Stack

| Component | Technology |
| :--- | :--- |
| **Frontend** | React.js |
| **Backend** | Python Flask |
| **Database** | MySQL (SQL) |
| **Machine Learning** | Scikit-learn |
| **Data Processing** | Pandas & NumPy |
| **Data Visualization** | Plotly |
| **PDF Generation** | ReportLab |
| **Integration** | REST APIs |

---

## Repository Structure

```text
udyog-iq/
├── README.md
├── requirements.txt
├── .gitignore
├── .env.example
├── data/
│   └── raw/
│       └── synthetic_manufacturing_orders.csv
├── docs/
│   ├── assets/                        # Workflow & architecture diagrams
│   ├── Documentation.pdf              # Detailed project report
│   ├── project_architecture.md        # System flow & technical overview
│   └── TEAM_DEVELOPMENT_GUIDELINES.md # Branching & coding rules
├── ml/
│   ├── notebooks/                     # Forecasting & cost estimation notebooks
│   └── src/                           # Reusable Python ML modules
├── backend/                           # Python Flask REST API & ReportLab PDF export
├── frontend/                          # React.js dashboard & What-if simulator
└── tests/                             # Formula & validation unit tests
```

---

## Important Technical Considerations & Limitations
1. **Supplier Price Forecasting Limitation:** Public market price movements may not match individual supplier price movements exactly. The platform displays the market data source, forecast period, last supplier quotation date, and an estimated-price warning.
2. **Production Cost Estimation Limitation:** The initial prototype model is trained on a **synthetically generated manufacturing dataset** rather than private factory records. Real manufacturing records will be required to validate and calibrate the model before commercial deployment.
3. **Estimated vs. Confirmed Prices:** Predicted supplier prices are estimates, not live confirmed quotes. Owners should verify final procurement prices with suppliers before placing purchase orders.

---

## Future Scope
- **Delivery Reliability Prediction:** Predict on-time delivery probability and potential delays from historical delivery records.
- **Quality Performance Prediction:** Estimate expected material rejection rates from inspection records.
- **OCR-Based Document Extraction:** Extract supplier details, specs, prices, and terms from uploaded quotation PDFs and images.
- **AI-Powered Chatbot Assistant:** Conversational assistant grounded in stored platform data and verified calculations.
- **Advanced Supplier Intelligence:** Combine price forecasting, delivery reliability, and quality performance into one unified evaluation view.

---

## Documentation & Resources
- [Detailed Project Report (PDF)](docs/Documentation.pdf)
- [System Architecture](docs/project_architecture.md)
- [Team Development Guidelines](docs/TEAM_DEVELOPMENT_GUIDELINES.md)
- [Presentation Deck & Extra Docs (Google Drive)](YOUR_DRIVE_LINK_HERE)