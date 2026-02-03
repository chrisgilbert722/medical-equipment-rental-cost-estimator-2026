import { EquipmentRentalResult, EquipmentRentalInput } from '../logic/equipmentRentalCalculations';

interface BreakdownTableProps {
    result: EquipmentRentalResult;
    inputs: EquipmentRentalInput;
}

export default function BreakdownTable({ result, inputs }: BreakdownTableProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(value);
    };

    const equipmentLabels = {
        wheelchair: 'Wheelchair',
        'hospital-bed': 'Hospital bed',
        oxygen: 'Oxygen equipment',
        cpap: 'CPAP machine',
        walker: 'Walker / Rollator',
        lift: 'Patient lift'
    };

    const durationLabels = {
        '1week': '1 week',
        '1month': '1 month',
        '3months': '3 months',
        '6months': '6 months'
    };

    const conditionLabels = {
        new: 'New',
        refurbished: 'Refurbished'
    };

    const insuranceLabels = {
        none: 'None',
        partial: 'Partial coverage'
    };

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
                Cost Breakdown
            </h2>
            <table>
                <thead>
                    <tr>
                        <th>Component</th>
                        <th style={{ textAlign: 'right' }}>Estimate</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Equipment Type</td>
                        <td style={{ textAlign: 'right' }}>{equipmentLabels[inputs.equipmentType]}</td>
                    </tr>
                    <tr>
                        <td>Rental Duration</td>
                        <td style={{ textAlign: 'right' }}>{durationLabels[inputs.rentalDuration]}</td>
                    </tr>
                    <tr>
                        <td>Condition</td>
                        <td style={{ textAlign: 'right' }}>{conditionLabels[inputs.condition]}</td>
                    </tr>
                    <tr>
                        <td>Delivery & Setup</td>
                        <td style={{ textAlign: 'right' }}>{inputs.deliverySetup === 'yes' ? 'Yes' : 'No'}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Base Rental Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.baseRentalLow)} – {formatCurrency(result.baseRentalHigh)}</td>
                    </tr>
                    {result.deliveryFeeHigh > 0 && (
                        <tr>
                            <td>Delivery & Setup Fee</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.deliveryFeeLow)} – {formatCurrency(result.deliveryFeeHigh)}</td>
                        </tr>
                    )}
                    <tr style={{ fontWeight: 600 }}>
                        <td>Total Rental Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.totalCostLow)} – {formatCurrency(result.totalCostHigh)}</td>
                    </tr>
                    <tr style={{ borderTop: '2px solid var(--color-border)' }}>
                        <td>Insurance Coverage</td>
                        <td style={{ textAlign: 'right' }}>{insuranceLabels[inputs.insurance]}</td>
                    </tr>
                    {result.insuranceCoveredHigh > 0 && (
                        <tr style={{ color: 'var(--color-positive)' }}>
                            <td>Insurance Covers</td>
                            <td style={{ textAlign: 'right' }}>{formatCurrency(result.insuranceCoveredLow)} – {formatCurrency(result.insuranceCoveredHigh)}</td>
                        </tr>
                    )}
                    <tr style={{
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: result.outOfPocketHigh <= 200 ? 'var(--color-positive)' : 'var(--color-negative)'
                    }}>
                        <td>Your Out-of-Pocket Cost</td>
                        <td style={{ textAlign: 'right' }}>{formatCurrency(result.outOfPocketLow)} – {formatCurrency(result.outOfPocketHigh)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
