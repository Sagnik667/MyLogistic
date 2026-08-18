export interface ETABreakdown {
  scheduledEta: Date;
  predictedEta: Date;
  delayMinutes: number;
  factors: {
    routeDelay: number;
    historicalLaneDelay: number;
    currentSpeedDelay: number;
    facilityDwell: number;
  };
  explanation: string[];
}

/**
 * Deterministic Explainable ETA Model
 * Formula: Predicted ETA = Scheduled ETA + Delay Minutes
 * Delay Factors:
 *  - routeDelay: 48% of total delay (e.g. traffic bottlenecks)
 *  - historicalLaneDelay: 28% of total delay (e.g. historical highway congestion)
 *  - currentSpeedDelay: 15% of total delay (e.g. current vehicle speed variance)
 *  - facilityDwell: 9% of total delay (e.g. toll/checkpoint wait time)
 */
export function calculateExplainableETA(
  scheduledEta: Date,
  addedDelayMinutes: number,
  currentSpeed: number = 60
): ETABreakdown {
  const totalDelay = Math.max(0, addedDelayMinutes);
  
  const routeDelay = Math.round(totalDelay * 0.48);
  const historicalLaneDelay = Math.round(totalDelay * 0.28);
  const currentSpeedDelay = Math.round(totalDelay * 0.15);
  const facilityDwell = totalDelay - (routeDelay + historicalLaneDelay + currentSpeedDelay);

  const predictedEta = new Date(scheduledEta.getTime() + totalDelay * 60 * 1000);

  const explanation: string[] = [];
  if (totalDelay === 0) {
    explanation.push('Shipment is operating on schedule with optimum speed.');
  } else {
    explanation.push(`Route congestion delay: +${routeDelay} min`);
    explanation.push(`Historical lane delay (NH-44): +${historicalLaneDelay} min`);
    explanation.push(`Vehicle speed variance (${Math.round(currentSpeed)} km/h): +${currentSpeedDelay} min`);
    explanation.push(`Facility dwell / toll checkpoint: +${facilityDwell} min`);
  }

  return {
    scheduledEta,
    predictedEta,
    delayMinutes: totalDelay,
    factors: {
      routeDelay,
      historicalLaneDelay,
      currentSpeedDelay,
      facilityDwell,
    },
    explanation,
  };
}
