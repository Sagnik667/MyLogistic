# MyLogistics — a supply chain visibility platform

> **"If a shipment is delayed, what will that delay cause throughout the entire supply chain?"**

---

## 1. Core Problem & Novelty Architecture

### The Problem
Traditional enterprise supply chain platforms focus almost exclusively on **GPS tracking**—answering simple questions like *"Where is my truck right now?"*. While enterprise platforms claim visibility and scenario analysis, they fail at **obtaining complete, reliable cross-enterprise dependency data** and **maintaining that dependency graph as operations change**.

When a truck carrying critical parts is delayed by 65 minutes on a highway, standard systems display a red dot on a map. They fail to tell the operator that this specific delay will cause a factory assembly line in Delhi to run out of microcontrollers in 2 hours, halting production and breaching customer delivery SLAs with severe financial penalties.

### The Novelty Solution
MyLogistics isolates and solves this exact problem. It builds a **live operational dependency graph** that connects **Shipments, Warehouses, Inventory, Production Lines, Customer Orders, and SLAs**. When any disruption occurs, the platform automatically propagates the disruption down the graph to calculate exact downstream operational and financial consequences.

```
                         LIVE DATA
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
          Shipment      Inventory     Production
          Telemetry        Data          Data
              │             │             │
              └─────────────┼─────────────┘
                            ▼
                   DEPENDENCY GRAPH
                            │
                            ▼
                  DISRUPTION DETECTED
                            │
                            ▼
                 ETA PREDICTED + RISK
                     CLASSIFIED
                            │
                            ▼
                     IMPACT ENGINE
                            │
              ┌─────────────┼─────────────┐
              ▼             ▼             ▼
          Inventory      Production      Orders
             Risk           Risk          Risk
              └─────────────┼─────────────┘
                            ▼
                        SLA RISK
                            │
                            ▼
                   FINANCIAL EXPOSURE
                            │
                            ▼
                   WHAT-IF SIMULATION
                            │
                            ▼
                     DECISION CENTRE
```

---

### 🔗 What is the Hero Impact Intelligence Chain? (Step-by-Step Breakdown)

*(Note on Terminology: The term "Hero" is a **creative choice** used throughout this documentation to emphasize the primary, end-to-end impact dependency flow that distinguishes this platform from generic tracking tools. It represents the "hero scenario" or the most critical path.)*

The **Hero Impact Intelligence Chain** is the centerpiece of MyLogistics. It visually and logically connects **5 consecutive operational stages** so that a delay in transport immediately reveals its ultimate financial damage to the business:

$$\mathbf{Stage\ 1:\ Shipment} \longrightarrow \mathbf{Stage\ 2:\ Inventory} \longrightarrow \mathbf{Stage\ 3:\ Production} \longrightarrow \mathbf{Stage\ 4:\ Orders} \longrightarrow \mathbf{Stage\ 5:\ SLA\ Exposure}$$

#### 📍 Stage 1: Shipment Node (The Initial Transport Disruption)
* **What it is**: The physical vehicle moving cargo across the highway.
* **Hero Example**: Shipment **`SHP-1042`** traveling from Mumbai to Delhi carrying microcontrollers.
* **What happens**: Traffic or weather causes a **+65 minute delay**. The telemetry system updates the truck's speed (35 km/h) and recalculates the new predicted arrival time (ETA).

#### 🏬 Stage 2: Inventory Node (The Warehouse Stock Buffer)
* **What it is**: The physical warehouse where parts are unloaded to maintain a stock buffer.
* **Hero Example**: **Component A (Microcontroller)** stored at **Delhi Northern Fulfillment Centre**.
* **What happens**: Because `SHP-1042` is late, the factory keeps using existing warehouse stock. Inventory drops from **1,200 units to 400 units**, falling below the **500-unit Safety Stock Level**. This turns the Inventory node **RED (HIGH RISK)**.

