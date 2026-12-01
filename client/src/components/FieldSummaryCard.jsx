import React from 'react';
import { Layers, AlertTriangle } from 'lucide-react';

export default function FieldSummaryCard({ summary = {}, totalWells = 5, highRiskWells = 2 }) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-4" data-purpose="field-summary-card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-slate-900">Field Summary</h2>
        <span className="text-[11px] font-medium text-slate-500">{summary.formationTarget || "Minahaki Formation"}</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* KPI 1: Reservoir Area */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 flex flex-col justify-between hover:border-blue-200 transition-colors">
          <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-2.5">
            <Layers className="w-4 h-4" />
          </div>
          <p className="text-xs font-medium text-slate-600 leading-snug">
            Reservoir Area
            <br />
            (High Potential)
          </p>
          <p className="text-2xl font-extrabold text-blue-600 mt-1.5 tracking-tight">
            {summary.reservoirArea || "42.6 km²"}
          </p>
        </div>

        {/* KPI 2: Well with H2S Risk */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 flex flex-col justify-between hover:border-red-200 transition-colors">
          <div className="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center mb-2.5">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <p className="text-xs font-medium text-slate-600 leading-snug">
            Well with
            <br />
            H₂S Risk (Med–High)
          </p>
          <p className="text-2xl font-extrabold text-red-600 mt-1.5 tracking-tight">
            {highRiskWells} / {totalWells}
          </p>
        </div>
      </div>
    </section>
  );
}
