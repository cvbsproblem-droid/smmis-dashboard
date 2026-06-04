import { NextResponse } from 'next/server';
import { getDatabase, updateProject, addAnomaly } from '@/lib/db';

export async function POST() {
  const db = getDatabase();
  const logs: any[] = [];
  let anomaliesAdded = 0;
  let healthyUpdates = 0;

  // We will simulate scraping and updating prices for a random subset of 10 projects
  const shuffled = [...db].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, 15);

  selected.forEach(project => {
    // Generate a random variance: 80% chance of healthy shift (±3%), 20% chance of typo/anomaly (±12% to ±25%)
    const isAnomalyTrip = Math.random() > 0.8;
    let variancePercent = 0;
    
    if (isAnomalyTrip) {
      // Intentionally trip the ±8% threshold
      const sign = Math.random() > 0.5 ? 1 : -1;
      variancePercent = sign * (0.09 + Math.random() * 0.15); // between ±9% and ±24%
    } else {
      // Normal price movement
      const sign = Math.random() > 0.5 ? 1 : -1;
      variancePercent = sign * (Math.random() * 0.04); // up to ±4%
    }

    const baselinePrice = project.bsp;
    const rawScrapedPrice = Math.round(baselinePrice * (1 + variancePercent));
    const priceVariance = Math.abs((rawScrapedPrice - baselinePrice) / baselinePrice);

    if (priceVariance > 0.08) {
      // Flag anomaly immediately
      const reason = `Price variance of ${(priceVariance * 100).toFixed(1)}% exceeds strict ±8% threshold (Attempted: ₹${rawScrapedPrice}/sq.ft vs Baseline: ₹${baselinePrice}/sq.ft)`;
      addAnomaly({
        projectName: project.name,
        developer: project.developer,
        attemptedPrice: rawScrapedPrice,
        baselinePrice: baselinePrice,
        variance: priceVariance,
        reason: reason
      });
      anomaliesAdded++;
      logs.push({
        id: project.id,
        name: project.name,
        status: 'REJECTED_ANOMALY',
        variance: `${(variancePercent * 100).toFixed(1)}%`,
        attempted: rawScrapedPrice,
        baseline: baselinePrice
      });
    } else {
      // Normal transaction update
      updateProject(project.id, {
        previousBsp: baselinePrice,
        bsp: rawScrapedPrice,
        lastScrapedAt: new Date().toISOString()
      });
      healthyUpdates++;
      logs.push({
        id: project.id,
        name: project.name,
        status: 'ACCEPTED_UPDATE',
        variance: `${(variancePercent * 100).toFixed(1)}%`,
        price: rawScrapedPrice
      });
    }
  });

  return NextResponse.json({
    status: 'success',
    scrapedCount: selected.length,
    updatesApplied: healthyUpdates,
    anomaliesDetected: anomaliesAdded,
    logs
  });
}
