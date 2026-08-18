import { db, schema } from './index.js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

export async function seedDatabase() {
  console.log('🌱 Starting MyLogistics Database Seeding...');

  // 1. Clear existing data in reverse order of FKs
  await db.delete(schema.simulationRuns);
  await db.delete(schema.impactAssessments);
  await db.delete(schema.supplyChainDependencies);
  await db.delete(schema.alerts);
  await db.delete(schema.etaPredictions);
  await db.delete(schema.locationUpdates);
  await db.delete(schema.shipmentEvents);
  await db.delete(schema.shipments);
  await db.delete(schema.orderItems);
  await db.delete(schema.orders);
  await db.delete(schema.productionRequirements);
  await db.delete(schema.inventory);
  await db.delete(schema.products);
  await db.delete(schema.transporters);
  await db.delete(schema.customers);
  await db.delete(schema.warehouses);
  await db.delete(schema.users);

  console.log('🧹 Cleaned existing tables.');

  // 2. Hash passwords
  const adminPassword = process.env.ADMIN_DEFAULT_PASSWORD || 'Admin@123';
  const hashedAdmin = await bcrypt.hash(adminPassword, 10);
  const hashedMfg = await bcrypt.hash('Mfg@123', 10);
  const hashedWh = await bcrypt.hash('Wh@123', 10);
  const hashedTrans = await bcrypt.hash('Transporter@123', 10);
  const hashedCust = await bcrypt.hash('Customer@123', 10);

  // 3. Seed Users
  const insertedUsers = await db.insert(schema.users).values([
    {
      name: 'Sagnik Bhowmick',
      email: 'admin@mylogistics.com',
      passwordHash: hashedAdmin,
      role: 'ADMIN',
    },
    {
      name: 'Priya Sharma (Mfg)',
      email: 'mfg@mylogistics.com',
      passwordHash: hashedMfg,
      role: 'MANUFACTURER',
    },
    {
      name: 'Rajesh Kumar (WH Manager)',
      email: 'warehouse@mylogistics.com',
      passwordHash: hashedWh,
      role: 'WAREHOUSE',
    },
    {
      name: 'Ravi Sharma (Transporter)',
      email: 'transporter@mylogistics.com',
      passwordHash: hashedTrans,
      role: 'TRANSPORTER',
    },
    {
      name: 'Anil Verma (Customer)',
      email: 'customer@mylogistics.com',
      passwordHash: hashedCust,
      role: 'CUSTOMER',
    },
  ]).returning();

  console.log('👤 Users seeded. Admin: Sagnik Bhowmick (admin@mylogistics.com)');

  // 4. Seed Warehouses
  const insertedWarehouses = await db.insert(schema.warehouses).values([
    {
      name: 'Mumbai Central Logistics Hub',
      code: 'WH-MUM',
      city: 'Mumbai',
      lat: 19.0760,
      lng: 72.8777,
      capacity: 50000,
      safetyStockThreshold: 500,
    },
    {
      name: 'Delhi Northern Fulfillment Centre',
      code: 'WH-DEL',
      city: 'Delhi',
      lat: 28.7041,
      lng: 77.1025,
      capacity: 65000,
      safetyStockThreshold: 600,
    },
    {
      name: 'Bengaluru Tech Park Warehouse',
      code: 'WH-BLR',
      city: 'Bengaluru',
      lat: 12.9716,
      lng: 77.5946,
      capacity: 40000,
      safetyStockThreshold: 400,
    },
  ]).returning();

  const mumWh = insertedWarehouses[0];
  const delWh = insertedWarehouses[1];
  const blrWh = insertedWarehouses[2];

  // 5. Seed Products
  const insertedProducts = await db.insert(schema.products).values([
    { name: 'Component A (Microcontroller)', sku: 'COMP-A100', category: 'Electronics', unitCost: 45.0 },
    { name: 'Component B (Display Panel)', sku: 'COMP-B200', category: 'Electronics', unitCost: 85.0 },
    { name: 'Microprocessor Chip v4', sku: 'CHIP-V400', category: 'Semiconductors', unitCost: 120.0 },
    { name: 'Li-Ion Battery Module 48V', sku: 'BATT-48V', category: 'Energy', unitCost: 250.0 },
    { name: 'High-Torque Electric Motor', sku: 'MTR-HT01', category: 'Motors', unitCost: 310.0 },
    { name: 'Copper Wiring Harness 5m', sku: 'HARN-C5M', category: 'Wiring', unitCost: 18.0 },
    { name: 'Aluminum Alloy Chassis', sku: 'CHAS-AL1', category: 'Hardware', unitCost: 190.0 },
    { name: 'LiDAR Sensor Array', sku: 'SENS-LDR', category: 'Sensors', unitCost: 520.0 },
    { name: 'Power Inverter 3KW', sku: 'INV-3KW', category: 'Power', unitCost: 140.0 },
    { name: 'Cooling Radiator Assembly', sku: 'COOL-RAD', category: 'Thermal', unitCost: 65.0 },
  ]).returning();

  const compA = insertedProducts[0];

  // 6. Seed Inventory
  await db.insert(schema.inventory).values([
    { warehouseId: delWh.id, productId: compA.id, quantity: 1200, reservedQty: 300, safetyStockLevel: 500 },
    { warehouseId: mumWh.id, productId: compA.id, quantity: 2500, reservedQty: 800, safetyStockLevel: 600 },
    { warehouseId: blrWh.id, productId: compA.id, quantity: 900, reservedQty: 200, safetyStockLevel: 400 },
    ...insertedProducts.slice(1).map((p, idx) => ({
      warehouseId: insertedWarehouses[idx % 3].id,
      productId: p.id,
      quantity: 1500 + idx * 100,
      reservedQty: 200,
      safetyStockLevel: 400,
    })),
  ]);

  // 7. Seed Production Requirements
  await db.insert(schema.productionRequirements).values([
    {
      lineName: 'Production Line 3',
      warehouseId: delWh.id,
      productId: compA.id,
      dailyRequiredQty: 300,
      status: 'HEALTHY',
    },
    {
      lineName: 'Assembly Line 1',
      warehouseId: mumWh.id,
      productId: compA.id,
      dailyRequiredQty: 400,
      status: 'HEALTHY',
    },
  ]);

  // 8. Seed Transporters
  const insertedTransporters = await db.insert(schema.transporters).values([
    { name: 'Blue Dart Logistics', code: 'BDL-IN', contactName: 'Ravi Sharma', phone: '+91 98765 43210', rating: 4.9, userId: insertedUsers[3].id },
    { name: 'VRL Logistics Ltd', code: 'VRL-IN', contactName: 'Suresh Patil', phone: '+91 98111 22233', rating: 4.6 },
    { name: 'Delhivery Supply Chain', code: 'DEL-IN', contactName: 'Amit Singh', phone: '+91 98222 33344', rating: 4.7 },
    { name: 'Ecom Express', code: 'ECOM-IN', contactName: 'Vikram Mehta', phone: '+91 98333 44455', rating: 4.4 },
    { name: 'TCI Express', code: 'TCI-IN', contactName: 'Dinesh Joshi', phone: '+91 98444 55566', rating: 4.5 },
  ]).returning();

  const blueDart = insertedTransporters[0];

  // 9. Seed Customers
  const insertedCustomers = await db.insert(schema.customers).values([
    { name: 'Anil Verma', companyName: 'Tata Motors Component Div', email: 'anil@tatamotors.com', city: 'Delhi', userId: insertedUsers[4].id },
    { name: 'Rajiv Bajaj', companyName: 'Bajaj Auto Electronics', email: 'rajiv@bajaj.com', city: 'Pune' },
    { name: 'Sunil Kant', companyName: 'Hero MotoCorp Assembly', email: 'sunil@heromoto.com', city: 'Gurugram' },
    { name: 'Karan Adani', companyName: 'Adani Logistics Services', email: 'karan@adani.com', city: 'Ahmedabad' },
    { name: 'Meera Reddy', companyName: 'TVS Supply Chain', email: 'meera@tvs.com', city: 'Chennai' },
  ]).returning();

  // 10. Seed Orders (50 Orders)
  const orderValues = [];
  const now = new Date();
  for (let i = 1; i <= 50; i++) {
    const slaDue = new Date(now.getTime() + (i <= 7 ? 24 : 72 + i * 2) * 3600 * 1000);
    orderValues.push({
      orderNumber: `ORD-2026-${1000 + i}`,
      customerId: insertedCustomers[(i - 1) % insertedCustomers.length].id,
      warehouseId: delWh.id,
      status: i <= 7 ? ('PROCESSING' as const) : ('SHIPPED' as const),
      slaDueDate: slaDue,
    });
  }
  const insertedOrders = await db.insert(schema.orders).values(orderValues).returning();

  // Seed Order Items for first 7 orders (linked to Component A)
  for (let i = 0; i < 7; i++) {
    await db.insert(schema.orderItems).values({
      orderId: insertedOrders[i].id,
      productId: compA.id,
      quantity: 150,
      unitPrice: 45.0,
    });
  }

  // 11. Seed Hero Shipment SHP-1042 (Normal / On Time initially per requirement #2)
  const scheduledEta = new Date(now.getTime() + 14 * 3600 * 1000); // 14 hours from now
  const shp1042Waypoints = [
    { name: 'Mumbai Hub', lat: 19.0760, lng: 72.8777 },
    { name: 'Nashik Toll', lat: 19.9975, lng: 73.7898 },
    { name: 'Dhule Checkpost', lat: 20.9042, lng: 74.7749 },
    { name: 'Indore Bypass', lat: 22.7196, lng: 75.8577 },
    { name: 'Near Bhopal, MP', lat: 23.2599, lng: 77.4126 },
    { name: 'Jhansi Highway', lat: 25.4484, lng: 78.5685 },
    { name: 'Agra Expressway', lat: 27.1767, lng: 78.0081 },
    { name: 'Delhi Northern WH', lat: 28.7041, lng: 77.1025 },
  ];

  const heroShipment = (await db.insert(schema.shipments).values({
    trackingNumber: 'SHP-1042',
    orderId: insertedOrders[0].id,
    transporterId: blueDart.id,
    originWarehouseId: mumWh.id,
    destCity: 'Delhi',
    destLat: 28.7041,
    destLng: 77.1025,
    originCity: 'Mumbai',
    originLat: 19.0760,
    originLng: 72.8777,
    status: 'IN_TRANSIT',
    currentLat: 23.2599, // Near Bhopal
    currentLng: 77.4126,
    currentSpeed: 65.0,
    scheduledEta: scheduledEta,
    predictedEta: scheduledEta, // NO INITIAL DELAY (0 min)
    delayMinutes: 0, // REQUIREMENT #2: Starts On Time!
    driverName: 'Ravi Sharma',
    driverPhone: '+91 98765 43210',
    vehicleNumber: 'MH-04-AB-1042',
    routeWaypointsJson: JSON.stringify(shp1042Waypoints),
  }).returning())[0];

  // Seed Shipment Events for SHP-1042
  await db.insert(schema.shipmentEvents).values([
    { shipmentId: heroShipment.id, eventType: 'CREATED', description: 'Shipment created and assigned to Blue Dart Logistics', locationName: 'Mumbai Central Logistics Hub' },
    { shipmentId: heroShipment.id, eventType: 'PICKED_UP', description: 'Cargo loaded onto vehicle MH-04-AB-1042', locationName: 'Mumbai Central Logistics Hub' },
    { shipmentId: heroShipment.id, eventType: 'IN_TRANSIT', description: 'Passed Indore Checkpost on schedule', locationName: 'Indore Bypass' },
  ]);

  // Seed ETA prediction record for SHP-1042
  await db.insert(schema.etaPredictions).values({
    shipmentId: heroShipment.id,
    predictedEta: scheduledEta,
    delayMinutes: 0,
    routeDelayFactor: 0,
    historicalDelayFactor: 0,
    speedFactor: 0,
    dwellFactor: 0,
  });

  // Seed Supply Chain Dependency record for SHP-1042
  const affectedOrderNumbers = insertedOrders.slice(0, 7).map(o => o.orderNumber);
  await db.insert(schema.supplyChainDependencies).values({
    shipmentId: heroShipment.id,
    warehouseId: delWh.id,
    productId: compA.id,
    productionLineName: 'Production Line 3',
    affectedOrderNumbersJson: JSON.stringify(affectedOrderNumbers),
  });

  // Seed Impact Assessment for SHP-1042 (Initial Healthy state)
  await db.insert(schema.impactAssessments).values({
    shipmentId: heroShipment.id,
    inventoryImpactLevel: 'LOW',
    productionRiskLevel: 'LOW',
    affectedOrdersCount: 0,
    potentialSlaBreaches: 0,
  });

  // 12. Seed 29 Additional Realistic Shipments (e.g., SHP-1077, SHP-1093, SHP-1031)
  const additionalShipments = [
    { trackingNumber: 'SHP-1077', origin: 'Kolkata', dest: 'Bengaluru', status: 'IN_TRANSIT' as const, delay: 32, currentSpeed: 52, driver: 'Suresh Kumar', vehicle: 'WB-02-CD-1077', lat: 17.6868, lng: 83.2185 },
    { trackingNumber: 'SHP-1093', origin: 'Hyderabad', dest: 'Ahmedabad', status: 'IN_TRANSIT' as const, delay: 28, currentSpeed: 55, driver: 'Vikram Singh', vehicle: 'TS-09-EF-1093', lat: 18.5204, lng: 73.8567 },
    { trackingNumber: 'SHP-1031', origin: 'Chennai', dest: 'Pune', status: 'DELIVERED' as const, delay: 0, currentSpeed: 0, driver: 'Karthik Raja', vehicle: 'TN-01-GH-1031', lat: 18.5204, lng: 73.8567 },
    { trackingNumber: 'SHP-1015', origin: 'Jaipur', dest: 'Lucknow', status: 'IN_TRANSIT' as const, delay: 12, currentSpeed: 62, driver: 'Manish Verma', vehicle: 'RJ-14-IJ-1015', lat: 26.8467, lng: 80.9462 },
  ];

  for (let i = 0; i < additionalShipments.length; i++) {
    const s = additionalShipments[i];
    const sEta = new Date(now.getTime() + (8 + i * 4) * 3600 * 1000);
    const predEta = new Date(sEta.getTime() + s.delay * 60 * 1000);
    
    await db.insert(schema.shipments).values({
      trackingNumber: s.trackingNumber,
      transporterId: insertedTransporters[i % insertedTransporters.length].id,
      originWarehouseId: mumWh.id,
      destCity: s.dest,
      destLat: 20.0 + i,
      destLng: 75.0 + i,
      originCity: s.origin,
      originLat: 19.0,
      originLng: 72.8,
      status: s.status,
      currentLat: s.lat,
      currentLng: s.lng,
      currentSpeed: s.currentSpeed,
      scheduledEta: sEta,
      predictedEta: predEta,
      delayMinutes: s.delay,
      driverName: s.driver,
      driverPhone: '+91 98111 00000',
      vehicleNumber: s.vehicle,
      routeWaypointsJson: '[]',
    });
  }

  // Seed remaining 25 background shipments
  for (let i = 5; i <= 29; i++) {
    const isDelivered = i > 20;
    const isAtRisk = i % 5 === 0;
    const status = isDelivered ? ('DELIVERED' as const) : (isAtRisk ? ('DELAYED' as const) : ('IN_TRANSIT' as const));
    const delay = isAtRisk ? 25 + i : (isDelivered ? 0 : Math.floor(Math.random() * 15));
    const sEta = new Date(now.getTime() + (10 + i * 2) * 3600 * 1000);
    const predEta = new Date(sEta.getTime() + delay * 60 * 1000);

    await db.insert(schema.shipments).values({
      trackingNumber: `SHP-20${10 + i}`,
      transporterId: insertedTransporters[i % insertedTransporters.length].id,
      originWarehouseId: insertedWarehouses[i % 3].id,
      destCity: i % 2 === 0 ? 'Delhi' : 'Bengaluru',
      destLat: 28.0 + (i * 0.1),
      destLng: 77.0 + (i * 0.1),
      originCity: 'Mumbai',
      originLat: 19.0760,
      originLng: 72.8777,
      status: status,
      currentLat: 20.0 + (i * 0.2),
      currentLng: 75.0 + (i * 0.2),
      currentSpeed: isDelivered ? 0 : 58.0,
      scheduledEta: sEta,
      predictedEta: predEta,
      delayMinutes: delay,
      driverName: `Driver ${i}`,
      driverPhone: `+91 98000 000${i < 10 ? '0' + i : i}`,
      vehicleNumber: `DL-01-XX-${1000 + i}`,
      routeWaypointsJson: '[]',
    });
  }

  // 13. Seed Initial Alerts
  await db.insert(schema.alerts).values([
    {
      title: 'ETA changed for SHP-1077',
      message: 'New ETA: May 25, 14:30 (+32 min delay predicted)',
      severity: 'MEDIUM',
      type: 'ETA_CHANGE',
      createdAt: new Date(now.getTime() - 15 * 60 * 1000),
    },
    {
      title: 'Shipment Delivered: SHP-1031',
      message: 'Delivered successfully at Pune Hub',
      severity: 'INFO',
      type: 'DELIVERY_COMPLETE',
      createdAt: new Date(now.getTime() - 60 * 60 * 1000),
    },
  ]);

  console.log('✅ MyLogistics Database Seeding Completed Successfully!');
}

if (process.argv[1]?.endsWith('seed.ts')) {
  seedDatabase().catch((err) => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  });
}
