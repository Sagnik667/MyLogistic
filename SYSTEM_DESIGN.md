# MyLogistics (SCVP) — System Design & Technical Architecture Document

## 1. Executive Summary & Core Philosophy

Traditional logistics platforms focus primarily on **GPS tracking**—answering *"Where is my shipment right now?"* 

**MyLogistics (Supply Chain Visibility Platform - SCVP)** transforms shipment tracking into **Dependency-Aware Supply-Chain Impact Intelligence**, answering the far more vital question:

> **"If a shipment is delayed, what will that delay cause throughout the entire supply chain?"**

The platform features a **novelty-first, minimal Command Centre UI** focused strictly on the primary product flow:

$$\mathbf{DISRUPTION} \longrightarrow \mathbf{PREDICTION} \longrightarrow \mathbf{IMPACT} \longrightarrow \mathbf{SIMULATION} \longrightarrow \mathbf{DECISION}$$

The system models physical and operational interdependencies across:
$$\text{Manufacturer} \longrightarrow \text{Warehouse} \longrightarrow \text{Transporter} \longrightarrow \text{Customer}$$

When a disruption occurs, the platform dynamically calculates and propagates consequences across 5 core operational nodes:

$$\text{Shipment Delay} \longrightarrow \text{Inventory Risk} \longrightarrow \text{Production Risk} \longrightarrow \text{Affected Orders} \longrightarrow \text{SLA Exposure}$$

---

## 2. Decoupled Monorepo Directory Architecture

The repository is organized into distinct `backend/` and `frontend/` directories, each containing dedicated `.env` configurations, dependencies, TypeScript compiler settings, and `.gitignore` rules:

```
MyLogistics/
├── backend/
│   ├── .env                    # Database URL, JWT secret, PORT (5000)
│   ├── .gitignore              # Backend ignores (node_modules, dist, .env, logs)
│   ├── package.json            # Express, Socket.IO, Drizzle ORM, Vitest dependencies
│   ├── tsconfig.json           # NodeNext TypeScript compilation rules
│   ├── drizzle.config.ts       # Drizzle Kit database migration config
│   └── src/
│       ├── db/                 # schema.ts (17 tables), index.ts (Pool), seed.ts
│       ├── engines/            # etaEngine, riskEngine, impactEngine, simulationEngine
│       ├── middleware/         # auth.ts (JWT + strict RBAC middleware)
│       ├── routes/             # auth, shipments, inventory, orders, analytics, impact, simulation, alerts
│       ├── test/               # engine.test.ts (9 tests), database_flow.test.ts (2 tests)
│       └── index.ts            # Server entry point (Express + Socket.IO)
│
├── frontend/
│   ├── .env                    # VITE_API_URL ("http://localhost:5000")
│   ├── .gitignore              # Frontend ignores (node_modules, dist, .env)
│   ├── package.json            # React 18, Vite 5, Tailwind CSS, Leaflet, Recharts
│   ├── tsconfig.json           # Client TypeScript configuration
│   ├── vite.config.ts          # Proxy rules (/api & /socket.io -> localhost:5000)
│   ├── tailwind.config.js      # Enterprise palette & typography tokens
│   ├── postcss.config.js       # Autoprefixer & Tailwind PostCSS plugins
│   ├── index.html              # HTML entry point with Leaflet & Inter fonts
│   └── src/
│       ├── main.tsx            # React DOM root renderer
│       ├── index.css           # Global Tailwind directives & Leaflet overrides
│       ├── App.tsx             # Root application container & live telemetry bar
│       ├── components/         # Control room UI components (Leaflet Map, Impact Chain, What-If)
│       └── views/              # 13 dedicated functional sidebar view modules
│
├── .gitignore                  # Root gitignore rules
├── package.json                # Root orchestrator scripts
├── PROJECT_SPEC.md             # Persistent project specification
├── ARCHITECTURE.md            # System architecture document
├── RBAC.md                     # Role-Based Access Control matrix
├── DEMO_SCRIPT.md              # Hackathon demonstration guide
└── SYSTEM_DESIGN.md            # Detailed system design & workings document
```

