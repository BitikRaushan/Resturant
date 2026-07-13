import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RiMailLine, RiLockLine, RiShieldUserLine } from 'react-icons/ri';

const LoginCard = ({ onLoginSuccess, onSwitchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onLoginSuccess({
      name: email.split('@')[0],
      email: email,
      role: 'Core Systems Operator',
      joined: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md mx-auto mt-16 p-8 glass-panel rounded-2xl border border-theme-text/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
    >
      <div className="text-center mb-8">
        <RiShieldUserLine className="text-4xl text-neon-cyan mx-auto mb-2 drop-shadow-[0_0_8px_#00f0ff]" />
        <h3 className="font-display font-black text-2xl text-theme-text tracking-wide uppercase">TERMINAL RE-AUTH</h3>
        <p className="font-mono text-[10px] text-theme-dim uppercase tracking-widest mt-1">Access secure semantic schema node</p>
      </div>

      <form onSubmit={handleFormSubmit} className="space-y-5">
        <div>
          <label className="block font-mono text-[10px] text-theme-muted uppercase tracking-wider mb-2">Operator Email</label>
          <div className="relative">
            <RiMailLine className="absolute left-3 top-3.5 text-theme-dim text-base" />
            <input
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-theme-input border border-theme-input-border focus:border-neon-cyan/50 text-theme-text font-sans rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-neon-cyan/30 transition-all duration-300"
              placeholder="operator@querybridge.io"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[10px] text-theme-muted uppercase tracking-wider mb-2">Access Keyphrase</label>
          <div className="relative">
            <RiLockLine className="absolute left-3 top-3.5 text-theme-dim text-base" />
            <input
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-theme-input border border-theme-input-border focus:border-neon-cyan/50 text-theme-text font-mono rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-neon-cyan/30 transition-all duration-300"
              placeholder="••••••••"
            />
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[11px] text-theme-muted">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="rounded border-theme-input-border bg-theme-input text-neon-cyan focus:ring-0 accent-neon-cyan" />
            <span>Keep session active</span>
          </label>
          <a href="#forgot" className="text-neon-cyan/85 hover:text-neon-cyan hover:underline transition-all">Reset Vector?</a>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
          className="w-full mt-2 bg-gradient-to-r from-neon-cyan to-neon-blue text-black font-display font-bold text-sm py-3 rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.25)] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] transition-all duration-300 cursor-pointer"
        >
          EXECUTE IDENTITY BIND
        </motion.button>
      </form>

      <div className="mt-6 border-t border-theme-text/5 pt-4 text-center font-mono text-xs text-theme-dim">
        New to this interface?{' '}
        <button onClick={onSwitchToSignup} className="text-neon-purple font-bold hover:underline ml-1">
          Provision Node Account
        </button>
      </div>
    </motion.div>
  );
};

export default LoginCard;