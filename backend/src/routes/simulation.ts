import { Router } from 'express';
import { simulationEngine } from '../engines/simulationEngine';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { z } from 'zod';

const router = Router();

const controlSchema = z.object({
  shipmentId: z.number(),
  action: z.enum(['NORMAL', 'SLOW', 'DELAY', 'RESUME', 'DELIVER']),
  value: z.number().optional(), // Custom delay in minutes
});

const runWhatIfSchema = z.object({
  shipmentId: z.number(),
  addedDelayMinutes: z.number(),
});

// POST /api/simulator/control (Trigger SLOW, DELAY +65 min, RESUME, DELIVER)
router.post('/control', authenticateToken, authorizeRoles('ADMIN', 'MANUFACTURER'), async (req, res) => {
  try {
    const parse = controlSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid control payload', details: parse.error.format() });
    }

    const { shipmentId, action, value } = parse.data;
    const result = await simulationEngine.handleControlAction(shipmentId, action, value);

    return res.json(result);
  } catch (err: any) {
    console.error('Simulator control error:', err);
    return res.status(500).json({ error: err.message || 'Failed to process simulator control action' });
  }
});

// POST /api/simulation/run (What-If Disruption Engine comparison)
router.post('/run', authenticateToken, authorizeRoles('ADMIN', 'MANUFACTURER'), async (req, res) => {
  try {
    const parse = runWhatIfSchema.safeParse(req.body);
    if (!parse.success) {
      return res.status(400).json({ error: 'Invalid simulation run payload', details: parse.error.format() });
    }

    const { shipmentId, addedDelayMinutes } = parse.data;
    const simulationResult = await simulationEngine.runWhatIfSimulation(shipmentId, addedDelayMinutes);

    return res.json(simulationResult);
  } catch (err: any) {
    console.error('What-If simulation error:', err);
    return res.status(500).json({ error: err.message || 'Failed to execute what-if simulation' });
  }
});

export default router;
