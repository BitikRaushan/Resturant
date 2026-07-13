import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiThumbUpLine, RiThumbDownLine, RiStarFill, RiSendPlane2Line } from 'react-icons/ri';

const QueryFeedback = ({ queryId, queryResult }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [showInaccurateWizard, setShowInaccurateWizard] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState('');

  const submitFeedbackPayload = (isPositive, metadata = {}) => {
    const feedbackRecord = {
      queryId,
      originalQuery: queryResult.query,
      generatedSql: queryResult.sql,
      isAccurate: isPositive,
      ratingScore: rating,
      anomalyType: selectedIssue || (isPositive ? 'none' : 'unspecified'),
      timestamp: Date.now()
    };

    // Commit telemetry directly into local ledger matrix arrays
    const existingFeedback = JSON.parse(localStorage.getItem('qb_telemetry_feedback') || '[]');
    localStorage.setItem('qb_telemetry_feedback', JSON.stringify([feedbackRecord, ...existingFeedback]));
    
    setFeedbackSubmitted(true);
    setShowInaccurateWizard(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="w-full max-w-3xl mx-auto mt-4 p-5 glass-panel rounded-xl border border-theme-text/5 bg-space-deep/30 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <h5 className="font-mono text-[10px] text-neon-cyan font-bold uppercase tracking-widest">TRANSLATION TELEMETRY FEEDBACK</h5>
          <p className="text-xs text-theme-muted font-sans">Rate the execution accuracy and syntax composition of this AST compiler generation pass.</p>
        </div>

        {!feedbackSubmitted ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => submitFeedbackPayload(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 hover:border-emerald-500/60 text-xs font-mono font-bold text-emerald-400 transition-all cursor-pointer"
            >
              <RiThumbUpLine /> Accurate
            </button>
            <button
              onClick={() => setShowInaccurateWizard(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 hover:border-rose-500/60 text-xs font-mono font-bold text-rose-400 transition-all cursor-pointer"
            >
              <RiThumbDownLine /> Inaccurate
            </button>
          </div>
        ) : (
          <span className="text-[10px] font-mono font-bold text-neon-purple tracking-widest uppercase bg-neon-purple/10 border border-neon-purple/20 px-3 py-1 rounded">
            METRIC LOGGED SUCCESS
          </span>
        )}
      </div>

      {/* Interactive 5-Star Telemetry Component */}
      <div className="flex items-center gap-2 pt-2 border-t border-theme-text/5">
        <span className="font-mono text-[9px] text-theme-dim uppercase tracking-wider mr-2">Inference Vector Weight:</span>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => setRating(star)}
              className="text-base transition-transform hover:scale-110 cursor-pointer"
            >
              <RiStarFill className={star <= (hoverRating || rating) ? 'text-amber-400' : 'text-theme-dim/30'} />
            </button>
          ))}
        </div>
      </div>

      {/* Discrepancy Classification Prompt Wizard Component */}
      <AnimatePresence>
        {showInaccurateWizard && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="pt-4 border-t border-theme-text/5 space-y-3"
          >
            <span className="block font-mono text-[9px] text-rose-400 uppercase tracking-widest">Identify Core Structural Execution Anomaly:</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['SQL Syntax Compiler Issue', 'Flawed Logical Insights', 'Incorrect Mapped Chart Matrix', 'Alternative Edge-case Deviation'].map((issue) => (
                <button
                  key={issue} type="button" onClick={() => setSelectedIssue(issue)}
                  className={`p-2.5 rounded-lg text-left font-sans text-xs transition-all ${
                    selectedIssue === issue ? 'bg-neon-purple/20 border border-neon-purple text-white' : 'bg-theme-input border border-theme-input-border text-theme-muted hover:border-theme-text/20'
                  }`}
                >
                  {issue}
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => submitFeedbackPayload(false)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-neon-purple to-indigo-600 font-display font-bold text-xs text-white shadow-md cursor-pointer"
              >
                <RiSendPlane2Line /> Commit Anomaly Record
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default QueryFeedback;