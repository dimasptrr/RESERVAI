import React from 'react';
import { LayoutDashboard, Activity, AlertTriangle, FileText } from 'lucide-react';
import ReservaiLogo from './ReservaiLogo';

export default function Sidebar({ activeNav, setActiveNav }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'well-analysis', label: 'Well Analysis', icon: Activity },
    { id: 'h2s-screening', label: 'H₂S Screening', icon: AlertTriangle },
    { id: 'report', label: 'Report', icon: FileText },
  ];

  return (
    <aside
      className="w-60 bg-[#0B1B36] text-white flex flex-col justify-between shrink-0 relative overflow-hidden select-none transition-all duration-300"
      data-purpose="main-sidebar"
    >
      {/* Top Brand & Navigation */}
      <div className="p-5 z-10">
        {/* RESERVAI Brand Logo */}
        <div className="mb-8 px-0.5">
          <ReservaiLogo size={36} variant="light" showTagline={true} />
        </div>

        {/* Navigation Links */}
        <nav aria-label="Primary Navigation" className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
                  isActive
                    ? 'font-semibold bg-gradient-to-r from-[#3B82F6] to-[#2563EB] text-white shadow-md shadow-blue-900/30'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Subtle Drilling Rig Silhouette at Bottom */}
      <div className="w-full pointer-events-none opacity-20 mt-auto">
        <svg className="w-full h-auto" fill="none" viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 110 Q60 95 120 105 T240 100 L240 130 L0 130 Z" fill="#1E3A5F"></path>
          <path d="M95 105 L108 25 L116 25 L129 105 Z" fill="none" stroke="#64748B" strokeWidth="2"></path>
          <line stroke="#64748B" strokeWidth="1.5" x1="100" x2="124" y1="80" y2="80"></line>
          <line stroke="#64748B" strokeWidth="1.5" x1="103" x2="121" y1="60" y2="60"></line>
          <line stroke="#64748B" strokeWidth="1.5" x1="106" x2="118" y1="42" y2="42"></line>
          <line stroke="#64748B" strokeWidth="1" x1="100" x2="121" y1="80" y2="60"></line>
          <line stroke="#64748B" strokeWidth="1" x1="124" x2="103" y1="80" y2="60"></line>
          <line stroke="#64748B" strokeWidth="1" x1="103" x2="118" y1="60" y2="42"></line>
          <line stroke="#64748B" strokeWidth="1" x1="121" x2="106" y1="60" y2="42"></line>
          <rect fill="#64748B" height="7" width="12" x="106" y="18"></rect>
          <rect fill="#334155" height="10" width="32" x="65" y="96"></rect>
          <rect fill="#334155" height="14" width="40" x="132" y="92"></rect>
        </svg>
      </div>
    </aside>
  );
}
