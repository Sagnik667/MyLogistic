# MyLogistics - Role-Based Access Control (RBAC) Specification

| Resource / Action | ADMIN | MANUFACTURER | WAREHOUSE | TRANSPORTER | CUSTOMER |
|---|---|---|---|---|---|
| Manage Users & Roles | ✅ Create, Update, Deactivate | ❌ Denied | ❌ Denied | ❌ Denied | ❌ Denied |
| System Configuration | ✅ Full Access | ❌ Denied | ❌ Denied | ❌ Denied | ❌ Denied |
| Create / Manage Orders | ✅ Full Access | ✅ Create / Edit | ❌ Denied | ❌ Denied | ✅ Own Orders Only |
| Inventory Operations | ✅ Full Access | ✅ View All | ✅ Assigned Wh Only | ❌ Denied | ❌ Denied |
| Assign Transporter | ✅ Full Access | ✅ Create & Assign | ❌ Denied | ❌ Denied | ❌ Denied |
| Shipment Execution | ✅ Full Access | ✅ View All | ✅ Dispatch / Receive | ✅ Assigned Shipments Only | ❌ View Only |
| Update Telemetry / Location | ✅ Full Access | ❌ Denied | ❌ Denied | ✅ Assigned Shipments Only | ❌ Denied |
| Downstream Impact Engine | ✅ Full Access | ✅ Full Access | ❌ Denied | ❌ Denied | ❌ Denied |
| What-If Simulator | ✅ Full Access | ✅ Full Access | ❌ Denied | ❌ Denied | ❌ Denied |
| Operational Alerts | ✅ View All | ✅ Operations Alerts | ✅ Warehouse Alerts | ✅ Assigned Alerts | ✅ Order Status Alerts |
