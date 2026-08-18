import { Router } from 'express';
import { evaluateSupplyChainImpact } from '../engines/impactEngine';
import { authenticateToken, authorizeRoles } from '../middleware/auth';

const router = Router();

// GET /api/impact/:shipmentId (ADMIN, MANUFACTURER ONLY)
router.get('/:shipmentId', authenticateToken, authorizeRoles('ADMIN', 'MANUFACTURER'), async (req, res) => {
  try {
    const shipmentId = parseInt(req.params.shipmentId, 10);
    const addedDelay = req.query.simulatedDelay ? parseInt(req.query.simulatedDelay as string, 10) : undefined;

    const impactResult = await evaluateSupplyChainImpact(shipmentId, addedDelay);
    return res.json(impactResult);
  } catch (err: any) {
    console.error('Impact evaluation error:', err);
    return res.status(500).json({ error: err.message || 'Failed to evaluate supply chain impact' });
  }
});

export default router;
