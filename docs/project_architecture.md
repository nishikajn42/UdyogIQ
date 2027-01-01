# UdyogIQ — System Architecture

**Tagline:** Buy Smarter. Calculate Accurately. Quote Profitably.

This document outlines the technical architecture, data flow, machine learning pipelines, database schema, and core business logic for **UdyogIQ**.

---

## 1. High-Level Architecture

UdyogIQ follows a modular, 4-layer architecture to keep the user interface, business logic, data storage, and machine learning pipelines cleanly separated:

```text
┌─────────────────────────────────────────────────────────────┐
│                    1. Presentation Layer                    │
│              React.js (Vite) + Plotly Charts                │
│  Supplier Comparison | Costing | Simulator | PDF | Dashboard │
└────────────────────────────┬────────────────────────────────┘
                             │ REST APIs (JSON)
┌────────────────────────────▼────────────────────────────────┐
│                     2. Application Layer                    │
│                       Python Flask                          │
│  Routes | Validation | Deterministic Formulas | ReportLab   │
└──────────┬───────────────────────────────────┬──────────────┘
           │ SQL Queries                       │ Predictions
┌──────────▼──────────────┐     ┌──────────────▼──────────────┐
│     3. Data Layer       │     │        4. ML Layer          │
│         MySQL           │     │   Scikit-learn / Pandas     │
│ Suppliers, Quotes,      │     │ • Model 1: Market % Change  │
│ Market Prices, Orders,  │     │ • Model 2: Cost Estimation  │
│ Estimated vs Actuals    │     │   (Prototype: Synthetic CSV)│
└─────────────────────────┘     └─────────────────────────────┘
```

### Layer Responsibilities
- **Presentation Layer (React.js + Plotly):** Handles user forms, supplier comparison tables, interactive What-if Profit Simulator sliders, dashboards, and PDF quotation downloads.
- **Application Layer (Python Flask):** Exposes REST APIs, validates inputs, applies the market-to-supplier adjustment formula, runs deterministic financial calculations (cost, margin, variance), and generates quotation PDFs using ReportLab.
- **Data Layer (MySQL):** Stores master records (suppliers, materials, users) alongside historical logs (dated supplier quotes, market observations, forecasts, customer orders, estimated vs. actual expenses) without overwriting old records.
- **ML Layer (Scikit-learn, Pandas, NumPy):** Runs two independent prediction pipelines and returns predictions with metadata (model version, forecast date, horizon, and data source).

---

## 2. End-to-End System Workflow

1. **Customer Enquiry:** Factory owner enters product details, required quantity, and raw material specifications.
2. **Market Price Forecast (Model 1):** Historical public market data (e.g., WPI monthly Mild Steel series from `eaindustry.nic.in`) is used to forecast the expected `%` price change.
3. **Supplier Price Adjustment:** The forecasted `%` change is applied to each comparable supplier's **last recorded quotation** to estimate updated supplier-specific prices.
4. **Supplier Comparison:** Suppliers are compared using estimated landed cost, material grade/specs, delivery terms, and payment conditions. Predicted figures are clearly flagged as **estimates**, not confirmed quotes.
5. **Production Cost Intelligence:**
   - Formula-based costing computes expenses across 8 categories (Raw Materials, Labour, Electricity, Machine Operation, Wastage, Packaging, Transportation, Overheads).
   - **Hidden Cost Detector** flags missing, zero, or unusual expense entries for owner review.
   - **ML Cost Estimation (Model 2)** provides a separate prototype cost prediction alongside the formula calculation.
6. **What-if Simulation & Quotation:** Owner adjusts target margin or tests scenarios (price rises, quantity changes), checks loss risk, and exports a downloadable **PDF quotation** with a validity period.
7. **Post-Order Feedback Loop:** After order completion, actual expenses and procurement prices are recorded. The dashboard calculates cost variance to highlight recurring estimation mistakes and build real historical training data.

---

## 3. Machine Learning Pipelines

