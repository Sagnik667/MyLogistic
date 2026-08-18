import { Router } from 'express';
import { db, schema } from '../db/index';
import { eq, desc } from 'drizzle-orm';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/alerts
router.get('/', authenticateToken, async (req, res) => {
  try {
    const alertList = await db.query.alerts.findMany({
      orderBy: [desc(schema.alerts.createdAt)],
      limit: 20,
    });
    return res.json({ alerts: alertList });
  } catch (err: any) {
    console.error('Alerts fetch error:', err);
    return res.status(500).json({ error: 'Failed to fetch alerts' });
  }
});

// PATCH /api/alerts/:id/read
router.patch('/:id/read', authenticateToken, async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await db.update(schema.alerts)
      .set({ isRead: true })
      .where(eq(schema.alerts.id, id));
    return res.json({ message: 'Alert marked as read' });
  } catch (err: any) {
    console.error('Mark alert read error:', err);
    return res.status(500).json({ error: 'Failed to update alert' });
  }
});

export default router;