---

## 3. High-Level System Architecture & Component Diagram

```mermaid
graph TD
    subgraph Frontend [Presentation Layer - React 18 + Vite]
        UI[Logistics Command Centre UI]
        Map[Leaflet OpenStreetMap Component]
        Chain[Impact Intelligence Chain Component]
        WhatIfModal[What-If Disruption Simulator Modal]
        Views[14 Data-Driven Sidebar Routes]
        ClientSocket[Socket.IO Client]
    end

    subgraph API [Application & Auth Layer - Express.js]
        Router[REST API Router]
        AuthMW[JWT + RBAC Authorization Middleware]
    end

    subgraph Intelligence [Core Intelligence Engines]
        ETAEng[Explainable ETA Engine]
        RiskEng[Operational Risk Engine]
        ImpactEng[Impact Propagation Engine HERO]
        SimEng[Telemetry & What-If Engine HERO]
    end

    subgraph Data [Persistence Layer]
        SocketServer[Socket.IO Gateway]
        Drizzle[Drizzle ORM]
        Postgres[(PostgreSQL 18 - SupplyDb)]
    end

    UI <-->|HTTP / REST| Router
    Views <-->|HTTP / REST| Router
    UI <-->|WebSockets| ClientSocket
    ClientSocket <--> SocketServer
    Router --> AuthMW
    AuthMW --> Intelligence
    SimEng --> SocketServer
    SimEng --> ETAEng
    ETAEng --> RiskEng
    RiskEng --> ImpactEng
    Intelligence --> Drizzle
    Drizzle --> Postgres
```

---

## 4. Environment Variables Configuration

### `backend/.env`
```env
DATABASE_URL="postgresql://new_user:hello123@localhost:5432/SupplyDb"
JWT_SECRET="mylogistics_hackathon_super_secret_jwt_key_2026"
PORT=5000
ADMIN_DEFAULT_PASSWORD="Admin@123"
```

### `frontend/.env`
```env
VITE_API_URL="http://localhost:5000"
VITE_APP_TITLE="MyLogistics — Supply Chain Visibility Platform"
```

---

## 5. Step-by-Step Guide: Running Website Locally from VS Code

Follow these instructions to run the entire application on your computer using **Visual Studio Code**.

### Step 1: Open Project Folder in VS Code
1. Launch **VS Code**.
2. Go to **File → Open Folder...** (or press `Ctrl+K Ctrl+O`).
3. Select the folder: `C:\Users\Sagnik\.gemini\antigravity\scratch\MyLogistics`

### Step 2: Open VS Code Integrated Terminal
- Press `Ctrl + \`` (or go to **Terminal → New Terminal**).

### Step 3: Install Dependencies for Backend and Frontend
In the VS Code terminal, run:
```bash
# Install backend dependencies
npm --prefix backend install

# Install frontend dependencies
npm --prefix frontend install
```

### Step 4: Verify PostgreSQL Database Connection & Seed Data
Ensure PostgreSQL is running locally on port 5432 with database `SupplyDb`.
Push the Drizzle schema and seed the initial hero scenario data:
```bash
# Push database schema tables
npm run db:push

# Seed initial database records (Users, Warehouses, Products, Hero shipment SHP-1042)
npm run db:seed
```

### Step 5: Start Development Servers
You can run both servers using separate terminals in VS Code:

#### Terminal 1 (Backend Express Server):
```bash
npm run dev:backend
```
*Output:* `🚀 MyLogistics SCVP Backend running on http://localhost:5000`

#### Terminal 2 (Frontend Vite Server):
Click the `+` icon in the VS Code terminal panel to open a second terminal tab, then run:
```bash
npm run dev:frontend
```
*Output:* `➜ Local: http://localhost:5173/`

