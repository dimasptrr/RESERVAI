import React, { useState } from 'react';
import { AlertTriangle, Cpu, Play, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';
import { predictRisk } from '../services/api';

export default function H2SScreeningView({ fieldName = "Donggi" }) {
  const [formData, setFormData] = useState({
    depth: 1320,
    gammaRay: 42,
    resistivity: 65,
    density: 2.24,
    porosity: 19.5,
    formationTemp: 118,
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: Number(e.target.value) });
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await predictRisk(formData);
      if (res.success) {
        setResult(res.prediction);
      } else {
        setError('Prediction failed from server.');
      }
    } catch (err) {
      setError(err.message || 'Error connecting to prediction model backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-5 space-y-4">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-600" />
            AI Reservoir Characterization &amp; H₂S Risk Screening Simulator
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Thermochemical Sulfate Reduction (TSR) &amp; Lithofacies Classifier calibrated on {fieldName} Well Logs
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Input Form Column */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-900">Input Well Log &amp; Thermal Parameters</h3>
          </div>

          <form onSubmit={handlePredict} className="space-y-4 text-xs">
            {/* Depth & Temp */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Target Depth (m)
                </label>
                <input
                  type="number"
                  name="depth"
                  value={formData.depth}
                  onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 text-xs py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
                  step="10"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Formation Temp (°C)
                </label>
                <input
                  type="number"
                  name="formationTemp"
                  value={formData.formationTemp}
                  onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 text-xs py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
                  step="1"
                />
                <span className="text-[10px] text-slate-400">TSR threshold is ~100°C</span>
              </div>
            </div>

            {/* GR & RT */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Gamma Ray - GR (API)
                </label>
                <input
                  type="number"
                  name="gammaRay"
                  value={formData.gammaRay}
                  onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 text-xs py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
                  step="1"
                />
                <span className="text-[10px] text-slate-400">&lt;60 API: Clean sand/carbonate</span>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Deep Resistivity - RT (Ω·m)
                </label>
                <input
                  type="number"
                  name="resistivity"
                  value={formData.resistivity}
                  onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 text-xs py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
                  step="1"
                />
                <span className="text-[10px] text-slate-400">&gt;20 Ω·m indicates hydrocarbon pay</span>
              </div>
            </div>

            {/* Density & Porosity */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Bulk Density - RHOB (g/cm³)
                </label>
                <input
                  type="number"
                  name="density"
                  value={formData.density}
                  onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 text-xs py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Effective Porosity - PHIE (%)
                </label>
                <input
                  type="number"
                  name="porosity"
                  value={formData.porosity}
                  onChange={handleChange}
                  className="w-full rounded-lg border-slate-200 text-xs py-2 px-3 focus:ring-blue-500 focus:border-blue-500"
                  step="0.5"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              {loading ? (
                <span>Running Deep Neural Net Screening...</span>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Execute AI Screening Prediction</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="mt-3 p-2.5 bg-red-50 text-red-700 rounded-lg text-xs border border-red-200">
              {error}
            </div>
          )}
        </div>

        {/* Prediction Output Column */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <h3 className="text-sm font-bold text-slate-900">AI Screening Evaluation</h3>
            </div>

            {result ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="p-4 rounded-xl border bg-slate-50 border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 font-medium">Predicted Lithofacies:</span>
                    <span className="px-2.5 py-1 rounded bg-amber-100 text-amber-900 font-bold text-xs">
                      {result.lithofacies}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 font-medium">Reservoir Quality Probability:</span>
                    <span className="text-xs font-bold text-blue-700">
                      {(result.reservoirProbability * 100).toFixed(0)}% ({result.potentialCategory} Potential)
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 font-medium">Estimated H₂S Concentration:</span>
                    <span className="text-sm font-extrabold text-red-600 font-mono">
                      ~{result.h2sPpm} ppm
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 font-medium">H₂S Risk Category:</span>
                    <span className={`px-2.5 py-1 rounded text-xs font-bold ${
                      result.h2sRiskLevel === 'High' ? 'bg-red-100 text-red-800 border border-red-200' :
                      result.h2sRiskLevel === 'Medium' ? 'bg-amber-100 text-amber-800' :
                      'bg-emerald-100 text-emerald-800'
                    }`}>
                      {result.h2sRiskLevel} Risk
                    </span>
                  </div>
                </div>

                <div className={`p-3.5 rounded-lg border text-xs ${
                  result.h2sRiskLevel === 'High' ? 'bg-red-50 border-red-200 text-red-900' :
                  result.h2sRiskLevel === 'Medium' ? 'bg-amber-50 border-amber-200 text-amber-900' :
                  'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}>
                  <p className="font-bold flex items-center gap-1.5 mb-1">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    Operational Directive:
                  </p>
                  <p className="leading-relaxed">{result.safetyStatus}</p>
                </div>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center text-slate-400 p-4 border border-dashed border-slate-200 rounded-xl">
                <Cpu className="w-10 h-10 text-slate-300 mb-2" />
                <p className="font-semibold text-xs text-slate-600">No prediction executed yet</p>
                <p className="text-[11px] text-slate-400 mt-1 max-w-xs">
                  Fill in well log readings on the left and click "Execute AI Screening Prediction" to test the neural model.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            Compliant with API RP 49 &amp; NACE MR0175 Standards (Safe Drilling in Sour Gas Environments).
          </div>
        </div>
      </div>
    </div>
  );
}
