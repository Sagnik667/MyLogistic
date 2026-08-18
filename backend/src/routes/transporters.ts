import { Router } from 'express';
import { db, schema } from '../db/index';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// GET /api/transporters
router.get('/', authenticateToken, async (req, res) => {
  try {
    const list = await db.query.transporters.findMany();
    return res.json({ transporters: list });
  } catch (err: any) {
    console.error('Transporters fetch error:', err);
    return res.status(500).json({ error: 'Failed to fetch transporters' });
  }
});

export default router;