#### 🏭 Stage 3: Production Node (The Factory Assembly Line)
* **What it is**: The factory manufacturing line that consumes these components to build finished products.
* **Hero Example**: **Production Line 3** at the Delhi Assembly Plant (consuming 300 microcontrollers per day).
* **What happens**: With inventory below safety stock, Production Line 3 faces imminent **component starvation**. If stock hits zero, the assembly line will halt completely, stopping all factory manufacturing.

#### 📦 Stage 4: Orders Node (The Customer Orders Affected)
* **What it is**: The specific customer purchase orders waiting for finished goods from Production Line 3.
* **Hero Example**: **7 Customer Orders** (`ORD-2026-1001` through `ORD-2026-1007`) placed by major enterprise clients like Tata Motors and Hero MotoCorp.
* **What happens**: Because factory production is slowed or halted, these 7 customer orders cannot be packaged or shipped on time, creating a delivery backlog.

#### ⚠️ Stage 5: SLA Node (The Financial Penalty Exposure)
* **What it is**: Legally binding Service Level Agreements (SLAs) with customers that charge financial penalties for late deliveries.
* **Hero Example**: **3 Imminent SLA Breaches** with a **$12,500 cash penalty per breach**.
* **What happens**: The system calculates a total financial risk exposure of **$37,500 ($12,500 × 3)** and flags the overall operational risk status as **CRITICAL**.

---

## 2. Key Terms & Concepts Explained (Simplified)

| Term | Full Name | Simple Operational Meaning | Example in MyLogistics |
| :--- | :--- | :--- | :--- |
| **SHP** | **Shipment** | A physical transport movement carrying goods from an origin to a destination. | **SHP-1042** (Carrying Microcontrollers from Mumbai to Delhi). |
| **ETA** | **Estimated Time of Arrival** | The predicted arrival date & time calculated by our **Explainable ETA Engine**, decomposed into 4 delay factors (Route delay, historical lane delay, speed deviation, facility dwell). | Predicted arrival at Delhi Warehouse at 18:45 IST (+65 min delay). |
| **Component** | **Raw Material / Part** | The specific physical part stored in inventory needed to assemble finished products. | **Component A (Microcontroller)** stored at Delhi Fulfillment Centre. |
| **Line** | **Production Assembly Line** | The manufacturing line inside a factory that consumes components to assemble end products. | **Production Line 3** at Delhi Assembly Plant (Requires 300 units/day). |
| **SLA** | **Service Level Agreement** | Legally binding contract delivery deadlines committed to enterprise customers. Breaching an SLA triggers financial penalties. | Delivery deadline for Order `ORD-2026-1001` to Tata Motors ($12,500 penalty/breach). |

---

## 3. Interactive Features Explained

### 3.1 "View Impact"
- **What it does**: Navigates the operator directly to the **5-Stage Hero Impact Intelligence Chain**.
- **Use Case**: When a delay alert occurs, clicking **"View Impact"** opens the 5-node causal dependency graph:
  $$\text{Shipment (SHP-1042)} \longrightarrow \text{Inventory (Component A)} \longrightarrow \text{Production (Line 3)} \longrightarrow \text{Orders (7 Impacted)} \longrightarrow \text{SLA Exposure (3 Breaches)}$$
- **Why it matters**: Gives managers instant root-cause-to-customer visibility in 1 click instead of navigating multiple disconnected spreadsheets.

### 3.2 "Simulate Impact" (What-If Simulator)
- **What it does**: Opens the **What-If Disruption Simulator Lab** modal.
- **Use Case**: Allows operators to test speculative delay scenarios (+30m, +1h, +2h, or custom slider) side-by-side against the current live state.
- **State Isolation**: Running a simulation is **purely hypothetical**—it calculates projected inventory drawdowns and SLA exposure in memory **without altering PostgreSQL live database records**.

