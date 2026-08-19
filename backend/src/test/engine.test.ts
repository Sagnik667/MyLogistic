import { describe, it, expect } from 'vitest';
import { calculateExplainableETA } from '../engines/etaEngine';
import { calculateOperationalRisk } from '../engines/riskEngine';
import { authorizeRoles } from '../middleware/auth';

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

    it('handles dynamic parameters (+30m, +120m, +240m)', () => {
      const now = new Date();
      const res30 = calculateExplainableETA(now, 30, 40);
      expect(res30.delayMinutes).toBe(30);

      const res120 = calculateExplainableETA(now, 120, 30);
      expect(res120.delayMinutes).toBe(120);

      const res240 = calculateExplainableETA(now, 240, 25);
      expect(res240.delayMinutes).toBe(240);
    });
  });

  describe('Operational Risk Engine Threshold Verification', () => {
    it('evaluates LOW risk when score < 40', () => {
      const result = calculateOperationalRisk(0, 1200, 500, 300);
      expect(result.score).toBeLessThan(40);
      expect(result.riskLevel).toBe('LOW');
    });

    it('evaluates MEDIUM risk when score is between 40 and 69', () => {
      const result = calculateOperationalRisk(30, 700, 500, 300);
      expect(result.score).toBeGreaterThanOrEqual(40);
      expect(result.score).toBeLessThan(70);
      expect(result.riskLevel).toBe('MEDIUM');
    });

    it('evaluates HIGH risk when score is between 70 and 84', () => {
      const result = calculateOperationalRisk(65, 1700, 500, 300);
      expect(result.score).toBeGreaterThanOrEqual(70);
      expect(result.score).toBeLessThan(85);
      expect(result.riskLevel).toBe('HIGH');
    });

    it('evaluates CRITICAL risk when score >= 85', () => {
      // 120 min delay (+45 + 15 = 60) + breached buffer (+40) = 100
      const result = calculateOperationalRisk(120, 400, 500, 300);
      expect(result.score).toBeGreaterThanOrEqual(85);
      expect(result.riskLevel).toBe('CRITICAL');
    });
  });

  describe('RBAC Middleware Logic Verification', () => {
    it('grants access to permitted roles', () => {
      const middleware = authorizeRoles('ADMIN', 'MANUFACTURER');
      let nextCalled = false;
      const req: any = { user: { role: 'ADMIN' } };
      const res: any = { status: () => res, json: () => res };

      middleware(req, res, () => {
        nextCalled = true;
      });

      expect(nextCalled).toBe(true);
    });

    it('blocks access to unauthorized roles with 403 Forbidden', () => {
      const middleware = authorizeRoles('ADMIN', 'MANUFACTURER');
      let statusSet = 0;
      let jsonResponse: any = null;

      const req: any = { user: { role: 'CUSTOMER' } };
      const res: any = {
        status: (code: number) => {
          statusSet = code;
          return res;
        },
        json: (data: any) => {
          jsonResponse = data;
          return res;
        },
      };

      middleware(req, res, () => {});

      expect(statusSet).toBe(403);
      expect(jsonResponse.error).toContain("Role 'CUSTOMER' is not authorized");
    });
  });
});
