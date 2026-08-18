export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface RiskAssessment {
  riskLevel: RiskLevel;
  score: number; // 0 to 100
  rationale: string[];
}

/**
 * Operational Risk Engine
 * Computes transparent risk level based on delay magnitude, safety stock threshold, and SLA urgency.
 */
export function calculateOperationalRisk(
  delayMinutes: number,
  inventoryQty: number,
  safetyStockLevel: number,
  dailyRequirement: number = 300
): RiskAssessment {
  const rationale: string[] = [];
  let score = 0;

  // 1. Delay Magnitude Factor
  if (delayMinutes >= 60) {
    score += 45;
    rationale.push(`Significant shipment delay (+${delayMinutes} min predicted).`);
  } else if (delayMinutes >= 30) {
    score += 25;
    rationale.push(`Moderate shipment delay (+${delayMinutes} min predicted).`);
  } else if (delayMinutes > 0) {
    score += 10;
    rationale.push(`Minor shipment delay (+${delayMinutes} min predicted).`);
  } else {
    rationale.push('Shipment on schedule.');
  }

  // 2. Inventory Buffer Factor
  const projectedBuffer = inventoryQty - (delayMinutes > 0 ? (delayMinutes / 60) * (dailyRequirement / 24) * 80 : 0);
  if (projectedBuffer <= safetyStockLevel) {
    score += 40;
    rationale.push(`Inventory approaches/breaches safety stock threshold (${Math.round(projectedBuffer)} units vs ${safetyStockLevel} safety level).`);
  } else if (projectedBuffer <= safetyStockLevel * 1.5) {
    score += 20;
    rationale.push('Inventory buffer narrowed near safety threshold.');
  }

  // 3. SLA Exposure Factor
  if (delayMinutes >= 60) {
    score += 15;
    rationale.push('Multiple downstream customer SLAs at risk of breach.');
  }

  let riskLevel: RiskLevel = 'LOW';
  if (score >= 70) {
    riskLevel = 'HIGH';
  } else if (score >= 40) {
    riskLevel = 'MEDIUM';
  } else if (score >= 85) {
    riskLevel = 'CRITICAL';
  }

  return {
    riskLevel,
    score,
    rationale,
  };
}