### 3.3 "Apply Simulation to Live Telemetry"
- **What it does**: Takes the operator's selected hypothetical delay offset and **commits it into the live running application state**.
- **Complete Execution Flow**:
  1. Sends REST payload to `/api/simulation/control`.
  2. Updates PostgreSQL `shipments` table with new delay, speed, and status.
  3. Inserts a new record into `eta_predictions` table.
  4. Creates a new high-severity record in `alerts` table.
  5. Evaluates dependency impact via `impactEngine`.
  6. Broadcasts real-time `telemetry:update`, `alert:new`, and `impact:update` Socket.IO events to all connected UI browser clients without requiring a page refresh.

---

## 4. Under the Hood: The Deterministic Engine

The defining feature of this system is that it relies on a **Deterministic Engine** rather than a "Black-Box" AI model. Enterprise operators need deterministic logic: *"If X happens, exactly Y will result, and here is exactly why."* The engine accomplishes this in two major stages:

### 1. Explainable ETA Calculation (`etaEngine.ts`)
When a disruption happens, the engine deterministically decomposes the delay into specific operational factors using a hard-coded mathematical model.
- **Route Congestion (48%)**: Delay caused by live traffic bottlenecks.
- **Historical Lane Delay (28%)**: Delay typical for this specific highway.
- **Vehicle Speed Variance (15%)**: Delay caused by current vehicle speed variance.
- **Facility Dwell / Tolls (9%)**: Delay caused by waiting at checkpoints.

**Why this matters**: When the system tells an operator a truck is 65 minutes late, it also deterministically justifies it (e.g., 31 mins traffic, 18 mins lane delay, 10 mins speed variance, 6 mins checkpoint).

### 2. Causal Impact Propagation Engine (`impactEngine.ts`)
Once the exact delay is calculated, the system propagates that delay downstream across the **Supply Chain Dependency Graph** using strict physical thresholds:
1. **Shipment (The Trigger)**: Truck `SHP-1042` is delayed.
2. **Inventory Drawdown**: *Base Inventory (1,200 units)* minus *Drawdown volume based on delay time*. If delay > 65 mins, it subtracts 800 units, leaving exactly 400 units. Since the **Safety Stock** threshold is 500 units, 400 units deterministically triggers an `INVENTORY_BREACH` state.
3. **Production Risk**: Because Inventory is breached, the engine automatically flips **Production Line 3** from `HEALTHY` to `HIGH_RISK` (Component Starvation Imminent).
4. **Customer Orders**: Because the line is halting, the engine maps the delay magnitude to the exact number of downstream orders waiting for those products (e.g., scaling up to 12 orders depending on the delay).
5. **SLA Financial Penalties**: The engine checks the SLA contracts linked to the affected orders, applies a hardcoded penalty multiplier (e.g., **$12,500 penalty per breached order**), and calculates the final financial damage (e.g., 5 SLA breaches = $62,500 total exposure).

**Summary:** If you input a **+240 minute delay**, the math will always strictly output: **400 inventory units → Line Halt → 12 orders affected → $62,500 SLA exposure.** This provides 100% explainability and auditability.

---

## 5. Novelty Justification & Future Scope

### How the Novelty is Fully Justified
1. **Solves Cross-Enterprise Blindness**: Traditional TMS (Transportation Management Systems) only track trucks; ERPs only track factory inventory. MyLogistics bridges the gap by linking shipment delay directly to factory assembly starvation and customer SLA financial penalties.
2. **Deterministic & Explainable Intelligence**: ETA predictions are not black-box numbers; they break down exact delay percentages (Route 48%, Lane 28%, Speed 15%, Dwell 9%).
3. **Live Real-Time Synchronization**: Changes propagate instantaneously from the telemetry simulator to PostgreSQL and across WebSockets.

### What is Left for Future Scope (Next Steps & Production Roadmap)

1. **Automated Graph Ingestion & AI Dependency Auto-Discovery**
   - **NLP Contract & BOM Parsing**: Automatic extraction of supplier dependencies, lead times, and SLA penalty clauses from un-structured PDF contracts, purchase orders, and Bills of Materials (BOM) using LLMs/NLP.
   - **Dynamic Graph Restructuring**: Real-time adjustment of operational graph edges based on changing supplier relationships, route availability, and seasonal production schedules.