### Step 6: Access the Website in Browser
1. Open your Web Browser and navigate to: **[http://localhost:5173](http://localhost:5173)**
2. In the Sign-In modal, click **"Admin (Sagnik Bhowmick)"** under the demo personas list.
3. Click **Sign In** (`admin@mylogistics.com` / `Admin@123`).
4. In the top black control bar, click **"Trigger Delay (+65m Hero)"** to observe real-time Socket.IO disruption propagation through the map, ETA factors, risk badges, alerts, and impact chain!

---

## 6. Real-Time Telemetry Data Flow Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Operator as Operator / Transporter
    participant API as Express Server (/api/simulation/control)
    participant Sim as SimulationEngine
    participant ETA as ETAEngine
    participant Impact as ImpactEngine
    participant DB as PostgreSQL Database
    participant Socket as Socket.IO Server
    participant React as React Frontend Dashboard

    Operator->>API: Trigger Delay (+65 min on SHP-1042)
    API->>Sim: handleControlAction(shipmentId, 'DELAY', 65)
    Sim->>ETA: calculateExplainableETA(scheduledEta, delay=65)
    ETA-->>Sim: { predictedEta, delayMinutes: 65, factors }
    Sim->>Impact: evaluateSupplyChainImpact(shipmentId, delay=65)
    Impact-->>Sim: { causalChain, summary, overallRisk: 'HIGH' }
    Sim->>DB: Update shipments, insert eta_predictions, insert alerts
    Sim->>Socket: emit('telemetry:update', shipmentData)
    Sim->>Socket: emit('impact:update', impactData)
    Sim->>Socket: emit('alert:new', alertRecord)
    Socket-->>React: Socket Listener Updates Live State
    React-->>Operator: UI Map, ETA, Impact Chain & Alerts update instantly
```

---

## 7. Core Intelligence Engines & Live vs Simulated State Isolation

### 7.1 Explainable ETA Engine (`backend/src/engines/etaEngine.ts`)
Decomposes total predicted delays into four explainable factors:

$$\text{Predicted ETA} = \text{Scheduled ETA} + \Delta_{\text{Total}}$$

Where:
- $\Delta_{\text{Route}}$ (48%): Traffic bottlenecks & highway congestion.
- $\Delta_{\text{Lane}}$ (28%): Historical lane delay on national corridors (e.g. NH-44).
- $\Delta_{\text{Speed}}$ (15%): Vehicle speed deviation from standard operating speed (65 km/h).
- $\Delta_{\text{Dwell}}$ (9%): Toll checkpost and facility dwell times.

### 7.2 Operational Risk Engine (`backend/src/engines/riskEngine.ts`)
Calculates an explainable operational risk score (0 to 100) and assigns a status (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`):
- Delay $\ge 60 \text{ min} \implies +45 \text{ pts}$.
- Projected Inventory $\le \text{Safety Stock} \implies +40 \text{ pts}$.
- SLA window exposure $\implies +15 \text{ pts}$.

Threshold Evaluation Ordering:
$$\text{Score} \ge 85 \implies \mathbf{CRITICAL}$$
$$\text{Score} \ge 70 \implies \mathbf{HIGH}$$
$$\text{Score} \ge 40 \implies \mathbf{MEDIUM}$$
$$\text{Score} < 40 \implies \mathbf{LOW}$$

### 7.3 Impact Propagation Engine (`backend/src/engines/impactEngine.ts`) — HERO FEATURE
Traverses the dependency graph to generate a 5-node causal chain:
1. **Shipment Node**: Tracking number, position, delay offset.
2. **Inventory Node**: Projected inventory level vs safety stock threshold.
3. **Production Node**: Assembly line status (Component starvation risk).
4. **Orders Node**: Count and list of affected customer order IDs.
5. **SLA Node**: Potential SLA breach count and financial penalty exposure.

### 7.4 What-If Disruption Simulator (`backend/src/engines/simulationEngine.ts`) — HERO FEATURE
Maintains strict isolation between **Live State** and **Simulated State**:
- **Speculative What-If Runs**: Running a simulation (+30m, +1h, +2h, custom slider) calls `/api/simulation/run` to calculate hypothetical projections in memory **without mutating PostgreSQL live records**.
- **Applying Simulation**: Clicking **"Apply Simulation to Live Telemetry"** sends selected parameters to `/api/simulation/control`, committing state updates to PostgreSQL, inserting an alert record, and broadcasting real-time Socket.IO events.

