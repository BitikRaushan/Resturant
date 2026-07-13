import React from 'react';

export default function FileUploader() {
  return (
    <div className="glass-panel rounded-xl p-5 mb-6 border-dashed border-2 border-cyan-500/20">

      <h3 className="text-cyan-300 font-bold mb-4">
        Connected Data Sources
      </h3>

      {/* Hidden file picker */}
      <input
        type="file"
        className="hidden"
        id="upload"
        accept=".csv,.xlsx,.xls,.pbix"
      />

      {/* Upload Button */}
      <label
        htmlFor="upload"
        className="block text-center p-3 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 cursor-pointer hover:bg-cyan-500/20 transition"
      >
        📤 Upload Dataset
      </label>

      <div className="space-y-3 mt-4">

        <div className="p-3 rounded-lg bg-white/5">
          📊 sales_2025.xlsx
        </div>

        <div className="p-3 rounded-lg bg-white/5">
          📄 customers.csv
        </div>

        <div className="p-3 rounded-lg bg-white/5">
          📈 revenue_dashboard.pbix
        </div>

        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
          🟢 MySQL Production DB
        </div>

      </div>

    </div>
  );
}