import React from 'react';
import { motion } from 'framer-motion';
import { RiUserShieldLine, RiLineChartLine, RiShieldKeyholeLine, RiLogoutBoxRLine } from 'react-icons/ri';

const ProfilePage = ({ user, onLogout }) => {
  if (!user) return null;

  const stats = [
    { label: 'Total Compiled AST Queries', value: 148, color: 'text-neon-cyan' },
    { label: 'Successful Valid Execution', value: 142, color: 'text-emerald-400' },
    { label: 'Failed Syntax Anomalies', value: 6, color: 'text-rose-500' },
    { label: 'Semantic Accuracy Score', value: '96.2%', color: 'text-neon-purple' },
    { label: 'Schema Mapped Clusters', value: 14, color: 'text-amber-400' }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 mt-12 space-y-8">
      {/* User Information Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel-cyan border border-neon-cyan/20 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-center"
      >
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-neon-cyan via-space-deep to-neon-purple p-0.5 shadow-[0_0_20px_rgba(0,240,255,0.3)]">
          <div className="w-full h-full bg-space-dark rounded-full flex items-center justify-center text-3xl text-white font-display font-black uppercase">
            {user.name.slice(0, 2)}
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left space-y-1">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <h2 className="font-display font-black text-2xl text-theme-text tracking-wide uppercase">{user.name}</h2>
            <span className="px-2.5 py-0.5 bg-neon-purple/20 border border-neon-purple/40 text-[9px] font-mono font-bold text-neon-purple rounded-full uppercase tracking-widest animate-pulse">
              {user.role}
            </span>
          </div>
          <p className="font-mono text-xs text-theme-muted">{user.email}</p>
          <div className="pt-2 text-[10px] font-mono text-theme-dim uppercase tracking-wider">
            Vector Operationalization Token Init: <span className="text-theme-muted">{user.joined}</span>
          </div>
        </div>
      </motion.div>

      {/* Statistics Section Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((st, i) => (
          <motion.div
            key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-panel p-5 rounded-xl border border-theme-text/5 flex flex-col justify-between"
          >
            <span className="font-mono text-[9px] text-theme-dim uppercase tracking-wider block mb-2">{st.label}</span>
            <div className={`font-display font-black text-3xl tracking-tight ${st.color}`}>{st.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Profile System Actions */}
      <div className="glass-panel border border-theme-text/5 rounded-2xl p-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-3">
          <RiLineChartLine className="text-xl text-neon-cyan" />
          <span className="font-mono text-xs text-theme-muted uppercase tracking-wider">System Operational Node Maintenance Controls</span>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-theme-text/5 hover:bg-neon-cyan/10 border border-theme-text/10 text-xs font-mono rounded-lg transition-all text-theme-text">
            Update Parameters
          </button>
          <button className="px-4 py-2 bg-theme-text/5 hover:bg-neon-purple/10 border border-theme-text/10 text-xs font-mono rounded-lg transition-all text-theme-text">
            Cycle Matrix Key
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/25 text-xs font-mono text-red-400 rounded-lg transition-all cursor-pointer"
          >
            <RiLogoutBoxRLine />
            <span>Terminate Operational Session</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;