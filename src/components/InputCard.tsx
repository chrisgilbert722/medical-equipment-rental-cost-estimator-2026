import { EquipmentRentalInput } from '../logic/equipmentRentalCalculations';

interface InputCardProps {
    inputs: EquipmentRentalInput;
    onInputChange: (newInputs: Partial<EquipmentRentalInput>) => void;
}

export default function InputCard({ inputs, onInputChange }: InputCardProps) {
    return (
        <div className="card">
            <label htmlFor="equipmentType">Equipment Type</label>
            <select
                id="equipmentType"
                value={inputs.equipmentType}
                onChange={(e) => onInputChange({ equipmentType: e.target.value as EquipmentRentalInput['equipmentType'] })}
            >
                <option value="wheelchair">Wheelchair</option>
                <option value="hospital-bed">Hospital bed</option>
                <option value="oxygen">Oxygen equipment</option>
                <option value="cpap">CPAP machine</option>
                <option value="walker">Walker / Rollator</option>
                <option value="lift">Patient lift</option>
            </select>

            <label htmlFor="rentalDuration">Rental Duration</label>
            <select
                id="rentalDuration"
                value={inputs.rentalDuration}
                onChange={(e) => onInputChange({ rentalDuration: e.target.value as EquipmentRentalInput['rentalDuration'] })}
            >
                <option value="1week">1 week</option>
                <option value="1month">1 month</option>
                <option value="3months">3 months</option>
                <option value="6months">6 months</option>
            </select>

            <label htmlFor="condition">Equipment Condition</label>
            <select
                id="condition"
                value={inputs.condition}
                onChange={(e) => onInputChange({ condition: e.target.value as EquipmentRentalInput['condition'] })}
            >
                <option value="refurbished">Refurbished</option>
                <option value="new">New</option>
            </select>

            <label htmlFor="deliverySetup">Delivery & Setup Required</label>
            <select
                id="deliverySetup"
                value={inputs.deliverySetup}
                onChange={(e) => onInputChange({ deliverySetup: e.target.value as EquipmentRentalInput['deliverySetup'] })}
            >
                <option value="no">No (self pickup)</option>
                <option value="yes">Yes</option>
            </select>

            <label htmlFor="insurance">Insurance Coverage</label>
            <select
                id="insurance"
                value={inputs.insurance}
                onChange={(e) => onInputChange({ insurance: e.target.value as EquipmentRentalInput['insurance'] })}
            >
                <option value="none">None</option>
                <option value="partial">Partial coverage (50-80%)</option>
            </select>
        </div>
    );
}
