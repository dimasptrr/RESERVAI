import React, { useState } from 'react';
import { Activity, Download, Filter, Search, CheckCircle, AlertTriangle, ArrowUpDown } from 'lucide-react';

export default function WellAnalysisView({ wells = [], onSelectWell, fieldName = "Donggi" }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState('ALL');

  const filteredWells = wells.filter((well) => {
    const matchesSearch =
      well.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      well.mainLithofacies.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = filterRisk === 'ALL' || well.h2sRiskLevel.toUpperCase() === filterRisk;
    return matchesSearch && matchesRisk;
  });

  const handleExportCSV = () => {
    const headers = ["Well ID,Field,Depth (m),Reservoir Zone,Lithofacies,Potential Prob,H2S (ppm),H2S Risk,Status\n"];
    const rows = filteredWells.map(w => 
      `"${w.name}","${w.field}",${w.tdDepth},"${w.reservoirZone}","${w.mainLithofacies}",${w.potentialProb},${w.h2sPpm},"${w.h2sRiskLevel}","${w.status}"`
    );
    const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Pertamina_EP_${fieldName}_Well_Analysis.csv`;
    a.click();
  };

  return (
    <div className="flex-1 p-5 space-y-4">
      {/* Page Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" />
            Well Petrophysical &amp; Risk Comparative Analysis ({fieldName} Field)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Cross-well correlation, reservoir quality metrics, and H₂S toxicity screening
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-[200px] max-w-sm">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by well name or lithofacies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs border-0 focus:ring-0 text-slate-800 placeholder-slate-400 bg-transparent p-0"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs text-slate-500 font-medium">Risk Filter:</span>
          {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((risk) => (
            <button
              key={risk}
              onClick={() => setFilterRisk(risk)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                filterRisk === risk
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {risk}
            </button>
          ))}
        </div>
      </div>

      {/* Wells Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-700 font-bold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Well Name</th>
                <th className="py-3 px-4">TD Depth</th>
                <th className="py-3 px-4">Reservoir Interval</th>
                <th className="py-3 px-4">Lithofacies</th>
                <th className="py-3 px-4">Reservoir Potential</th>
                <th className="py-3 px-4">H₂S Risk Level</th>
                <th className="py-3 px-4">Estimated H₂S</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredWells.map((well) => (
                <tr key={well.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900 flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: well.riskColor }}
                    ></span>
                    {well.name}
                  </td>
                  <td className="py-3 px-4 text-slate-600 font-mono">{well.tdDepth} m</td>
                  <td className="py-3 px-4 font-mono">{well.reservoirZone}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 text-[11px]">
                      {well.mainLithofacies}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <div className="w-16 bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-blue-600 h-full rounded-full"
                          style={{ width: `${well.potentialProb * 100}%` }}
                        ></div>
                      </div>
                      <span className="font-semibold text-slate-900">{well.potentialProb}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className="px-2 py-0.5 rounded font-semibold text-[11px] inline-flex items-center gap-1"
                      style={{
                        backgroundColor: `${well.riskColor}15`,
                        color: well.riskColor
                      }}
                    >
                      {well.h2sRiskLevel === 'High' ? (
                        <AlertTriangle className="w-3 h-3" />
                      ) : (
                        <CheckCircle className="w-3 h-3" />
                      )}
                      {well.h2sRiskLevel} Risk
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold" style={{ color: well.riskColor }}>
                    {well.h2sPpm} ppm
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onSelectWell(well.id)}
                      className="text-blue-600 hover:text-blue-800 font-semibold text-xs hover:underline"
                    >
                      Inspect Map &rarr;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
