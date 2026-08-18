# Supply Chain Visibility Platform (SCVP) - MyLogistics Project Specification

## 1. Executive Overview & Problem Statement
Manufacturers suffer from inventory blind spots and shipment delays caused by disconnected logistics systems. MyLogistics (SCVP) provides an end-to-end platform connecting:
`Manufacturer → Warehouse → Transporter → Customer`

The platform provides:
- Real-time shipment visibility & tracking with Leaflet / OpenStreetMap
- Inventory visibility across warehouses
- Explainable predictive ETA engine
- Delay/risk detection algorithms
- Downstream impact analysis engine (Dependency-Aware Supply-Chain Impact Intelligence)
- What-If disruption simulation
- Role-Based Access Control (Admin, Manufacturer, Warehouse, Transporter, Customer)

**Core Differentiator:**
Dependency-Aware Supply-Chain Impact Intelligence:
`Shipment Delay → ETA Change → Inventory Risk → Production Risk → Affected Orders → Customer/SLA Risk → What-If Simulation`

---

## 2. Mandatory Tech Stack
- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Lucide React, Recharts, Leaflet, OpenStreetMap (`react-leaflet`, `leaflet`).
- **Backend**: Node.js, TypeScript, Express.js, Socket.IO, Zod, JWT (`jsonwebtoken`), bcryptjs.
- **Database**: PostgreSQL (`SupplyDb`), Drizzle ORM (`drizzle-orm`), Drizzle Kit (`drizzle-kit`), `pg`.
- **Testing**: Vitest.
- **Architecture**: Modular Monolith.

---

## 3. Database Schema Design (Drizzle ORM)
Database URL: `postgresql://new_user:hello123@localhost:5432/SupplyDb`

### Core Entities:
1. `users`: `id`, `name`, `email`, `password_hash`, `role` (`ADMIN`, `MANUFACTURER`, `WAREHOUSE`, `TRANSPORTER`, `CUSTOMER`), `created_at`
2. `warehouses`: `id`, `name`, `code`, `city`, `lat`, `lng`, `capacity`, `safety_stock_threshold`, `created_at`
3. `products`: `id`, `name`, `sku`, `category`, `unit_cost`, `created_at`
4. `inventory`: `id`, `warehouse_id`, `product_id`, `quantity`, `reserved_qty`, `safety_stock_level`, `updated_at`
5. `customers`: `id`, `name`, `company_name`, `email`, `city`, `created_at`
6. `transporters`: `id`, `name`, `code`, `contact_name`, `phone`, `rating`, `created_at`
7. `production_requirements`: `id`, `line_name`, `warehouse_id`, `product_id`, `daily_required_qty`, `status` (`HEALTHY`, `AT_RISK`, `HALTED`)
8. `orders`: `id`, `order_number`, `customer_id`, `warehouse_id`, `status` (`PENDING`, `PROCESSING`, `SHIPPED`, `DELIVERED`, `CANCELLED`), `sla_due_date`, `created_at`
9. `order_items`: `id`, `order_id`, `product_id`, `quantity`, `unit_price`
10. `shipments`: `id`, `tracking_number` (e.g. `SHP-1042`), `order_id`, `transporter_id`, `origin_warehouse_id`, `dest_city`, `dest_lat`, `dest_lng`, `status` (`CREATED`, `ALLOCATED`, `READY_FOR_PICKUP`, `PICKED_UP`, `IN_TRANSIT`, `DELAYED`, `OUT_FOR_DELIVERY`, `DELIVERED`), `current_lat`, `current_lng`, `current_speed`, `origin_city`, `scheduled_eta`, `predicted_eta`, `delay_minutes`, `driver_name`, `driver_phone`, `vehicle_number`, `created_at`
11. `shipment_events`: `id`, `shipment_id`, `event_type`, `description`, `location_name`, `timestamp`
12. `location_updates`: `id`, `shipment_id`, `lat`, `lng`, `speed`, `timestamp`
13. `eta_predictions`: `id`, `shipment_id`, `predicted_eta`, `delay_minutes`, `route_delay_factor`, `historical_delay_factor`, `speed_factor`, `dwell_factor`, `calculated_at`
14. `alerts`: `id`, `title`, `message`, `severity` (`INFO`, `MEDIUM`, `HIGH`, `CRITICAL`), `type` (`ETA_CHANGE`, `INVENTORY_LOW`, `PRODUCTION_RISK`, `SLA_BREACH`), `shipment_id`, `order_id`, `is_read`, `created_at`
15. `supply_chain_dependencies`: `id`, `shipment_id`, `warehouse_id`, `product_id`, `production_line_id`, `affected_order_ids`, `created_at`
16. `impact_assessments`: `id`, `shipment_id`, `inventory_impact_level`, `production_risk_level`, `affected_orders_count`, `potential_sla_breaches`, `generated_at`
17. `simulation_runs`: `id`, `shipment_id`, `added_delay_minutes`, `projected_inventory`, `projected_production_status`, `projected_sla_breaches`, `created_at`

