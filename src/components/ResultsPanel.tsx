import { OutpatientSurgeryResult } from '../logic/outpatientSurgeryCalculations';
interface Props { result: OutpatientSurgeryResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Out-of-Pocket Cost Range</h2>
        <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
        <div className="hero-label">Informational estimate only — not medical or financial advice</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.facilityFeeLow)} – {fmt(result.facilityFeeHigh)}</div><div className="stat-label">Facility Fees</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.physicianFeeLow)} – {fmt(result.physicianFeeHigh)}</div><div className="stat-label">Physician Fees</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.anesthesiaFeeLow)} – {fmt(result.anesthesiaFeeHigh)}</div><div className="stat-label">Anesthesia Fees</div></div>
        </div></div>);
}
