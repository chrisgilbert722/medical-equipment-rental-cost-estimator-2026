import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import AdContainer from './components/AdContainer';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import Footer from './components/Footer';
import { EquipmentRentalInput, defaultValues, calculateEquipmentRentalCost } from './logic/equipmentRentalCalculations';

export default function App() {
    const [inputs, setInputs] = useState<EquipmentRentalInput>(defaultValues);
    const result = calculateEquipmentRentalCost(inputs);

    const handleInputChange = (newInputs: Partial<EquipmentRentalInput>) => {
        setInputs(prev => ({ ...prev, ...newInputs }));
    };

    return (
        <div className="container">
            <Header />
            <InputCard inputs={inputs} onInputChange={handleInputChange} />
            <ResultsPanel result={result} />
            <AdContainer slot="native-1" format="fluid" />
            <BreakdownTable result={result} inputs={inputs} />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-1" format="display" sticky />
        </div>
    );
}
