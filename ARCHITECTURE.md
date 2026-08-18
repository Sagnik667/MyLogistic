# MyLogistics - System Architecture

```mermaid
graph TD
    Client[React + Vite + Tailwind + Leaflet UI]
    Socket[Socket.IO Real-time Events]
    Express[Express.js REST API Server]
    Auth[JWT + bcrypt Authentication & RBAC]
    SimEngine[Deterministic Telemetry Simulator]
    ETAEngine[Explainable ETA Engine]
    RiskEngine[Risk Assessment Engine]
    ImpactEngine[Supply Chain Impact Propagation Engine]
    WhatIfEngine[What-If Disruption Simulator]
    Drizzle[Drizzle ORM]
    Postgres[(PostgreSQL - SupplyDb)]

    Client <-->|HTTP / REST| Express
    Client <-->|WebSockets| Socket
    Express --> Auth
    Express --> SimEngine
    SimEngine -->|Updates| Socket
    SimEngine --> ETAEngine
    ETAEngine --> RiskEngine
    RiskEngine --> ImpactEngine
    Express --> WhatIfEngine
    Express --> Drizzle
    Drizzle --> Postgres
```

## Architectural Layers
1. **Presentation Layer**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Leaflet Maps, Recharts.
2. **Real-Time Telemetry Layer**: Socket.IO server pushing live coordinate updates, ETA recalculations, and risk status changes to connected clients every 2-3 seconds during simulation.
3. **Intelligence Services (Modular Engine Core)**:
   - `SimulatorEngine`: Manages route interpolation between coordinates (e.g. Mumbai -> Delhi via Bhopal, Nagpur, etc.) with speed adjustments.
   - `ETAEngine`: Calculates projected arrival time based on `remaining_distance / current_speed + route_factor + historical_lane_factor + dwell_time`.
   - `RiskEngine`: Computes risk score (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`) based on ETA deviation, safety stock thresholds, and SLA due dates.
   - `ImpactEngine`: Traverses dependency graph `Shipment → Warehouse → Inventory → Production Line → Customer Orders → SLA`.
   - `WhatIfEngine`: Simulates speculative delay offsets (+30m, +1h, +2h, custom) on inventory levels, production risk, and SLA breach probability.
4. **Data Access Layer**: Drizzle ORM queries with type-safe schema definitions for PostgreSQL 18.
