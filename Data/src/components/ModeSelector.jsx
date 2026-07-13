import React from "react";

const modes = [
  "SQL",
  "Excel",
  "Power BI",
  "Visualization",
  "Insights",
];

export default function ModeSelector({ mode, setMode }) {
  return (
    <div className="glass-panel rounded-xl p-4">
      <h3 className="text-cyan-300 mb-3 font-bold">
        Workspaces
      </h3>

      <div className="space-y-2">
        {modes.map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`w-full p-3 rounded-lg transition ${
              mode === m
                ? "bg-cyan-500/20 border border-cyan-400"
                : "bg-white/5"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}