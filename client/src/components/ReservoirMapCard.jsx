import React, { useState } from 'react';
import { Layers, ZoomIn, ZoomOut, RotateCcw, Info, Compass } from 'lucide-react';

export default function ReservoirMapCard({
  wells = [],
  selectedWellId,
  onSelectWell,
  crossSectionLine,
  fieldName = "Donggi"
}) {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showCrossSectionLine, setShowCrossSectionLine] = useState(true);
  const [hoveredWell, setHoveredWell] = useState(null);
  const [showInfoModal, setShowInfoModal] = useState(false);

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.25, 2.2));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.25, 0.75));
  const handleResetZoom = () => setZoomLevel(1);

  return (
    <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 relative" data-purpose="reservoir-map-card">
      {/* Card Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 3L8 21h8L12 3zM9.5 14h5M10.5 9h3" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
          <h2 className="text-sm font-bold text-slate-900">Reservoir &amp; H₂S Risk Map ({fieldName} Field)</h2>
          <button
            aria-label="Map Information"
            onClick={() => setShowInfoModal(!showInfoModal)}
            className="text-slate-400 hover:text-blue-600 transition-colors"
            type="button"
            title="Geological Risk Model Info"
          >
            <Info className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quick status pill */}
        <span className="text-[11px] text-slate-500 font-medium hidden sm:inline-block">
          Click any well marker to inspect logs &amp; H₂S profile
        </span>
      </div>

      {/* Info Modal / Tooltip */}
      {showInfoModal && (
        <div className="mb-3 p-3 bg-blue-50/90 border border-blue-200 rounded-lg text-xs text-blue-900 flex justify-between items-start animate-fadeIn">
          <div>
            <p className="font-semibold text-blue-950">Banggai Basin TSR &amp; Reservoir Model:</p>
            <p className="mt-0.5 text-blue-800">
              Thermochemical Sulfate Reduction (TSR) in deep carbonate/sandstone intervals generates significant H₂S concentrations (&gt;1,000 ppm) in the anticlinal apex. High reservoir potential correlates with clean porous sands.
            </p>
          </div>
          <button onClick={() => setShowInfoModal(false)} className="text-blue-500 hover:text-blue-800 font-bold ml-2">✕</button>
        </div>
      )}

      {/* Map + Legends Flex Container */}
      <div className="flex flex-col xl:flex-row gap-3.5">
        {/* Interactive SVG Geological Heatmap */}
        <div className="relative flex-1 rounded-xl overflow-hidden border border-slate-200 bg-[#274330] min-h-[300px] select-none">
          <div
            className="w-full h-full transition-transform duration-300 ease-out origin-center"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            <svg
              className="w-full h-full object-cover block cursor-grab active:cursor-grabbing"
              preserveAspectRatio="xMidYMid slice"
              viewBox="0 0 640 360"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Terrain & Heatmap Gradients */}
                <radialGradient cx="50%" cy="50%" id="terrain-glow" r="60%">
                  <stop offset="0%" stopColor="#3a5f42"></stop>
                  <stop offset="100%" stopColor="#1d3324"></stop>
                </radialGradient>
                <radialGradient cx="48%" cy="62%" id="h2s-hotspot" r="28%">
                  <stop offset="0%" stopColor="#DC2626" stopOpacity="0.95"></stop>
                  <stop offset="45%" stopColor="#F97316" stopOpacity="0.85"></stop>
                  <stop offset="80%" stopColor="#FACC15" stopOpacity="0.5"></stop>
                  <stop offset="100%" stopColor="#84CC16" stopOpacity="0"></stop>
                </radialGradient>
                <radialGradient cx="72%" cy="38%" id="secondary-hotspot" r="22%">
                  <stop offset="0%" stopColor="#FACC15" stopOpacity="0.85"></stop>
                  <stop offset="60%" stopColor="#84CC16" stopOpacity="0.5"></stop>
                  <stop offset="100%" stopColor="#22C55E" stopOpacity="0"></stop>
                </radialGradient>
              </defs>

              {/* Background Terrain */}
              <rect fill="url(#terrain-glow)" height="360" width="640"></rect>

              {/* Subtle Terrain Grid */}
              <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1">
                <line x1="128" x2="128" y1="0" y2="360"></line>
                <line x1="256" x2="256" y1="0" y2="360"></line>
                <line x1="384" x2="384" y1="0" y2="360"></line>
                <line x1="512" x2="512" y1="0" y2="360"></line>
                <line x1="0" x2="640" y1="90" y2="90"></line>
                <line x1="0" x2="640" y1="180" y2="180"></line>
                <line x1="0" x2="640" y1="270" y2="270"></line>
              </g>

              {/* Outer Field Boundary & Low Potential Green Zone */}
              <path
                d="M85,155 C95,95 140,45 215,35 C280,25 360,30 435,55 C505,75 565,115 575,180 C585,245 535,310 455,325 C375,340 270,335 190,315 C115,295 75,215 85,155 Z"
                fill="#16A34A"
                fillOpacity="0.72"
                stroke="#E2E8F0"
                strokeWidth="1.5"
              ></path>

              {/* Medium-Low Potential Lime Zone */}
              <path
                d="M125,165 C140,115 190,85 260,80 C335,75 415,85 480,115 C530,140 545,195 510,250 C475,295 390,310 300,300 C215,290 110,225 125,165 Z"
                fill="#84CC16"
                fillOpacity="0.75"
              ></path>

              {/* Medium Potential Yellow/Amber Zone */}
              <path
                d="M175,185 C195,145 250,125 315,125 C385,125 445,145 465,185 C485,225 435,275 355,280 C275,285 160,235 175,185 Z"
                fill="#FACC15"
                fillOpacity="0.82"
              ></path>

              {/* High Potential & H2S Risk Heatmap Overlays (Toggable) */}
              {showHeatmap && (
                <g className="transition-opacity duration-300">
                  <ellipse cx="305" cy="220" fill="url(#h2s-hotspot)" rx="145" ry="95"></ellipse>
                  <ellipse cx="455" cy="140" fill="url(#secondary-hotspot)" rx="110" ry="80"></ellipse>
                </g>
              )}

              {/* Cross-Section Line A - A' */}
              {showCrossSectionLine && (
                <g className="transition-opacity duration-300">
                  <line stroke="#FFFFFF" strokeDasharray="7 5" strokeWidth="2.5" x1="125" x2="520" y1="205" y2="270"></line>
                  <circle cx="112" cy="203" fill="#FFFFFF" r="11"></circle>
                  <text fill="#0F172A" fontSize="11" fontWeight="700" textAnchor="middle" x="112" y="207">
                    A
                  </text>
                  <circle cx="534" cy="272" fill="#FFFFFF" r="11"></circle>
                  <text fill="#0F172A" fontSize="11" fontWeight="700" textAnchor="middle" x="534" y="276">
                    A'
                  </text>
                </g>
              )}

              {/* Well Markers */}
              {wells.map((well) => {
                const isSelected = well.id === selectedWellId;
                const { x, y } = well.coordinates || { x: 100, y: 100 };

                return (
                  <g
                    key={well.id}
                    transform={`translate(${x}, ${y})`}
                    onClick={() => onSelectWell(well.id)}
                    onMouseEnter={() => setHoveredWell(well)}
                    onMouseLeave={() => setHoveredWell(null)}
                    className="cursor-pointer group"
                  >
                    {/* Pulsing selection aura */}
                    {isSelected && (
                      <circle
                        cx="0"
                        cy="0"
                        fill={well.riskColor}
                        fillOpacity="0.35"
                        r="16"
                        className="animate-ping"
                      ></circle>
                    )}

                    {/* Outer selected ring */}
                    {isSelected && (
                      <circle cx="0" cy="0" fill={well.riskColor} fillOpacity="0.25" r="13"></circle>
                    )}

                    {/* Well symbol point */}
                    <circle
                      cx="0"
                      cy="0"
                      fill={well.riskColor}
                      r={isSelected ? 8.5 : 7.5}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      className="transition-all group-hover:scale-125"
                    ></circle>

                    {/* Well Label Badge */}
                    <rect
                      fill="#0F172A"
                      fillOpacity={isSelected ? 0.95 : 0.85}
                      height="18"
                      rx="4"
                      width={well.name.length > 5 ? 54 : 46}
                      x={6}
                      y={isSelected ? -26 : -22}
                      stroke={isSelected ? '#60A5FA' : 'transparent'}
                      strokeWidth={isSelected ? 1.5 : 0}
                    ></rect>
                    <text
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="700"
                      textAnchor="middle"
                      x={well.name.length > 5 ? 33 : 29}
                      y={isSelected ? -13 : -9}
                    >
                      {well.name}
                    </text>
                  </g>
                );
              })}

              {/* North Arrow (Top Left) */}
              <g transform="translate(24, 24)">
                <text fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle" x="0" y="-6">
                  N
                </text>
                <path d="M0 0 L-5 14 L0 11 L5 14 Z" fill="#FFFFFF"></path>
              </g>

              {/* Scale Bar (Bottom Left) */}
              <g transform="translate(20, 332)">
                <text fill="#FFFFFF" fontSize="10" fontWeight="600" x="0" y="-6">
                  0
                </text>
                <text fill="#FFFFFF" fontSize="10" fontWeight="600" x="35" y="-6">
                  2.5
                </text>
                <text fill="#FFFFFF" fontSize="10" fontWeight="600" x="75" y="-6">
                  5
                </text>
                <text fill="#FFFFFF" fontSize="10" fontWeight="600" x="145" y="-6">
                  10 km
                </text>
                <line stroke="#FFFFFF" strokeWidth="2" x1="0" x2="150" y1="0" y2="0"></line>
                <line stroke="#FFFFFF" strokeWidth="2" x1="0" x2="0" y1="-4" y2="4"></line>
                <line stroke="#FFFFFF" strokeWidth="1.5" x1="40" x2="40" y1="-3" y2="3"></line>
                <line stroke="#FFFFFF" strokeWidth="1.5" x1="80" x2="80" y1="-3" y2="3"></line>
                <line stroke="#FFFFFF" strokeWidth="2" x1="150" x2="150" y1="-4" y2="4"></line>
              </g>
            </svg>
          </div>

          {/* Interactive Tooltip on Hover */}
          {hoveredWell && (
            <div className="absolute top-3 left-16 bg-slate-900/90 backdrop-blur-sm text-white px-3 py-2 rounded-lg text-xs shadow-xl border border-slate-700 pointer-events-none z-10 animate-fadeIn">
              <p className="font-bold text-blue-400">{hoveredWell.name} ({hoveredWell.field})</p>
              <p className="text-[11px] text-slate-300">Target: {hoveredWell.reservoirZone}</p>
              <p className="text-[11px] flex items-center gap-1.5 mt-0.5">
                <span>H₂S Risk:</span>
                <span className="font-semibold" style={{ color: hoveredWell.riskColor }}>
                  {hoveredWell.h2sDisplay}
                </span>
              </p>
              <p className="text-[10px] text-slate-400 mt-0.5">Click to view full logs &amp; prediction</p>
            </div>
          )}

          {/* Map Controls (Top Right) */}
          <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
            <div className="bg-white rounded-lg shadow-md border border-slate-200 flex flex-col divide-y divide-slate-200 overflow-hidden">
              <button
                aria-label="Zoom In"
                onClick={handleZoomIn}
                className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 font-bold text-base transition-colors"
                type="button"
                title="Zoom In"
              >
                +
              </button>
              <button
                aria-label="Zoom Out"
                onClick={handleZoomOut}
                className="w-8 h-8 flex items-center justify-center text-slate-700 hover:bg-slate-100 font-bold text-base transition-colors"
                type="button"
                title="Zoom Out"
              >
                −
              </button>
            </div>

            <button
              aria-label="Toggle Heatmap Layer"
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`w-8 h-8 rounded-lg shadow-md border flex items-center justify-center transition-colors ${
                showHeatmap
                  ? 'bg-blue-50 border-blue-300 text-blue-600'
                  : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
              }`}
              type="button"
              title="Toggle H2S Risk Heatmap Layer"
            >
              <Layers className="w-4 h-4" />
            </button>

            <button
              aria-label="Center Map"
              onClick={handleResetZoom}
              className="w-8 h-8 bg-white rounded-lg shadow-md border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors"
              type="button"
              title="Reset Zoom & Center"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Map Legends (Right Side) */}
        <div className="xl:w-56 flex flex-col gap-3 shrink-0">
          {/* Reservoir Potential Legend */}
          <div className="bg-slate-50/70 rounded-xl border border-slate-200 p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-bold text-slate-800">Reservoir Potential</h3>
              <Info className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded bg-[#F97316] shrink-0 shadow-sm"></span>
                <span>High (prob. ≥ 0.7)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded bg-[#FACC15] shrink-0 shadow-sm"></span>
                <span>Medium (0.4 – 0.7)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded bg-[#84CC16] shrink-0 shadow-sm"></span>
                <span>Low (&lt; 0.4)</span>
              </li>
            </ul>
          </div>

          {/* H2S Risk Legend */}
          <div className="bg-slate-50/70 rounded-xl border border-slate-200 p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-bold text-slate-800">H₂S Risk (Indicative)</h3>
              <Info className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded bg-[#EF4444] shrink-0 shadow-sm"></span>
                <span>High (≥ 1,000 ppm)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded bg-[#FACC15] shrink-0 shadow-sm"></span>
                <span>Medium (100 – 1,000 ppm)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded bg-[#16A34A] shrink-0 shadow-sm"></span>
                <span>Low (&lt; 100 ppm)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
