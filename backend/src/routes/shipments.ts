import { Router } from 'express';
import { db, schema } from '../db/index';
import { eq, desc } from 'drizzle-orm';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { calculateExplainableETA } from '../engines/etaEngine';
import { evaluateSupplyChainImpact } from '../engines/impactEngine';

const router = Router();

// GET /api/shipments (Filtered by Role permissions)
router.get('/', authenticateToken, async (req, res) => {
  try {
    const user = req.user!;
    let shipmentList = await db.query.shipments.findMany({
      orderBy: [desc(schema.shipments.id)],
    });

    // Enforce Role Scope filtering
    if (user.role === 'CUSTOMER') {
      // Find customer ID associated with user
      const customer = await db.query.customers.findFirst({
        where: eq(schema.customers.userId, user.id),
      });
      if (customer) {
        const customerOrders = await db.query.orders.findMany({
          where: eq(schema.orders.customerId, customer.id),
        });
        const orderIds = customerOrders.map(o => o.id);
        shipmentList = shipmentList.filter(s => s.orderId && orderIds.includes(s.orderId));
      } else {
        shipmentList = [];
      }
    } else if (user.role === 'TRANSPORTER') {
      const transporter = await db.query.transporters.findFirst({
        where: eq(schema.transporters.userId, user.id),
      });
      if (transporter) {
        shipmentList = shipmentList.filter(s => s.transporterId === transporter.id);
      }
    }

    return res.json({ shipments: shipmentList });
  } catch (err: any) {
    console.error('Fetch shipments error:', err);
    return res.status(500).json({ error: 'Failed to fetch shipments' });
  }
});

// GET /api/shipments/:id
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const shipmentId = parseInt(req.params.id, 10);
    const shipment = await db.query.shipments.findFirst({
      where: eq(schema.shipments.id, shipmentId),
    });

    if (!shipment) {
      return res.status(404).json({ error: 'Shipment not found' });
    }

    const etaBreakdown = calculateExplainableETA(shipment.scheduledEta, shipment.delayMinutes, shipment.currentSpeed);
    const impactData = await evaluateSupplyChainImpact(shipment.id);

    const events = await db.query.shipmentEvents.findMany({
      where: eq(schema.shipmentEvents.shipmentId, shipment.id),
      orderBy: [desc(schema.shipmentEvents.timestamp)],
    });

    return res.json({
      shipment,
      etaBreakdown,
      impactData,
      events,
    });
  } catch (err: any) {
    console.error('Fetch shipment detail error:', err);
    return res.status(500).json({ error: 'Failed to fetch shipment detail' });
  }
});

// PATCH /api/shipments/:id/status (Transporter / Admin status update)
router.patch('/:id/status', authenticateToken, authorizeRoles('ADMIN', 'TRANSPORTER', 'MANUFACTURER'), async (req, res) => {
  try {
    const shipmentId = parseInt(req.params.id, 10);
    const { status, delayMinutes, description, locationName } = req.body;

    const shipment = await db.query.shipments.findFirst({
      where: eq(schema.shipments.id, shipmentId),
    });

    if (!shipment) {
      return res.status(404).json({ error: 'Shipment not found' });
    }

    const updatedDelay = delayMinutes !== undefined ? delayMinutes : shipment.delayMinutes;
    const etaData = calculateExplainableETA(shipment.scheduledEta, updatedDelay, shipment.currentSpeed);

    await db.update(schema.shipments)
      .set({
        status: status || shipment.status,
        delayMinutes: updatedDelay,
        predictedEta: etaData.predictedEta,
      })
      .where(eq(schema.shipments.id, shipmentId));

    if (description) {
      await db.insert(schema.shipmentEvents).values({
        shipmentId: shipment.id,
        eventType: status || 'STATUS_UPDATE',
        description: description,
        locationName: locationName || shipment.currentCity || 'En Route',
      });
    }

    return res.json({ message: 'Shipment status updated successfully' });
  } catch (err: any) {
    console.error('Update shipment status error:', err);
    return res.status(500).json({ error: 'Failed to update shipment status' });
  }
});

export default router;