| Pipeline | Input Data | Algorithms Evaluated | Output & Metadata | Cold-Start / Fallback |
| :--- | :--- | :--- | :--- | :--- |
| **Model 1: Market Price Forecasting** | Public dated commodity series (WPI Mild Steel) | Naive baseline, ARIMA/SARIMA, Prophet, Random Forest (lag features) | Forecast `%` change, data source, forecast period, horizon | Show historical trend only if data is missing or quote is stale |
| **Model 2: Production Cost Estimation** | `data/raw/synthetic_manufacturing_orders.csv` (prototype) | Linear Regression, Random Forest Regressor | Estimated total order cost (shown separately from formula cost) | Use deterministic formula-based costing when history is insufficient |

*Note: Model 2 uses a synthetically generated dataset for hackathon demonstration because internal MSME order records are private. Real completed-order records stored in MySQL will progressively validate and replace synthetic data in production.*

---

## 4. Database Design (Core Entities)

Historical records are preserved rather than overwritten so predictions can always be audited against confirmed outcomes.

| Table / Entity | Key Fields | Purpose |
| :--- | :--- | :--- |
| `Users` | `user_id`, `name`, `email`, `password_hash`, `role` | Authorized platform accounts |
| `Suppliers` | `supplier_id`, `name`, `contact`, `location`, `notes` | Supplier master profiles |
| `Materials` | `material_id`, `name`, `grade`, `unit`, `category` | Standardized raw-material catalog |
| `SupplierQuotes` | `quote_id`, `supplier_id`, `material_id`, `quote_date`, `quantity`, `unit_price`, `transport`, `terms`, `validity` | Dated historical supplier quotations |
| `MarketPrices` | `record_id`, `material_id`, `source`, `observation_date`, `price`, `unit` | Public market price observations |
| `MarketForecasts` | `forecast_id`, `material_id`, `generated_at`, `horizon`, `predicted_price`, `model_version` | Forecast outputs and metadata |
| `SupplierPriceEstimates` | `estimate_id`, `quote_id`, `forecast_id`, `market_change_pct`, `estimated_unit_price` | Supplier-specific adjusted price estimates |
| `CustomerOrders` | `order_id`, `customer`, `product`, `quantity`, `status`, `dates` | Customer order and quotation tracking |
| `OrderCostItems` | `cost_item_id`, `order_id`, `category`, `estimated_amount`, `actual_amount`, `notes` | Estimated vs. actual expense breakdown |
| `CostPredictions` | `prediction_id`, `order_id`, `predicted_cost`, `model_version`, `generated_at` | ML production cost predictions |
| `Quotations` | `quotation_id`, `order_id`, `margin`, `selling_price`, `validity`, `pdf_path`, `status` | Generated customer quotation history |

---

## 5. Key Formulas & Deterministic Business Logic

All core financial calculations use transparent mathematical formulas—never black-box AI guesses.

1. **Market Price Change (%):**
   $$\text{Market Change (\%)} = \left(\frac{\text{Forecast Market Price} - \text{Latest Market Price}}{\text{Latest Market Price}}\right) \times 100$$

2. **Estimated Updated Supplier Price:**
   $$\text{Estimated Supplier Price} = \text{Last Supplier Quote} \times \left(1 + \frac{\text{Market Change}}{100}\right)$$

3. **Estimated Landed Cost:**
   $$\text{Landed Cost} = \text{Material Purchase Cost} + \text{Freight} + \text{Handling} + \text{Other Applicable Charges}$$

4. **Total Production Cost:**
   $$\text{Total Cost} = \text{Raw Material} + \text{Labour} + \text{Energy} + \text{Machine} + \text{Wastage} + \text{Packaging} + \text{Transport} + \text{Overheads}$$
   *(Inbound freight already included in landed cost is not counted again.)*

5. **Recommended Selling Price (for Target Profit Margin):**
   $$\text{Selling Price} = \frac{\text{Total Cost}}{1 - \text{Target Profit Margin}}$$
   *(Where Target Profit Margin is entered as a decimal, e.g., `0.20` for 20%. Margin = Profit ÷ Selling Price, distinct from markup.)*

6. **Post-Order Cost Variance:**
   $$\text{Cost Variance} = \text{Actual Cost} - \text{Estimated Cost}$$
   *(Positive variance indicates actual cost exceeded the estimate.)*