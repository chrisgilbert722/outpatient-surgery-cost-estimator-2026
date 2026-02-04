import { OutpatientSurgeryInput } from '../logic/outpatientSurgeryCalculations';
interface Props { inputs: OutpatientSurgeryInput; setInputs: (i: OutpatientSurgeryInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const set = <K extends keyof OutpatientSurgeryInput>(key: K, value: OutpatientSurgeryInput[K]) => setInputs({ ...inputs, [key]: value });
    return (<div className="card"><div className="input-grid">
        <div className="input-group"><label>Procedure Complexity</label><select value={inputs.procedureComplexity} onChange={e => set('procedureComplexity', e.target.value as OutpatientSurgeryInput['procedureComplexity'])}><option value="minor">Minor</option><option value="standard">Standard</option><option value="complex">Complex</option></select></div>
        <div className="input-group"><label>Facility Type</label><select value={inputs.facilityType} onChange={e => set('facilityType', e.target.value as OutpatientSurgeryInput['facilityType'])}><option value="surgery_center">Ambulatory Surgery Center</option><option value="hospital_outpatient">Hospital Outpatient</option></select></div>
        <div className="input-group"><label>Geographic Cost Tier</label><select value={inputs.geoCostTier} onChange={e => set('geoCostTier', e.target.value as OutpatientSurgeryInput['geoCostTier'])}><option value="low">Low Cost Area</option><option value="average">Average Cost Area</option><option value="high">High Cost Area</option></select></div>
        <div className="input-group"><label>Anesthesia Type</label><select value={inputs.anesthesiaType} onChange={e => set('anesthesiaType', e.target.value as OutpatientSurgeryInput['anesthesiaType'])}><option value="local">Local</option><option value="regional">Regional</option><option value="general">General</option></select></div>
        <div className="input-group"><label>Insurance Status</label><select value={inputs.insuranceStatus} onChange={e => set('insuranceStatus', e.target.value as OutpatientSurgeryInput['insuranceStatus'])}><option value="insured">Insured</option><option value="uninsured">Uninsured / Self-Pay</option><option value="high_deductible">High Deductible Plan</option></select></div>
    </div></div>);
}