2. **Autonomous Mitigation & Self-Healing Workflows**
   - **Prescriptive Action Engine**: Beyond calculating impact, the system automatically generates optimal mitigation options (e.g., *"Reroute 200 units from Warehouse B via Air Freight at +$1,200 cost to prevent a $37,500 SLA penalty"*).
   - **Automated Re-Sourcing & Spot Procurement**: Smart contract execution to automatically issue emergency purchase orders to secondary suppliers when safety stock depletion is imminent.

3. **Hardware & IoT Telemetry Integration**
   - **OBD-II / CAN-Bus Telematics**: Direct vehicle telematics integration tracking real-time engine health, driver fatigue, cold-chain temperature control, and exact GPS coordinates.
   - **RFID & BLE Bay Trackers**: Warehouse dock automation using RFID gate scanners for zero-latency gate-in/gate-out dwell time logging.

4. **Federated Privacy & Multi-Tenant Security**
   - **Zero-Knowledge Dependency Sharing**: Cryptographic Zero-Knowledge Proofs (ZKPs) allowing Tier-1 and Tier-2 suppliers to share risk exposure levels with OEMs without disclosing confidential inventory levels, unit costs, or commercial secrets.

5. **Climate & Environmental Impact Intelligence**
   - **Carbon Footprint Tracking**: Real-time calculation of CO2 emissions per ton-kilometer across multimodal transit legs.
   - **Green Rerouting Simulations**: Factoring carbon tax penalties and sustainability SLAs into the What-If simulation optimization engine.

---

## 6. Database Schema & Initial Seed Data

### Code File Locations
All database structures, table relations, initial seed data, and schema inspection scripts are stored in the backend codebase:

