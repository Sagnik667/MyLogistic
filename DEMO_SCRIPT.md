# MyLogistics - Demo & Evaluation Script

## Hero Scenario: SHP-1042 Disruption & Downstream Impact

### Test Credentials
| Role | Email | Password |
|---|---|---|
| ADMIN | admin@mylogistics.com | Admin@123 |
| MANUFACTURER | mfg@mylogistics.com | Mfg@123 |
| WAREHOUSE | warehouse@mylogistics.com | Wh@123 |
| TRANSPORTER | transporter@mylogistics.com | Transporter@123 |
| CUSTOMER | customer@mylogistics.com | Customer@123 |

### Demo Sequence
1. **Login as Admin (`Sagnik Bhowmick`)**:
   - Navigate to `/login`, enter `admin@mylogistics.com` / `Admin@123`.
   - Observe **Logistics Command Centre** dashboard with active map, 5 KPI cards (Total 248, Active 73, At Risk 11, Delivered 164, On-Time 91%), and live alerts.
2. **Inspect SHP-1042**:
   - Locate shipment `SHP-1042` on the Leaflet Map (Mumbai → Delhi route near Bhopal).
   - Click vehicle marker to open details modal/card showing Driver Ravi Sharma, Blue Dart Logistics, ETA May 24, 18:45.
3. **Trigger Simulation Delay**:
   - Open Simulator controls or click "Simulate Delay / Slow" button for `SHP-1042`.
   - Add +65 minutes delay.
4. **Observe Real-Time Propagation**:
   - **ETA Engine**: Delay updates to +65 min, contributing factors breakdown displayed.
   - **Risk Engine**: Status turns `HIGH RISK`.
   - **Impact Engine**:
     - *Warehouse*: Delhi Warehouse inventory for Component A drops below safety stock (1,200 -> 400).
     - *Production*: Production Line 3 status changes to `HIGH RISK`.
     - *Orders*: 7 customer orders flagged as affected.
     - *SLA*: 3 potential SLA breaches flagged.
5. **Run What-If Simulation**:
   - Click "Simulate Impact" / "What-If Simulation".
   - Select "+2 Hours" hypothetical delay.
   - Compare Current vs Projected State: Projected SLA risk increases to 87%, 12 orders affected.
6. **Recovery & Resolution**:
   - Click "Resume / Clear Delay".
   - Observe live telemetry recovering, ETA restoring, and risk status returning to Healthy.
