import { Router } from 'express';
import { db, schema } from '../db/index';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/warehouses
router.get('/', authenticateToken, async (req, res) => {
  try {
    const list = await db.query.warehouses.findMany();
    return res.json({ warehouses: list });
  } catch (err: any) {
    console.error('Warehouses fetch error:', err);
    return res.status(500).json({ error: 'Failed to fetch warehouses' });
  }
});

export default router;
