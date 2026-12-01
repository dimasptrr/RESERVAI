import React from 'react';
import { FileText, Printer, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import ReservaiLogo from './ReservaiLogo';

export default function ReportView({ fieldName = "Donggi", wells = [], summary = {} }) {
  const highRiskWells = wells.filter(w => w.h2sRiskLevel === 'High');
  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 p-5 space-y-4 max-w-5xl mx-auto">
      {/* Action Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex items-center justify-between print:hidden">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Executive Drilling &amp; H₂S Screening Report
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Pertamina EP Upstream Asset 4 Technical Dossier
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-colors"
        >
          <Printer className="w-4 h-4" />
          Print / Save PDF
        </button>
      </div>

      {/* Printable Report Canvas */}
      <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm print:border-none print:shadow-none space-y-6">
        {/* Letterhead */}
        <div className="border-b-2 border-slate-900 pb-4 flex items-center justify-between">
          <ReservaiLogo size={44} variant="dark" showTagline={true} />

          <div className="text-right text-xs text-slate-500">
            <p className="font-semibold text-slate-800">Doc ID: RSV-RES-H2S-{fieldName.toUpperCase()}-2026</p>
            <p>Date: {currentDate}</p>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-slate-200 pb-1">
            1. Executive Drilling &amp; Reservoir Screening Summary
          </h2>
          <p className="text-xs text-slate-700 leading-relaxed">
            This technical evaluation report summarizes the AI-based reservoir quality classification and indicative
            hydrogen sulfide (H₂S) toxicity risk screening for the <strong>{fieldName} Field (Banggai Basin)</strong>.
            Evaluation is conducted using combined log characterization (Gamma Ray, Deep Resistivity, Bulk Density)
            and thermal basin modeling for Thermochemical Sulfate Reduction (TSR).
          </p>
        </div>

        {/* Field Key Metrics Table */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-slate-200 pb-1">
            2. Field Reservoir &amp; Hazard Matrix
          </h2>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-slate-50 border rounded-lg">
              <span className="text-slate-500 block">High Potential Area:</span>
              <span className="text-base font-bold text-blue-700">{summary.reservoirArea || "42.6 km²"}</span>
            </div>
            <div className="p-3 bg-slate-50 border rounded-lg">
              <span className="text-slate-500 block">Wells with H₂S Hazard (Med–High):</span>
              <span className="text-base font-bold text-red-600">{highRiskWells.length} / {wells.length} Wells</span>
            </div>
            <div className="p-3 bg-slate-50 border rounded-lg">
              <span className="text-slate-500 block">Target Formations:</span>
              <span className="text-sm font-bold text-slate-900">{summary.formationTarget || "Minahaki & Tacipi Formation"}</span>
            </div>
          </div>
        </div>

        {/* Wells Status Breakdown */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide border-b border-slate-200 pb-1">
            3. Well-by-Well Characterization
          </h2>
          <table className="w-full text-left text-xs border border-slate-200 rounded-lg overflow-hidden">
            <thead className="bg-slate-100 text-slate-800 font-bold">
              <tr>
                <th className="py-2 px-3 border-b">Well</th>
                <th className="py-2 px-3 border-b">Reservoir Zone</th>
                <th className="py-2 px-3 border-b">Lithofacies</th>
                <th className="py-2 px-3 border-b">Prob.</th>
                <th className="py-2 px-3 border-b">H₂S (ppm)</th>
                <th className="py-2 px-3 border-b">Required Safety Mitigation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {wells.map((w) => (
                <tr key={w.id}>
                  <td className="py-2.5 px-3 font-bold">{w.name}</td>
                  <td className="py-2.5 px-3 font-mono">{w.reservoirZone}</td>
                  <td className="py-2.5 px-3">{w.mainLithofacies}</td>
                  <td className="py-2.5 px-3 font-bold">{w.potentialProb}</td>
                  <td className="py-2.5 px-3 font-bold" style={{ color: w.riskColor }}>
                    {w.h2sDisplay}
                  </td>
                  <td className="py-2.5 px-3 text-[11px] text-slate-600">
                    {w.drillingRecommendation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Signatures */}
        <div className="pt-8 border-t border-slate-200 grid grid-cols-2 gap-8 text-xs text-center">
          <div>
            <p className="font-semibold text-slate-800">Prepared by:</p>
            <div className="h-14"></div>
            <p className="font-bold text-slate-900 underline">Lead Reservoir Geologist</p>
            <p className="text-slate-500">RESERVAI Subsurface Intelligence</p>
          </div>
          <div>
            <p className="font-semibold text-slate-800">Approved by:</p>
            <div className="h-14"></div>
            <p className="font-bold text-slate-900 underline">VP Subsurface &amp; Exploration</p>
            <p className="text-slate-500">Asset Management</p>
          </div>
        </div>
      </div>
    </div>
  );
}
