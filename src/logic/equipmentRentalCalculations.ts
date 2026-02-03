export interface EquipmentRentalInput {
    equipmentType: 'wheelchair' | 'hospital-bed' | 'oxygen' | 'cpap' | 'walker' | 'lift';
    rentalDuration: '1week' | '1month' | '3months' | '6months';
    condition: 'new' | 'refurbished';
    deliverySetup: 'no' | 'yes';
    insurance: 'none' | 'partial';
}

export interface EquipmentRentalResult {
    baseRentalLow: number;
    baseRentalHigh: number;
    deliveryFeeLow: number;
    deliveryFeeHigh: number;
    totalCostLow: number;
    totalCostHigh: number;
    insuranceCoveredLow: number;
    insuranceCoveredHigh: number;
    outOfPocketLow: number;
    outOfPocketHigh: number;
    monthlyEquivalentLow: number;
    monthlyEquivalentHigh: number;
}

export const defaultValues: EquipmentRentalInput = {
    equipmentType: 'wheelchair',
    rentalDuration: '1month',
    condition: 'refurbished',
    deliverySetup: 'yes',
    insurance: 'none'
};

export function calculateEquipmentRentalCost(input: EquipmentRentalInput): EquipmentRentalResult {
    // Monthly rental rates by equipment type
    const monthlyRates = {
        wheelchair: { low: 75, high: 150 },
        'hospital-bed': { low: 200, high: 400 },
        oxygen: { low: 150, high: 300 },
        cpap: { low: 100, high: 200 },
        walker: { low: 30, high: 60 },
        lift: { low: 250, high: 500 }
    };

    // Duration multipliers (months equivalent)
    const durationMonths = {
        '1week': 0.25,
        '1month': 1,
        '3months': 3,
        '6months': 6
    };

    // Condition multipliers
    const conditionMultipliers = {
        new: 1.25,
        refurbished: 1.0
    };

    // Delivery/setup fees
    const deliveryFees = {
        no: { low: 0, high: 0 },
        yes: { low: 50, high: 150 }
    };

    // Insurance coverage
    const insuranceCoverage = {
        none: { low: 0, high: 0 },
        partial: { low: 0.50, high: 0.80 }
    };

    const months = durationMonths[input.rentalDuration];
    const conditionMultiplier = conditionMultipliers[input.condition];

    // Calculate base rental cost
    const baseMonthlyLow = monthlyRates[input.equipmentType].low * conditionMultiplier;
    const baseMonthlyHigh = monthlyRates[input.equipmentType].high * conditionMultiplier;
    const baseRentalLow = baseMonthlyLow * months;
    const baseRentalHigh = baseMonthlyHigh * months;

    // Calculate delivery fees
    const deliveryFeeLow = deliveryFees[input.deliverySetup].low;
    const deliveryFeeHigh = deliveryFees[input.deliverySetup].high;

    // Calculate total before insurance
    const totalCostLow = baseRentalLow + deliveryFeeLow;
    const totalCostHigh = baseRentalHigh + deliveryFeeHigh;

    // Calculate insurance coverage
    const coverageRates = insuranceCoverage[input.insurance];
    const insuranceCoveredLow = totalCostLow * coverageRates.low;
    const insuranceCoveredHigh = totalCostHigh * coverageRates.high;

    // Calculate out of pocket
    const outOfPocketLow = Math.max(0, totalCostLow - insuranceCoveredHigh);
    const outOfPocketHigh = Math.max(0, totalCostHigh - insuranceCoveredLow);

    // Calculate monthly equivalent
    const monthlyEquivalentLow = months > 0 ? outOfPocketLow / months : 0;
    const monthlyEquivalentHigh = months > 0 ? outOfPocketHigh / months : 0;

    return {
        baseRentalLow: Math.round(baseRentalLow),
        baseRentalHigh: Math.round(baseRentalHigh),
        deliveryFeeLow: Math.round(deliveryFeeLow),
        deliveryFeeHigh: Math.round(deliveryFeeHigh),
        totalCostLow: Math.round(totalCostLow),
        totalCostHigh: Math.round(totalCostHigh),
        insuranceCoveredLow: Math.round(insuranceCoveredLow),
        insuranceCoveredHigh: Math.round(insuranceCoveredHigh),
        outOfPocketLow: Math.round(outOfPocketLow),
        outOfPocketHigh: Math.round(outOfPocketHigh),
        monthlyEquivalentLow: Math.round(monthlyEquivalentLow),
        monthlyEquivalentHigh: Math.round(monthlyEquivalentHigh)
    };
}
