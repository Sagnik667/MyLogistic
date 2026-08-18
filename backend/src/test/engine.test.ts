import { describe, it, expect } from 'vitest';
import { calculateExplainableETA } from '../engines/etaEngine';
import { calculateOperationalRisk } from '../engines/riskEngine';

describe('MyLogistics Intelligence Core Engines', () => {
  describe('Explainable ETA Engine', () => {
    it('returns 0 delay and clear explanation when shipment is on time', () => {
      const now = new Date();
      const result = calculateExplainableETA(now, 0, 65);

      expect(result.delayMinutes).toBe(0);
      expect(result.predictedEta.getTime()).toBe(now.getTime());
      expect(result.factors.routeDelay).toBe(0);
    });

    it('calculates factor breakdown for +65 min delay', () => {
      const now = new Date();
      const result = calculateExplainableETA(now, 65, 35);

      expect(result.delayMinutes).toBe(65);
      expect(result.factors.routeDelay).toBe(31); // 48% of 65
      expect(result.factors.historicalLaneDelay).toBe(18); // 28% of 65
      expect(result.factors.currentSpeedDelay).toBe(10); // 15% of 65
      expect(result.factors.facilityDwell).toBe(6); // remaining
      expect(result.explanation.length).toBe(4);
    });
  });

  describe('Operational Risk Engine', () => {
    it('evaluates LOW risk for on-time shipment with ample inventory', () => {
      const result = calculateOperationalRisk(0, 1200, 500, 300);
      expect(result.riskLevel).toBe('LOW');
    });

    it('evaluates HIGH risk for +65 min delay breaching safety stock', () => {
      const result = calculateOperationalRisk(65, 400, 500, 300);
      expect(result.riskLevel).toBe('HIGH');
      expect(result.rationale.length).toBeGreaterThan(1);
    });
  });
});