| Metric | Live State (Initial) | Projected State (+2 Hours Delay) |
|---|---|---|
| **Shipment Delay** | +0 min | +185 min |
| **Component A Inventory** | 1,200 units (Healthy) | 400 units (**Breached**) |
| **Production Line 3** | Normal Assembly | **High Risk / Line Halt Imminent** |
| **Affected Customer Orders** | 0 orders | **12 orders** |
| **SLA Risk Exposure** | Low (0%) | **CRITICAL (87% Exposure / 5 Breaches)** |

---

## 8. Role-Based Access Control (RBAC) Architecture & 14-Route Completeness

Permissions are enforced strictly in Express backend middleware (`backend/src/middleware/auth.ts`) and reflected in frontend navigation filtering:

| Route ID | Label | ADMIN | MANUFACTURER | WAREHOUSE | TRANSPORTER | CUSTOMER |
|---|---|---|---|---|---|---|
| `command-centre` | Command Centre | ✅ Full | ✅ Full | ❌ Restricted | ❌ Restricted | ❌ Restricted |
| `shipments` | Shipments | ✅ Full | ✅ View/Create | ✅ Assigned WH | ✅ Assigned Only | ❌ Read Only |
| `tracking` | Tracking | ✅ Full | ✅ View | ❌ Restricted | ✅ Assigned Only | ✅ Own Orders |
| `inventory` | Inventory | ✅ Full | ✅ View All | ✅ Assigned WH | ❌ Denied | ❌ Denied |
| `orders` | Orders | ✅ Full | ✅ View/Create | ✅ View WH | ❌ Denied | ✅ Own Orders |
| `warehouses` | Warehouses | ✅ Full | ✅ View | ❌ Denied | ❌ Denied | ❌ Denied |
| `transporters` | Transporters | ✅ Full | ✅ View | ❌ Denied | ❌ Denied | ❌ Denied |
| `customers` | Customers | ✅ Full | ✅ View | ❌ Denied | ❌ Denied | ❌ Denied |
| `alerts` | Alerts | ✅ Full | ✅ View | ✅ View | ✅ View | ✅ View |
| `impact` | Impact Intelligence | ✅ Full | ✅ Full | ❌ Denied | ❌ Denied | ❌ Denied |
| `simulation` | Simulation | ✅ Full | ✅ Full | ❌ Denied | ❌ Denied | ❌ Denied |
| `analytics` | Analytics | ✅ Full | ✅ Full | ❌ Denied | ❌ Denied | ❌ Denied |
| `reports` | Reports | ✅ Full | ✅ Full | ❌ Denied | ❌ Denied | ❌ Denied |
| `settings` | Settings | ✅ Full | ✅ View Profile | ✅ View Profile | ✅ View Profile | ✅ View Profile |

---

## 9. Verification & Automated Test Suite Results

Run automated unit and integration tests inside `backend/`:
```bash
npm --prefix backend run test
```

### Automated Test Execution Results:
```bash
 RUN  v2.1.9 C:/Users/Sagnik/.gemini/antigravity/scratch/MyLogistics/backend

 ✓ src/test/engine.test.ts (9 tests) 12ms
 ✓ src/test/database_flow.test.ts (2 tests) 705ms

 Test Files  2 passed (2)
      Tests  11 passed (11)
```

- **Unit & Integration Suite**: `11 passed (11)` across `engine.test.ts` and `database_flow.test.ts`.
- **TypeScript Compilation**: `0 compilation errors` across both `backend` (`tsc`) and `frontend` (`tsc && vite build`).
- **Database Engine**: `PostgreSQL 18 SupplyDb verified & seeded (17 tables)`.
- **Socket.IO Gateway**: `Tested and active on http://localhost:5000`.
- **Build Status**: `Frontend production build succeeded (dist/assets/index-HA4LItcx.js)`.