| Purpose | Code File Path | Description |
| :--- | :--- | :--- |
| **Schema Definition** | [`backend/src/db/schema.ts`](file:///C:/Users/Sagnik/.gemini/antigravity/scratch/MyLogistics/backend/src/db/schema.ts) | Defines all 17 Drizzle ORM PostgreSQL database tables and foreign key relations. |
| **Seed Data Script** | [`backend/src/db/seed.ts`](file:///C:/Users/Sagnik/.gemini/antigravity/scratch/MyLogistics/backend/src/db/seed.ts) | Populates initial database records (Users, Warehouses, Products, Hero Shipment SHP-1042). |
| **Database Inspector** | [`backend/src/db/inspectDb.ts`](file:///C:/Users/Sagnik/.gemini/antigravity/scratch/MyLogistics/backend/src/db/inspectDb.ts) | CLI utility script to audit table row counts and verify PostgreSQL database health. |

### The 17 Database Tables & Initial Seed Data Visible in Frontend

1. **`users` & `roles`**: Pre-loaded with 5 RBAC demo personas:
   - `admin@mylogistics.com` (`ADMIN`) — Sagnik Bhowmick
   - `mfg@mylogistics.com` (`MANUFACTURER`) — Rajesh Sharma
   - `warehouse@mylogistics.com` (`WAREHOUSE`) — Amit Verma
   - `transporter@mylogistics.com` (`TRANSPORTER`) — Vikram Singh
   - `customer@mylogistics.com` (`CUSTOMER`) — Priya Patel
2. **`warehouses`**:
   - `Delhi Northern Fulfillment Centre` (Lat 28.6139, Lng 77.2090)
   - `Mumbai Central Logistics Hub` (Lat 19.0760, Lng 72.8777)
   - `Bengaluru Tech Park Hub` (Lat 12.9716, Lng 77.5946)
3. **`products` & `inventory`**:
   - `Component A (Microcontroller)` — Stock: 1,200 units, Safety Stock: 500 units.
   - `Component B (Sensor Suite)` — Stock: 2,400 units, Safety Stock: 800 units.
4. **`transporters` & `shipments`**:
   - **Hero Shipment `SHP-1042`**: Origin: Mumbai → Destination: Delhi. Carrier: Blue Dart. Driver: Rajesh Kumar. Carrying Component A Microcontrollers for Production Line 3.
   - `SHP-1043` (Delhi → Bengaluru), `SHP-1044` (Chennai → Hyderabad), `SHP-1045` (Kolkata → Mumbai).
5. **`orders` & `order_items`**:
   - 7 Active customer orders (`ORD-2026-1001` through `ORD-2026-1007`) linked to enterprise customers (Tata Motors, Mahindra & Mahindra, Hero MotoCorp).
6. **`supply_chain_dependencies` & `impact_assessments`**:
   - Explicitly links `SHP-1042` to Component A Inventory at Delhi Warehouse, Production Line 3 at Delhi Assembly Plant, and Customer Orders `ORD-2026-1001` to `ORD-2026-1007`.
7. **`eta_predictions`, `location_updates`, `alerts`, `simulation_runs`**:
   - Stores real-time telemetry updates, alert notifications, factor breakdowns, and speculative simulation run audit logs.

---

## 🏗️ Repository Architecture

This repository is structured as a decoupled monorepo:

```
MyLogistics/
├── backend/                    # Express.js, Socket.IO, Drizzle ORM, Vitest
│   ├── src/
│   │   ├── db/                 # PostgreSQL schema (17 tables), seed data, inspectDb.ts
│   │   ├── engines/            # ETA, Risk, Impact, and Simulation Engines
│   │   ├── middleware/         # Auth & RBAC rules (Admin, Mfg, Warehouse, Transporter, Customer)
│   │   ├── routes/             # REST endpoints (/auth, /shipments, /inventory, /orders, etc.)
│   │   └── test/               # Vitest test suite (engine.test.ts, database_flow.test.ts)
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # React 18, Vite 5, Tailwind CSS, Leaflet Maps, Recharts
│   ├── src/
│   │   ├── components/         # Control room UI components (LiveMap, ImpactChain, WhatIfModal, etc.)
│   │   └── views/              # 13 dedicated functional sidebar route views
│   ├── package.json
│   └── vite.config.ts
│
├── README.md                   # Complete system & novelty guide
├── SYSTEM_DESIGN.md            # Detailed system design & architecture documentation
├── PROJECT_SPEC.md             # Project requirements specification
├── ARCHITECTURE.md            # System architecture details
├── RBAC.md                     # Security & permission matrix
├── DEMO_SCRIPT.md              # Demonstration walkthrough
└── package.json                # Root orchestrator scripts
```

---

## 🚀 Quick Start: Running Locally

### Prerequisites
- **Node.js**: v18+
- **PostgreSQL**: v14+ running on `localhost:5432` with database `SupplyDb`

### Step 1: Install Dependencies
In the root directory (`MyLogistics/`):
```bash
npm --prefix backend install
npm --prefix frontend install
```

### Step 2: Push Database Schema & Seed Data
```bash
npm --prefix backend run db:push
npm --prefix backend run db:seed
```

### Step 3: Run Development Servers
Open two terminal windows in VS Code:

**Terminal 1 (Backend - Port 5000):**
```bash
npm run dev:backend
```

**Terminal 2 (Frontend - Port 5173):**
```bash
npm run dev:frontend
```

Open your Web Browser to: **[http://localhost:5173](http://localhost:5173)**

---

## 🔑 Demo Credentials

- **Admin (Full Control)**: `admin@mylogistics.com` / `Admin@123`
- **Manufacturer**: `mfg@mylogistics.com` / `Mfg@123`
- **Warehouse Manager**: `warehouse@mylogistics.com` / `Wh@123`
- **Transporter**: `transporter@mylogistics.com` / `Transporter@123`
- **Customer**: `customer@mylogistics.com` / `Customer@123`

---

## 🧪 Testing

Run backend Vitest unit & integration test suite (11/11 tests passing):
```bash
npm --prefix backend run test
```
