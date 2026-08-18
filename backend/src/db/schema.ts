import { pgTable, serial, text, integer, doublePrecision, timestamp, boolean } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['ADMIN', 'MANUFACTURER', 'WAREHOUSE', 'TRANSPORTER', 'CUSTOMER'] }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const warehouses = pgTable('warehouses', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  code: text('code').notNull().unique(),
  city: text('city').notNull(),
  lat: doublePrecision('lat').notNull(),
  lng: doublePrecision('lng').notNull(),
  capacity: integer('capacity').notNull(),
  safetyStockThreshold: integer('safety_stock_threshold').notNull().default(200),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  sku: text('sku').notNull().unique(),
  category: text('category').notNull(),
  unitCost: doublePrecision('unit_cost').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const inventory = pgTable('inventory', {
  id: serial('id').primaryKey(),
  warehouseId: integer('warehouse_id').references(() => warehouses.id).notNull(),
  productId: integer('product_id').references(() => products.id).notNull(),
  quantity: integer('quantity').notNull(),
  reservedQty: integer('reserved_qty').notNull().default(0),
  safetyStockLevel: integer('safety_stock_level').notNull().default(300),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const customers = pgTable('customers', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  companyName: text('company_name').notNull(),
  email: text('email').notNull(),
  city: text('city').notNull(),
  userId: integer('user_id').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const transporters = pgTable('transporters', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  code: text('code').notNull().unique(),
  contactName: text('contact_name').notNull(),
  phone: text('phone').notNull(),
  rating: doublePrecision('rating').notNull().default(4.8),
  userId: integer('user_id').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const productionRequirements = pgTable('production_requirements', {
  id: serial('id').primaryKey(),
  lineName: text('line_name').notNull(), // e.g. "Line 3"
  warehouseId: integer('warehouse_id').references(() => warehouses.id).notNull(),
  productId: integer('product_id').references(() => products.id).notNull(),
  dailyRequiredQty: integer('daily_required_qty').notNull(),
  status: text('status', { enum: ['HEALTHY', 'AT_RISK', 'HALTED'] }).notNull().default('HEALTHY'),
});

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  orderNumber: text('order_number').notNull().unique(),
  customerId: integer('customer_id').references(() => customers.id).notNull(),
  warehouseId: integer('warehouse_id').references(() => warehouses.id).notNull(),
  status: text('status', { enum: ['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] }).notNull().default('PENDING'),
  slaDueDate: timestamp('sla_due_date').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').references(() => orders.id).notNull(),
  productId: integer('product_id').references(() => products.id).notNull(),
  quantity: integer('quantity').notNull(),
  unitPrice: doublePrecision('unit_price').notNull(),
});

export const shipments = pgTable('shipments', {
  id: serial('id').primaryKey(),
  trackingNumber: text('tracking_number').notNull().unique(), // e.g. SHP-1042
  orderId: integer('order_id').references(() => orders.id),
  transporterId: integer('transporter_id').references(() => transporters.id).notNull(),
  originWarehouseId: integer('origin_warehouse_id').references(() => warehouses.id).notNull(),
  destCity: text('dest_city').notNull(),
  destLat: doublePrecision('dest_lat').notNull(),
  destLng: doublePrecision('dest_lng').notNull(),
  originCity: text('origin_city').notNull(),
  originLat: doublePrecision('origin_lat').notNull(),
  originLng: doublePrecision('origin_lng').notNull(),
  status: text('status', { enum: ['CREATED', 'ALLOCATED', 'READY_FOR_PICKUP', 'PICKED_UP', 'IN_TRANSIT', 'DELAYED', 'OUT_FOR_DELIVERY', 'DELIVERED'] }).notNull().default('CREATED'),
  currentLat: doublePrecision('current_lat').notNull(),
  currentLng: doublePrecision('current_lng').notNull(),
  currentSpeed: doublePrecision('current_speed').notNull().default(60.0),
  scheduledEta: timestamp('scheduled_eta').notNull(),
  predictedEta: timestamp('predicted_eta').notNull(),
  delayMinutes: integer('delay_minutes').notNull().default(0),
  driverName: text('driver_name').notNull().default('Ravi Sharma'),
  driverPhone: text('driver_phone').notNull().default('+91 98765 43210'),
  vehicleNumber: text('vehicle_number').notNull().default('MH-04-AB-1042'),
  routeWaypointsJson: text('route_waypoints_json').notNull().default('[]'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const shipmentEvents = pgTable('shipment_events', {
  id: serial('id').primaryKey(),
  shipmentId: integer('shipment_id').references(() => shipments.id).notNull(),
  eventType: text('event_type').notNull(),
  description: text('description').notNull(),
  locationName: text('location_name').notNull(),
  timestamp: timestamp('timestamp').defaultNow().notNull(),
});

export const locationUpdates = pgTable('location_updates', {
  id: serial('id').primaryKey(),
  shipmentId: integer('shipment_id').references(() => shipments.id).notNull(),
  lat: doublePrecision('lat').notNull(),
  lng: doublePrecision('lng').notNull(),
  speed: doublePrecision('speed').notNull(),
  timestamp: timestamp('timestamp').defaultNow().notNull(),
});

export const etaPredictions = pgTable('eta_predictions', {
  id: serial('id').primaryKey(),
  shipmentId: integer('shipment_id').references(() => shipments.id).notNull(),
  predictedEta: timestamp('predicted_eta').notNull(),
  delayMinutes: integer('delay_minutes').notNull(),
  routeDelayFactor: integer('route_delay_factor').notNull().default(0),
  historicalDelayFactor: integer('historical_delay_factor').notNull().default(0),
  speedFactor: integer('speed_factor').notNull().default(0),
  dwellFactor: integer('dwell_factor').notNull().default(0),
  calculatedAt: timestamp('calculated_at').defaultNow().notNull(),
});

export const alerts = pgTable('alerts', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  message: text('message').notNull(),
  severity: text('severity', { enum: ['INFO', 'MEDIUM', 'HIGH', 'CRITICAL'] }).notNull(),
  type: text('type', { enum: ['ETA_CHANGE', 'INVENTORY_LOW', 'PRODUCTION_RISK', 'SLA_BREACH', 'DELIVERY_COMPLETE'] }).notNull(),
  shipmentId: integer('shipment_id').references(() => shipments.id),
  orderId: integer('order_id').references(() => orders.id),
  isRead: boolean('is_read').notNull().default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const supplyChainDependencies = pgTable('supply_chain_dependencies', {
  id: serial('id').primaryKey(),
  shipmentId: integer('shipment_id').references(() => shipments.id).notNull(),
  warehouseId: integer('warehouse_id').references(() => warehouses.id).notNull(),
  productId: integer('product_id').references(() => products.id).notNull(),
  productionLineName: text('production_line_name').notNull(),
  affectedOrderNumbersJson: text('affected_order_numbers_json').notNull().default('[]'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const impactAssessments = pgTable('impact_assessments', {
  id: serial('id').primaryKey(),
  shipmentId: integer('shipment_id').references(() => shipments.id).notNull(),
  inventoryImpactLevel: text('inventory_impact_level').notNull().default('LOW'),
  productionRiskLevel: text('production_risk_level').notNull().default('LOW'),
  affectedOrdersCount: integer('affected_orders_count').notNull().default(0),
  potentialSlaBreaches: integer('potential_sla_breaches').notNull().default(0),
  generatedAt: timestamp('generated_at').defaultNow().notNull(),
});

export const simulationRuns = pgTable('simulation_runs', {
  id: serial('id').primaryKey(),
  shipmentId: integer('shipment_id').references(() => shipments.id).notNull(),
  addedDelayMinutes: integer('added_delay_minutes').notNull(),
  projectedInventory: integer('projected_inventory').notNull(),
  projectedProductionStatus: text('projected_production_status').notNull(),
  projectedSlaBreaches: integer('projected_sla_breaches').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
