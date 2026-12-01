import React, { useState } from 'react';
import { Layers, Droplets, Target, AlertTriangle, ShieldCheck, FileSpreadsheet, Activity, ChevronRight } from 'lucide-react';

export default function SelectedWellCard({ well, onNavigateScreening }) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'logs' | 'h2s'

  if (!well) {
    return (
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <p className="text-xs text-slate-500">Loading selected well details...</p>
      </section>
    );
  }

  // Derive lithofacies styling
  const getLithoBadgeStyle = (litho) => {
    if (litho.includes('Sandstone')) return 'bg-amber-100/80 text-amber-900 border border-amber-200';
    if (litho.includes('Carbonate') || litho.includes('Limestone')) return 'bg-blue-100/80 text-blue-900 border border-blue-200';
    return 'bg-slate-100 text-slate-800 border border-slate-200';
  };

  // Derive potential styling
  const getPotentialStyle = (potential) => {
    if (potential === 'High') return 'bg-red-100/80 text-red-700 border border-red-200';
    if (potential === 'Medium') return 'bg-amber-100/80 text-amber-800 border border-amber-200';
    return 'bg-emerald-100/80 text-emerald-800 border border-emerald-200';
  };

  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-4" data-purpose="selected-well-card">
      {/* Card Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 3L8 21h8L12 3zM9.5 14h5M10.5 9h3" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
          <h2 className="text-sm font-bold text-slate-900">Selected Well: {well.name}</h2>
        </div>
        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase"
          style={{
            backgroundColor: `${well.riskColor}18`,
            color: well.riskColor,
            border: `1px solid ${well.riskColor}40`
          }}
        >
          {well.h2sRiskLevel} Risk
        </span>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 mb-4" role="tablist">
        <button
          onClick={() => setActiveTab('overview')}
          aria-selected={activeTab === 'overview'}
          className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'overview'
              ? 'bg-[#60A5FA] text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
          role="tab"
          type="button"
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          aria-selected={activeTab === 'logs'}
          className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'logs'
              ? 'bg-[#60A5FA] text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
          role="tab"
          type="button"
        >
          Log &amp; Prediction
        </button>
        <button
          onClick={() => setActiveTab('h2s')}
          aria-selected={activeTab === 'h2s'}
          className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'h2s'
              ? 'bg-[#60A5FA] text-white shadow-sm'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
          role="tab"
          type="button"
        >
          H₂S Detail
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="divide-y divide-slate-100 text-xs">
          {/* Row 1: Reservoir Zone */}
          <div className="py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-slate-600">
              <Droplets className="w-4 h-4 text-slate-400" />
              <span className="font-medium">Reservoir Zone</span>
            </div>
            <span className="font-bold text-slate-900">{well.reservoirZone}</span>
          </div>

          {/* Row 2: Main Lithofacies */}
          <div className="py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-slate-600">
              <Layers className="w-4 h-4 text-slate-400" />
              <span className="font-medium">Main Lithofacies</span>
            </div>
            <span className={`px-2.5 py-1 rounded-md font-semibold ${getLithoBadgeStyle(well.mainLithofacies)}`}>
              {well.mainLithofacies}
            </span>
          </div>

          {/* Row 3: Reservoir Potential */}
          <div className="py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-slate-600">
              <Target className="w-4 h-4 text-slate-400" />
              <span className="font-medium">Reservoir Potential</span>
            </div>
            <span className={`px-2.5 py-1 rounded-md font-semibold ${getPotentialStyle(well.reservoirPotential)}`}>
              {well.reservoirPotential} ({well.potentialProb})
            </span>
          </div>

          {/* Row 4: H2S Risk */}
          <div className="py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 text-slate-600">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              <span className="font-medium">H₂S Risk (Indicative)</span>
            </div>
            <span className={`px-2.5 py-1 rounded-md font-semibold ${
              well.h2sRiskLevel === 'High' ? 'bg-red-100/80 text-red-700' :
              well.h2sRiskLevel === 'Medium' ? 'bg-amber-100 text-amber-800' :
              'bg-emerald-100 text-emerald-800'
            }`}>
              {well.h2sDisplay}
            </span>
          </div>

          {/* Drilling Safety Advisory Note */}
          <div className="pt-3 pb-1">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800 mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>Drilling Safety Recommendation:</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {well.drillingRecommendation}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LOG & PREDICTION */}
      {activeTab === 'logs' && (
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between text-slate-500 text-[11px]">
            <span>Depth Log Tracks ({well.name})</span>
            <span className="text-blue-600 font-semibold">TD: {well.tdDepth} m</span>
          </div>

          {/* Petrophysical Log Curve Container */}
          <div className="border border-slate-200 rounded-lg p-2 bg-slate-50/70 overflow-hidden">
            {/* Track headers */}
            <div className="grid grid-cols-4 gap-1 text-[10px] font-bold text-slate-600 text-center pb-2 border-b border-slate-200">
              <div className="text-left pl-1">Depth</div>
              <div className="text-emerald-700">GR (API)</div>
              <div className="text-red-700">RT (Ω·m)</div>
              <div className="text-blue-700">AI Prob</div>
            </div>

            {/* Depth intervals scroll list */}
            <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 font-mono text-[11px] mt-1 pr-1">
              {(well.logs || []).slice(0, 14).map((log, idx) => (
                <div
                  key={idx}
                  className={`grid grid-cols-4 gap-1 py-1.5 px-1 items-center hover:bg-blue-50/50 rounded transition-colors ${
                    log.isReservoirZone ? 'bg-amber-50/60 font-semibold' : ''
                  }`}
                >
                  <div className="text-slate-800 flex items-center gap-1">
                    <span>{log.depth} m</span>
                    {log.isReservoirZone && <span className="w-1.5 h-1.5 rounded-full bg-amber-500" title="Pay Zone"></span>}
                  </div>
                  <div className="text-emerald-700 text-center">{log.gammaRay}</div>
                  <div className="text-red-700 text-center">{log.resistivity}</div>
                  <div className="text-blue-700 text-center">
                    <span className={`px-1.5 py-0.5 rounded ${
                      log.reservoirProbability >= 0.7 ? 'bg-blue-100 text-blue-900' : 'text-slate-600'
                    }`}>
                      {log.reservoirProbability}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[10px] text-slate-400">Showing 1,000 m – {well.tdDepth} m log interval</span>
            <button
              onClick={onNavigateScreening}
              className="text-[11px] text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-0.5"
            >
              Test with AI Simulator <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: H2S DETAIL */}
      {activeTab === 'h2s' && (
        <div className="space-y-3 text-xs">
          {/* Concentration Meter */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-bold text-slate-800">Measured / Predicted H₂S</span>
              <span className="font-extrabold text-sm" style={{ color: well.riskColor }}>
                {well.h2sPpm} ppm
              </span>
            </div>

            {/* Gauge progress bar */}
            <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden flex">
              <div
                className="h-full transition-all duration-500 rounded-full"
                style={{
                  width: `${Math.min(100, (well.h2sPpm / 2000) * 100)}%`,
                  backgroundColor: well.riskColor
                }}
              ></div>
            </div>

            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>0 ppm (Safe)</span>
              <span>100 ppm (IDLH)</span>
              <span>≥1,000 ppm (Lethal)</span>
            </div>
          </div>

          {/* Regulatory & Safety Requirements */}
          <div className="border border-slate-200 rounded-lg p-3 space-y-2 bg-white">
            <h4 className="font-bold text-slate-800 text-[11px] uppercase tracking-wide">
              Drilling &amp; HSE Operational Protocols:
            </h4>

            <div className="space-y-1.5 text-[11px] text-slate-700">
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></span>
                <span><strong>Tubular Metallurgy:</strong> NACE MR0175 sour service steel (C-90/T-95)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                <span><strong>Mud Treatment:</strong> Active zinc carbonate / triazine scavengers</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                <span><strong>Life Safety:</strong> 30-min positive pressure breathing apparatus at drillfloor</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
