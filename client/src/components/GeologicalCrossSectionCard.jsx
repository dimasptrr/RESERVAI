import React from 'react';
import { AlertTriangle, Info } from 'lucide-react';

export default function GeologicalCrossSectionCard({
  wells = [],
  selectedWellId,
  onSelectWell
}) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-4" data-purpose="cross-section-card">
      {/* Card Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-slate-700" />
          <h2 className="text-sm font-bold text-slate-900">Geological Cross-Section (A – A')</h2>
          <button aria-label="Cross-Section Information" className="text-slate-400 hover:text-slate-600" type="button" title="Structural Cross-Section Details">
            <Info className="w-3.5 h-3.5" />
          </button>
        </div>
        <span className="text-[11px] text-slate-500 font-medium hidden sm:inline-block">
          Anticlinal Trap with Minahaki Sandstone Reservoir
        </span>
      </div>

      {/* Cross-Section SVG + Legend */}
      <div className="flex flex-col xl:flex-row gap-3.5 items-stretch">
        <div className="flex-1 min-w-0 bg-slate-50/50 rounded-xl border border-slate-200 p-2 overflow-x-auto">
          <svg className="w-full h-auto min-w-[500px]" viewBox="0 0 580 235" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient cx="50%" cy="50%" id="cross-section-h2s" r="50%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9"></stop>
                <stop offset="60%" stopColor="#F97316" stopOpacity="0.55"></stop>
                <stop offset="100%" stopColor="#FACC15" stopOpacity="0"></stop>
              </radialGradient>
            </defs>

            {/* Y-Axis Label */}
            <text fill="#334155" fontSize="11" fontWeight="600" textAnchor="middle" transform="rotate(-90 16,135)" x="16" y="135">
              Depth (m)
            </text>

            {/* Y-Axis Line & Ticks */}
            <line stroke="#0F172A" strokeWidth="1.5" x1="65" x2="65" y1="45" y2="215"></line>
            <g fill="#334155" fontSize="10" textAnchor="end">
              <line stroke="#0F172A" strokeWidth="1.5" x1="60" x2="65" y1="55" y2="55"></line>
              <text x="56" y="59">1,000</text>
              <line stroke="#0F172A" strokeWidth="1.5" x1="60" x2="65" y1="87" y2="87"></line>
              <text x="56" y="91">1,200</text>
              <line stroke="#0F172A" strokeWidth="1.5" x1="60" x2="65" y1="119" y2="119"></line>
              <text x="56" y="123">1,400</text>
              <line stroke="#0F172A" strokeWidth="1.5" x1="60" x2="65" y1="151" y2="151"></line>
              <text x="56" y="155">1,600</text>
              <line stroke="#0F172A" strokeWidth="1.5" x1="60" x2="65" y1="183" y2="183"></line>
              <text x="56" y="187">1,800</text>
              <line stroke="#0F172A" strokeWidth="1.5" x1="60" x2="65" y1="215" y2="215"></line>
              <text x="56" y="219">2,000</text>
            </g>

            {/* Section A - A' Labels */}
            <text fill="#0F172A" fontSize="12" fontWeight="700" x="72" y="38">
              A
            </text>
            <text fill="#0F172A" fontSize="12" fontWeight="700" x="548" y="38">
              A'
            </text>

            {/* Upper Shale / Non-Reservoir Layer */}
            <path d="M68,90 Q150,50 230,68 T355,60 T495,62 L545,65 L545,215 L68,215 Z" fill="#9CA3AF"></path>

            {/* Sandstone (Reservoir) Anticlinal Layer */}
            <path
              d="M68,125 Q150,82 230,108 T355,88 T495,95 L545,98 L545,132 L495,128 Q420,160 355,128 T230,148 T68,158 Z"
              fill="#FCD34D"
              stroke="#0F172A"
              strokeDasharray="3 3"
              strokeWidth="1.2"
            ></path>

            {/* H2S Risk Zone Glow inside Sandstone around WW-02 */}
            <ellipse cx="325" cy="112" fill="url(#cross-section-h2s)" rx="68" ry="22"></ellipse>

            {/* Lower Shale / Other Lithology Bedding Lines */}
            <path
              d="M68,185 Q160,155 245,180 T380,165 T545,175"
              fill="none"
              stroke="#6B7280"
              strokeDasharray="2 3"
              strokeWidth="1"
            ></path>

            {/* Wellbore Vertical Lines & Top Markers */}
            {wells.map((well) => {
              const isSelected = well.id === selectedWellId;
              const xPos = well.crossSectionX || 250;
              // Map TD depth (e.g. 1650m to pixels between y=35 and y=200)
              const bottomY = Math.min(210, Math.max(140, 35 + ((well.tdDepth - 1000) / 1000) * 160));

              return (
                <g
                  key={well.id}
                  transform={`translate(${xPos}, 0)`}
                  onClick={() => onSelectWell(well.id)}
                  className="cursor-pointer group"
                >
                  {/* Selection highlight beam */}
                  {isSelected && (
                    <rect
                      x="-14"
                      y="10"
                      width="28"
                      height={bottomY + 5}
                      fill="#3B82F6"
                      fillOpacity="0.15"
                      rx="4"
                    ></rect>
                  )}

                  <text
                    fill={isSelected ? '#1D4ED8' : '#0F172A'}
                    fontSize={isSelected ? "11" : "10"}
                    fontWeight="700"
                    textAnchor="middle"
                    x="0"
                    y="20"
                    className="transition-colors group-hover:fill-blue-600"
                  >
                    {well.name}
                  </text>
                  <circle
                    cx="0"
                    cy="30"
                    fill={well.riskColor}
                    r={isSelected ? 6 : 4.5}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    className="transition-all group-hover:scale-125"
                  ></circle>
                  <line
                    stroke={isSelected ? '#1D4ED8' : '#0F172A'}
                    strokeWidth={isSelected ? 2.5 : 1.4}
                    x1="0"
                    x2="0"
                    y1="35"
                    y2={bottomY}
                  ></line>

                  {/* Reservoir penetration indicator dot */}
                  <circle cx="0" cy="115" fill={well.riskColor} r="2.5"></circle>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Cross-Section Legend */}
        <div className="xl:w-56 bg-slate-50/70 rounded-xl border border-slate-200 p-3.5 shrink-0 flex flex-col justify-center">
          <h3 className="text-xs font-bold text-slate-800 mb-3">Legend (Cross-Section)</h3>
          <ul className="space-y-2.5 text-xs text-slate-700">
            <li className="flex items-center gap-2.5">
              <span className="w-5 h-3 rounded-sm bg-[#9CA3AF] shrink-0"></span>
              <span>Shale / Non-Reservoir</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-5 h-3 rounded-sm bg-[#FCD34D] shrink-0"></span>
              <span>Sandstone (Reservoir)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-5 h-3 rounded-sm bg-[#E5D5B5] border border-amber-200 shrink-0"></span>
              <span>Other Lithology</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-5 h-3 rounded-sm bg-[#FCA5A5] shrink-0"></span>
              <span>H₂S Risk Zone</span>
            </li>
            <li className="flex items-center gap-2.5">
              <span className="w-5 border-t-2 border-dashed border-slate-700 shrink-0"></span>
              <span>Formation Boundary</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
