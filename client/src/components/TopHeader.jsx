import React from 'react';
import { User, ShieldAlert, Cpu } from 'lucide-react';

export default function TopHeader({
  fields = ['Donggi', 'Senoro', 'Matindok'],
  selectedField,
  onFieldChange,
  datasets = ['FORCE 2020 + Donggi', 'Donggi Well Logs'],
  selectedDataset,
  onDatasetChange,
  onOpenProfile
}) {
  return (
    <header
      className="bg-white border-b border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20 shadow-sm"
      data-purpose="top-header"
    >
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">AI Reservoir &amp; H₂S Risk Screening</h1>
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <Cpu className="w-3 h-3 text-emerald-600" />
            AI Model Active
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-0.5">
          Reservoir characterization from well logs with H₂S risk indication for safer drilling decisions
        </p>
      </div>

      {/* Header Controls: Dropdowns & User Profile */}
      <div className="flex items-center gap-3">
        {/* Field/Area Dropdown */}
        <div className="flex flex-col">
          <label className="text-[11px] font-medium text-slate-500 mb-0.5" htmlFor="field-select">
            Field/Area
          </label>
          <select
            id="field-select"
            value={selectedField}
            onChange={(e) => onFieldChange(e.target.value)}
            className="text-xs font-semibold text-slate-800 bg-white border border-slate-200 rounded-lg pl-3 pr-8 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm cursor-pointer hover:border-slate-300 transition-colors"
          >
            {fields.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        {/* Dataset Dropdown */}
        <div className="flex flex-col">
          <label className="text-[11px] font-medium text-slate-500 mb-0.5" htmlFor="dataset-select">
            Dataset
          </label>
          <select
            id="dataset-select"
            value={selectedDataset}
            onChange={(e) => onDatasetChange(e.target.value)}
            className="text-xs font-medium text-slate-800 bg-white border border-slate-200 rounded-lg pl-3 pr-8 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm cursor-pointer hover:border-slate-300 transition-colors"
          >
            {datasets.map((ds) => (
              <option key={ds} value={ds}>
                {ds}
              </option>
            ))}
          </select>
        </div>

        {/* User Profile Button */}
        <div className="relative group">
          <button
            aria-label="User Profile"
            onClick={onOpenProfile}
            type="button"
            className="mt-3.5 w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors focus:ring-2 focus:ring-blue-500"
            title="Lead Geoscientist: Dimas (RESERVAI Analytics)"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
