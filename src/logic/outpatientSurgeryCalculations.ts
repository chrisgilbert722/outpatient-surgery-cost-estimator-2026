export interface OutpatientSurgeryInput {
    procedureComplexity: 'minor' | 'standard' | 'complex';
    facilityType: 'surgery_center' | 'hospital_outpatient';
    geoCostTier: 'low' | 'average' | 'high';
    anesthesiaType: 'local' | 'regional' | 'general';
    insuranceStatus: 'insured' | 'uninsured' | 'high_deductible';
}

export interface OutpatientSurgeryResult {
    totalCostLow: number;
    totalCostHigh: number;
    facilityFeeLow: number;
    facilityFeeHigh: number;
    physicianFeeLow: number;
    physicianFeeHigh: number;
    anesthesiaFeeLow: number;
    anesthesiaFeeHigh: number;
    prePostOpLow: number;
    prePostOpHigh: number;
    avgTotalCost: number;
}

export function calculateOutpatientSurgery(input: OutpatientSurgeryInput): OutpatientSurgeryResult {
    const complexityMap: Record<string, [number, number]> = { minor: [2000, 5000], standard: [6000, 15000], complex: [16000, 35000] };
    const facilityAdj: Record<string, number> = { surgery_center: 0.70, hospital_outpatient: 1.0 };
    const geoAdj: Record<string, number> = { low: 0.80, average: 1.0, high: 1.35 };
    const anesthMap: Record<string, [number, number]> = { local: [300, 800], regional: [800, 2000], general: [2000, 4500] };
    const insAdj: Record<string, number> = { insured: 0.30, uninsured: 1.0, high_deductible: 0.65 };

    const [baseLow, baseHigh] = complexityMap[input.procedureComplexity] ?? [6000, 15000];
    const facAdj = facilityAdj[input.facilityType] ?? 1.0;
    const geo = geoAdj[input.geoCostTier] ?? 1.0;
    const [anLow, anHigh] = anesthMap[input.anesthesiaType] ?? [800, 2000];
    const ins = insAdj[input.insuranceStatus] ?? 1.0;

    const facilityFeeLow = Math.round(baseLow * 0.45 * facAdj * geo);
    const facilityFeeHigh = Math.round(baseHigh * 0.45 * facAdj * geo);

    const physicianFeeLow = Math.round(baseLow * 0.40 * geo);
    const physicianFeeHigh = Math.round(baseHigh * 0.40 * geo);

    const anesthesiaFeeLow = Math.round(anLow * geo);
    const anesthesiaFeeHigh = Math.round(anHigh * geo);

    const prePostOpLow = Math.round(baseLow * 0.10 * geo);
    const prePostOpHigh = Math.round(baseHigh * 0.10 * geo);

    const rawLow = facilityFeeLow + physicianFeeLow + anesthesiaFeeLow + prePostOpLow;
    const rawHigh = facilityFeeHigh + physicianFeeHigh + anesthesiaFeeHigh + prePostOpHigh;

    const totalCostLow = Math.round(rawLow * ins);
    const totalCostHigh = Math.round(rawHigh * ins);

    const avgTotalCost = Math.round((totalCostLow + totalCostHigh) / 2);

    return { totalCostLow, totalCostHigh, facilityFeeLow, facilityFeeHigh, physicianFeeLow, physicianFeeHigh, anesthesiaFeeLow, anesthesiaFeeHigh, prePostOpLow, prePostOpHigh, avgTotalCost };
}
