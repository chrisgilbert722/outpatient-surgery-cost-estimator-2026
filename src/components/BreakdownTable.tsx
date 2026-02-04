import { OutpatientSurgeryResult, OutpatientSurgeryInput } from '../logic/outpatientSurgeryCalculations';
interface Props { result: OutpatientSurgeryResult; inputs: OutpatientSurgeryInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const compLabels: Record<string, string> = { minor: 'Minor', standard: 'Standard', complex: 'Complex' };
    const facLabels: Record<string, string> = { surgery_center: 'Surgery Center', hospital_outpatient: 'Hospital Outpatient' };
    const geoLabels: Record<string, string> = { low: 'Low Cost Area', average: 'Average', high: 'High Cost Area' };
    const anLabels: Record<string, string> = { local: 'Local', regional: 'Regional', general: 'General' };
    const insLabels: Record<string, string> = { insured: 'Insured', uninsured: 'Uninsured / Self-Pay', high_deductible: 'High Deductible' };
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Procedure Complexity</td><td style={{ textAlign: 'right' }}>{compLabels[inputs.procedureComplexity]}</td></tr>
        <tr><td>Facility Type</td><td style={{ textAlign: 'right' }}>{facLabels[inputs.facilityType]}</td></tr>
        <tr><td>Geographic Tier</td><td style={{ textAlign: 'right' }}>{geoLabels[inputs.geoCostTier]}</td></tr>
        <tr><td>Anesthesia</td><td style={{ textAlign: 'right' }}>{anLabels[inputs.anesthesiaType]}</td></tr>
        <tr><td>Insurance Status</td><td style={{ textAlign: 'right' }}>{insLabels[inputs.insuranceStatus]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Pre/Post-Op Services</td><td style={{ textAlign: 'right' }}>{fmt(result.prePostOpLow)} – {fmt(result.prePostOpHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Cost Range</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</td></tr>
        </tbody></table></div>);
}
