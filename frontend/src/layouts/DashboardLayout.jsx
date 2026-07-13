import React from 'react';
import { LucideRadio, LucideUser, LucideChevronDown } from 'lucide-react';

export default function DashboardLayout({ children, sidebar }) {
  return (
    <div className="flex h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar Layout Injection */}
      {sidebar}

      {/* Main Panel Content Feed */}
      <div className="flex-1 flex flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/50 via-slate-950 to-slate-950">
        
        {/* Shared Application Context Topbar Navbar */}
        <header className="h-16 border-b border-slate-800/60 glass-panel px-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2 px-2.5 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-medium tracking-wide">Connected</span>
            </div>
            <div className="text-slate-400 flex items-center gap-1.5">
              <span>Cluster:</span>
              <button className="text-slate-200 font-semibold hover:text-indigo-400 transition-colors flex items-center gap-0.5">
                production_analytics_db <LucideChevronDown className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium text-slate-200">Dev Core Account</p>
              <p className="text-[10px] text-slate-500 font-mono">dev_admin@querybridge.ai</p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 p-[1px]">
              <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer">
                <LucideUser className="w-4 h-4" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Box Dynamic Injection */}
        <main className="flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}