---

## 4. API Endpoints Contract

### Auth
- `POST /api/auth/login` -> `{ token, user }`
- `POST /api/auth/register` -> `{ token, user }` (Admin only)
- `GET /api/auth/me` -> `{ user }`

### Command Centre & Analytics
- `GET /api/analytics/kpis` -> Total, Active, At Risk, Delivered, On-Time %
- `GET /api/analytics/routes` -> Top routes by delay
- `GET /api/analytics/transporters` -> Transporter performance stats

### Shipments & Simulation Telemetry
- `GET /api/shipments` -> List with filters
- `GET /api/shipments/:id` -> Single shipment details with route, events, ETA breakdown
- `POST /api/shipments` -> Create shipment
- `PATCH /api/shipments/:id/status` -> Update status
- `POST /api/simulator/control` -> `{ shipmentId, action: 'NORMAL' | 'SLOW' | 'DELAY' | 'RESUME' | 'DELIVER' | 'CUSTOM_DELAY', value?: number }`

### Impact & What-If Engine
- `GET /api/impact/:shipmentId` -> Dependency chain & impact assessment (Hero Feature)
- `POST /api/simulation/run` -> `{ shipmentId, additionalDelayMinutes }` -> Current vs Projected consequences

### Inventory & Orders & Warehouses
- `GET /api/inventory` -> Inventory across warehouses with safety stock breach indicators
- `GET /api/orders` -> Customer orders & SLA status
- `GET /api/warehouses` -> Warehouse list with locations & safety thresholds
- `GET /api/alerts` -> Operational alerts stream

---

## 5. UI / Design Requirements
- Follow enterprise control room dashboard look & feel.
- Default theme: **LIGHT MODE** (with sleek subtle borders `#E2E8F0`, navy text `#0F172A`, vibrant status colors: Green `#10B981`, Amber `#F59E0B`, Red `#EF4444`, Primary `#2563EB`).
- Sidebar profile: **Sagnik Bhowmick (Admin)** (as shown in reference image).
- hero Dashboard layout matches reference image:
  - Header with title "Logistics Command Centre", real-time status indicator, live date filter.
  - KPI Cards: Total Shipments (248), Active (73), At Risk (11), Delivered (164), On-Time (91%).
  - Live Shipment Map (Leaflet) covering India with routes (Mumbai → Delhi, etc.), color-coded markers, live vehicle popup for SHP-1042.
  - Critical Risks sidebar card showing SHP-1042 (+65 min delay predicted).
  - Impact Intelligence chain: Shipment Delayed -> Inventory Risk -> Production Risk -> Orders Affected -> SLA Risk.
  - Interactive What-If Simulator modal / panel.
  - Recent Alerts & ETA Insights chart.
  - Donut chart, Top Routes bar chart, Transporter performance chart.

---

## 6. Primary Hero Demo Scenario (SHP-1042)
1. Mumbai → Delhi
2. Transporter: Blue Dart Logistics, Driver: Ravi Sharma
3. Initial state: IN TRANSIT, On Time.
4. Action: Trigger SLOW / DELAY (+65 min).
5. Dynamic telemetry updates via Socket.IO.
6. ETA recalculates: +65 min delay factor breakdown (Route delay +31m, Lane delay +18m, Speed +13m, Dwell +10m).
7. Impact Engine triggers:
   - Component A approaches/breaches safety stock at Delhi Warehouse.
   - Production Line 3 flagged High Risk.
   - 7 Customer Orders affected.
   - 3 SLA Breaches predicted.
8. Operator runs What-If Simulation (+2 hours delay):
   - Inventory drops to 400.
   - SLA risk jumps to 87%.
9. Operator triggers RESUME / DELIVER -> System recedes risk and recovers state.
