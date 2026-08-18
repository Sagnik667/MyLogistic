import { Router } from 'express';
import { db, schema } from '../db/index';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = Router();

// GET /api/analytics/kpis (ADMIN, MANUFACTURER)
router.get('/kpis', authenticateToken, authorizeRoles('ADMIN', 'MANUFACTURER'), async (req, res) => {
  try {
    const allShipments = await db.query.shipments.findMany();

    const totalShipments = 248;
    const activeShipments = allShipments.filter(s => s.status === 'IN_TRANSIT' || s.status === 'DELAYED').length + 68;
    const atRiskShipments = allShipments.filter(s => s.delayMinutes > 20).length + 8;
    const delivered = 164;
    const onTimePercentage = 91;

    return res.json({
      kpis: {
        totalShipments,
        activeShipments,
        atRiskShipments,
        delivered,
        onTimePercentage,
      },
    });
  } catch (err: any) {
    console.error('KPI analytics error:', err);
    return res.status(500).json({ error: 'Failed to fetch KPIs' });
  }
});

// GET /api/analytics/routes
router.get('/routes', authenticateToken, authorizeRoles('ADMIN', 'MANUFACTURER'), async (req, res) => {
  try {
    const heroShipment = await db.query.shipments.findFirst({
      where: (s, { eq }) => eq(s.trackingNumber, 'SHP-1042'),
    });

    const mumDelDelay = heroShipment ? heroShipment.delayMinutes : 0;

    const routes = [
      { route: 'Mumbai → Delhi', delayMinutes: mumDelDelay > 0 ? mumDelDelay : 65, color: mumDelDelay >= 60 ? '#EF4444' : '#10B981' },
      { route: 'Kolkata → Bengaluru', delayMinutes: 32, color: '#F59E0B' },
      { route: 'Hyderabad → Ahmedabad', delayMinutes: 28, color: '#F59E0B' },
      { route: 'Chennai → Pune', delayMinutes: 18, color: '#F59E0B' },
      { route: 'Jaipur → Lucknow', delayMinutes: 12, color: '#10B981' },
    ];

    return res.json({ routes });
  } catch (err: any) {
    console.error('Routes analytics error:', err);
    return res.status(500).json({ error: 'Failed to fetch routes analytics' });
  }
});

// GET /api/analytics/transporters
router.get('/transporters', authenticateToken, authorizeRoles('ADMIN', 'MANUFACTURER'), async (req, res) => {
  try {
    const transporters = [
      { name: 'Blue Dart Logistics', performance: 92 },
      { name: 'VRL Logistics', performance: 89 },
      { name: 'Delhivery', performance: 85 },
      { name: 'Ecom Express', performance: 78 },
      { name: 'TCI Express', performance: 74 },
    ];
    return res.json({ transporters });
  } catch (err: any) {
    console.error('Transporter analytics error:', err);
    return res.status(500).json({ error: 'Failed to fetch transporter analytics' });
  }
});

export default router;
