# MyLogistics — Supply Chain Visibility Platform (SCVP)

> **"If a shipment is delayed, what will that delay cause throughout the entire supply chain?"**

MyLogistics is an enterprise-grade Supply Chain Visibility & Impact Intelligence Platform. It models physical and operational interdependencies across:

$$\text{Manufacturer} \longrightarrow \text{Warehouse} \longrightarrow \text{Transporter} \longrightarrow \text{Customer}$$

When a disruption occurs, the system dynamically calculates and propagates consequences across 6 operational nodes:

$$\text{Shipment Delay} \longrightarrow \text{ETA Change} \longrightarrow \text{Inventory Risk} \longrightarrow \text{Production Risk} \longrightarrow \text{Affected Orders} \longrightarrow \text{SLA Exposure}$$

---

## 🏗️ Repository Architecture

This repository is structured as a decoupled monorepo:

```
MyLogistics/
├── backend/                    # Express.js, Socket.IO, Drizzle ORM, Vitest
│   ├── src/
│   │   ├── db/                 # PostgreSQL schema (17 tables), seed data
│   │   ├── engines/            # ETA, Risk, Impact, and Simulation Engines
│   │   ├── middleware/         # Auth & RBAC rules (Admin, Mfg, Warehouse, Transporter, Customer)
│   │   └── routes/             # REST endpoints (/auth, /shipments, /inventory, /orders, etc.)
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                   # React 18, Vite 5, Tailwind CSS, Leaflet Maps, Recharts
│   ├── src/
│   │   ├── components/         # Control room UI components (LiveMap, ImpactChain, WhatIfModal, etc.)
│   │   └── views/              # 14 complete sidebar route views
│   ├── package.json
│   └── vite.config.ts
│
├── README.md                   # Repository guide
├── SYSTEM_DESIGN.md            # Complete architecture & design documentation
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
```bash
npm --prefix backend install
npm --prefix frontend install
```

### Step 2: Seed Database
```bash
npm run db:seed
```

### Step 3: Run Development Servers
Open two terminal windows:

**Terminal 1 (Backend - Port 5000):**
```bash
npm run dev:backend
```

**Terminal 2 (Frontend - Port 5173):**
```bash
npm run dev:frontend
```

Open your browser to: **[http://localhost:5173](http://localhost:5173)**

---

## 🔑 Demo Credentials

- **Admin (Full Control)**: `admin@mylogistics.com` / `Admin@123`
- **Manufacturer**: `mfg@mylogistics.com` / `Mfg@123`
- **Warehouse Manager**: `warehouse@mylogistics.com` / `Wh@123`
- **Transporter**: `transporter@mylogistics.com` / `Transporter@123`

---

## 🧪 Testing

Run backend Vitest unit & integration tests:
```bash
npm run test
```
