import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RiPieChartLine, RiHashtag, RiShieldCheckLine, RiAlertLine } from 'react-icons/ri';

const FeedbackAnalytics = () => {
  const [telemetry, setTelemetry] = useState([]);

  useEffect(() => {
    const logs = JSON.parse(localStorage.getItem('qb_telemetry_feedback') || '[]');
    setTelemetry(logs);
  }, []);

  // Compute stats metrics dynamically over actual feedback data loops
  const totalRated = telemetry.length;
  const accurateCount = telemetry.filter(t => t.isAccurate).length;
  const inaccurateCount = totalRated - accurateCount;
  const avgStars = totalRated ? (telemetry.reduce((acc, c) => acc + c.ratingScore, 0) / totalRated).toFixed(1) : '0.0';
  const compliancePct = totalRated ? ((accurateCount / totalRated) * 100).toFixed(1) : '100.0';

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-10">
      <div className="border-b border-theme-text/5 pb-4">
        <h2 className="font-display font-black text-3xl text-theme-text tracking-wide uppercase">AI CORE TELEMETRY TELEMETRY</h2>
        <p className="text-xs font-mono text-theme-dim uppercase tracking-wider mt-1">Reinforcement learning state analytics matrix</p>
      </div>

      {/* Dynamic Summary Micro Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-xl border border-theme-text/5">
          <span className="font-mono text-[9px] text-theme-dim uppercase tracking-wider block mb-1">Total Mapped Telemetry Points</span>
          <div className="font-display font-black text-3xl text-neon-cyan">{totalRated}</div>
        </div>
        <div className="glass-panel p-5 rounded-xl border border-theme-text/5">
          <span className="font-mono text-[9px] text-theme-dim uppercase tracking-wider block mb-1">Normalized Mean Star Rating</span>
          <div className="font-display font-black text-3xl text-amber-400">{avgStars} / 5.0</div>
        </div>
        <div className="glass-panel p-5 rounded-xl border border-theme-text/5">
          <span className="font-mono text-[9px] text-theme-dim uppercase tracking-wider block mb-1">Positive Compiler Alignment %</span>
          <div className="font-display font-black text-3xl text-emerald-400">{compliancePct}%</div>
        </div>
        <div className="glass-panel p-5 rounded-xl border border-theme-text/5">
          <span className="font-mono text-[9px] text-theme-dim uppercase tracking-wider block mb-1">Identified Divergence Errors</span>
          <div className="font-display font-black text-3xl text-rose-500">{inaccurateCount}</div>
        </div>
      </div>

      {/* Architectural Telemetry Breakdown Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-xl border border-theme-text/5 p-6 space-y-4">
          <div className="flex items-center gap-2 font-display font-bold text-sm text-theme-text uppercase tracking-wide">
            <RiPieChartLine className="text-neon-cyan" /> Anomaly Category Distribution Frequency
          </div>
          
          <div className="space-y-3 pt-2">
            {[
              { label: 'SQL Syntax Compiler Issue', count: telemetry.filter(t => t.anomalyType.includes('Compiler')).length, color: 'bg-neon-cyan' },
              { label: 'Flawed Logical Insights', count: telemetry.filter(t => t.anomalyType.includes('Logical')).length, color: 'bg-neon-purple' },
              { label: 'Incorrect Mapped Chart Matrix', count: telemetry.filter(t => t.anomalyType.includes('Chart')).length, color: 'bg-amber-400' },
              { label: 'Alternative Edge-case Deviation', count: telemetry.filter(t => t.anomalyType.includes('Edge-case')).length, color: 'bg-rose-500' }
            ].map((cat, idx) => {
              const share = totalRated ? ((cat.count / totalRated) * 100).toFixed(0) : 0;
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between font-mono text-xs text-theme-muted">
                    <span>{cat.label}</span>
                    <span>{cat.count} samples ({share}%)</span>
                  </div>
                  <div className="w-full h-1.5 bg-theme-text/5 rounded-full overflow-hidden">
                    <div className={`h-full ${cat.color}`} style={{ width: `${share}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-panel rounded-xl border border-theme-text/5 p-6 space-y-4">
          <div className="flex items-center gap-2 font-display font-bold text-sm text-theme-text uppercase tracking-wide">
            <RiHashtag className="text-neon-purple" /> Active Telemetry Status
          </div>
          <div className="text-xs text-theme-muted font-sans leading-relaxed space-y-2">
            <p>The feedback vector data logs are synchronized inside active application storage schemas.</p>
            <div className="p-3 bg-[#02000c]/85 border border-white/5 rounded-lg font-mono text-[10px] text-theme-dim space-y-1">
              <div>[RLHF] MATRIX OVERRIDE: ACTIVE</div>
              <div>[WEIGHTS] AUTO_TUNE: READY</div>
              <div>[SYNC] ENDPOINT: Sim_Quantum</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackAnalytics;