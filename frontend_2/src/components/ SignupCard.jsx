import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RiUserSharedLine, RiMailLine, RiLockLine, RiUserLine } from 'react-icons/ri';

const SignupCard = ({ onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Encryption mismatch: Passwords do not align.");
      return;
    }
    alert("Account provision request recorded. Please switch to authentication portal.");
    onSwitchToLogin();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md mx-auto mt-12 p-8 glass-panel rounded-2xl border border-theme-text/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="text-center mb-6">
        <RiUserSharedLine className="text-4xl text-neon-purple mx-auto mb-2 drop-shadow-[0_0_8px_#ab00ff]" />
        <h3 className="font-display font-black text-2xl text-theme-text tracking-wide uppercase">PROVISION OPERATOR</h3>
        <p className="font-mono text-[10px] text-theme-dim uppercase tracking-widest mt-1">Register secondary system terminal key</p>
      </div>

      <form onSubmit={handleSignup} className="space-y-4">
        <div>
          <label className="block font-mono text-[10px] text-theme-muted uppercase tracking-wider mb-1">Full Identity Signature</label>
          <div className="relative">
            <RiUserLine className="absolute left-3 top-3.5 text-theme-dim text-base" />
            <input
              type="text" required value={name} onChange={(e) => setName(e.target.value)}
              className="w-full bg-theme-input border border-theme-input-border focus:border-neon-purple/50 text-theme-text font-sans rounded-xl py-3 left-icon pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-neon-purple/30 transition-all duration-300"
              placeholder="Commander Ada Lovelace"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[10px] text-theme-muted uppercase tracking-wider mb-1">System Communications Email</label>
          <div className="relative">
            <RiMailLine className="absolute left-3 top-3.5 text-theme-dim text-base" />
            <input
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-theme-input border border-theme-input-border focus:border-neon-purple/50 text-theme-text font-sans rounded-xl py-3 left-icon pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-neon-purple/30 transition-all duration-300"
              placeholder="ada@engine.io"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[10px] text-theme-muted uppercase tracking-wider mb-1">Access Encryption Key</label>
          <div className="relative">
            <RiLockLine className="absolute left-3 top-3.5 text-theme-dim text-base" />
            <input
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-theme-input border border-theme-input-border focus:border-neon-purple/50 text-theme-text font-mono rounded-xl py-3 left-icon pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-neon-purple/30 transition-all duration-300"
              placeholder="••••••••"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[10px] text-theme-muted uppercase tracking-wider mb-1">Verify Key Match</label>
          <div className="relative">
            <RiLockLine className="absolute left-3 top-3.5 text-theme-dim text-base" />
            <input
              type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full bg-theme-input border border-theme-input-border focus:border-neon-purple/50 text-theme-text font-mono rounded-xl py-3 left-icon pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-neon-purple/30 transition-all duration-300"
              placeholder="••••••••"
            />
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
          className="w-full mt-3 bg-gradient-to-r from-neon-purple to-pink-600 text-white font-display font-bold text-sm py-3 rounded-xl shadow-[0_0_15px_rgba(171,0,255,0.25)] hover:shadow-[0_0_25px_rgba(171,0,255,0.5)] transition-all duration-300 cursor-pointer"
        >
          ALLOCATE RUNTIME PERMISSIONS
        </motion.button>
      </form>

      <div className="mt-5 border-t border-theme-text/5 pt-4 text-center font-mono text-xs text-theme-dim">
        Already mapping identities?{' '}
        <button onClick={onSwitchToLogin} className="text-neon-cyan font-bold hover:underline ml-1">
          Authorize Portal Stream
        </button>
      </div>
    </motion.div>
  );
};

export default SignupCard;