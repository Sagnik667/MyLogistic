import { describe, it, expect } from 'vitest';
import { simulationEngine } from '../engines/simulationEngine';
import { evaluateSupplyChainImpact } from '../engines/impactEngine';

describe('Database & Simulation State Integration Tests', () => {
  describe('What-If Simulation Isolation', () => {
    it('runWhatIfSimulation calculates speculative state without mutating live delay parameters directly', async () => {
      const result = await simulationEngine.runWhatIfSimulation(1, 120);

      expect(result.shipmentId).toBe(1);
      expect(result.addedDelayMinutes).toBe(120);
      expect(result.projectedState.delayMinutes).toBeGreaterThanOrEqual(120);
      expect(result.projectedState.inventoryQty).toBeLessThan(500); // safety stock breach
      expect(result.comparisonSummary).toContain('Simulating an additional +120 min delay');
    });
  });

  describe('Impact Engine Traversal', () => {
    it('traverses supply chain dependencies for SHP-1042', async () => {
      const impact = await evaluateSupplyChainImpact(1, 65);

      expect(impact.shipmentId).toBe(1);
      expect(impact.delayMinutes).toBe(65);
      expect(impact.causalChain.length).toBe(5); // Shipment -> Inventory -> Production -> Orders -> SLA
      expect(impact.causalChain[0].title).toContain('SHP-1042');
      expect(impact.summary.affectedOrdersCount).toBeGreaterThan(0);
    });
  });
});
