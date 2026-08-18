import { db, schema } from './index.js';
import dotenv from 'dotenv';
dotenv.config();

async function inspectDatabase() {
  console.log('🔍 Inspecting PostgreSQL SupplyDb Contents...');

  const usersCount = (await db.select().from(schema.users)).length;
  const warehousesCount = (await db.select().from(schema.warehouses)).length;
  const productsCount = (await db.select().from(schema.products)).length;
  const inventoryCount = (await db.select().from(schema.inventory)).length;
  const customersCount = (await db.select().from(schema.customers)).length;
  const transportersCount = (await db.select().from(schema.transporters)).length;
  const prodReqCount = (await db.select().from(schema.productionRequirements)).length;
  const ordersCount = (await db.select().from(schema.orders)).length;
  const orderItemsCount = (await db.select().from(schema.orderItems)).length;
  const shipmentsCount = (await db.select().from(schema.shipments)).length;
  const eventsCount = (await db.select().from(schema.shipmentEvents)).length;
  const locationUpdatesCount = (await db.select().from(schema.locationUpdates)).length;
  const etaPredictionsCount = (await db.select().from(schema.etaPredictions)).length;
  const alertsCount = (await db.select().from(schema.alerts)).length;
  const dependenciesCount = (await db.select().from(schema.supplyChainDependencies)).length;
  const impactAssessmentsCount = (await db.select().from(schema.impactAssessments)).length;
  const simulationRunsCount = (await db.select().from(schema.simulationRuns)).length;

  console.log('=== DATABASE ROW COUNTS ===');
  console.log(`users: ${usersCount}`);
  console.log(`warehouses: ${warehousesCount}`);
  console.log(`products: ${productsCount}`);
  console.log(`inventory: ${inventoryCount}`);
  console.log(`customers: ${customersCount}`);
  console.log(`transporters: ${transportersCount}`);
  console.log(`productionRequirements: ${prodReqCount}`);
  console.log(`orders: ${ordersCount}`);
  console.log(`orderItems: ${orderItemsCount}`);
  console.log(`shipments: ${shipmentsCount}`);
  console.log(`shipmentEvents: ${eventsCount}`);
  console.log(`locationUpdates: ${locationUpdatesCount}`);
  console.log(`etaPredictions: ${etaPredictionsCount}`);
  console.log(`alerts: ${alertsCount}`);
  console.log(`supplyChainDependencies: ${dependenciesCount}`);
  console.log(`impactAssessments: ${impactAssessmentsCount}`);
  console.log(`simulationRuns: ${simulationRunsCount}`);

  // Fetch sample records
  const sampleUsers = await db.select().from(schema.users);
  console.log('\n=== USERS & ROLES ===');
  sampleUsers.forEach(u => console.log(`- ID: ${u.id} | Name: ${u.name} | Email: ${u.email} | Role: ${u.role}`));

  process.exit(0);
}

inspectDatabase().catch(err => {
  console.error('Inspection failed:', err);
  process.exit(1);
});
