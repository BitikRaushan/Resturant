import React, { useState } from "react";

import KPISection from "../components/KPISection";
import ModeSelector from "../components/ModeSelector";
import FileUploader from "../components/FileUploader";
import VisualizationPanel from "../components/VisualizationPanel";
import InsightPanel from "../components/InsightPanel";
import InputBox from "../components/InputBox";
import ResponsePanel from "../components/ResponsePanel";

export default function Home({ prompt, setPrompt }) {
  const [mode, setMode] = useState("SQL");

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-7xl font-bold text-cyan-300">
          DataBridge AI
        </h1>

        <p className="text-white/60 mt-4 text-lg">
          SQL • Excel • Power BI • Visualization • Insights
        </p>
      </div>

      <KPISection />

      <div className="grid lg:grid-cols-4 gap-6 mt-8">

        {/* Left Sidebar */}
        <div className="space-y-6">

          <ModeSelector mode={mode} setMode={setMode} />

          <FileUploader />

          <div className="glass-panel rounded-xl p-4">
            <h3 className="font-bold mb-3 text-cyan-300">
              AI Capabilities
            </h3>

            <ul className="space-y-2 text-sm text-white/70">
              <li>✓ SQL Databases</li>
              <li>✓ Excel Analysis</li>
              <li>✓ CSV Files</li>
              <li>✓ Power BI</li>
              <li>✓ Pandas</li>
              <li>✓ Matplotlib</li>
              <li>✓ Seaborn</li>
              <li>✓ Business Insights</li>
            </ul>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="lg:col-span-3 space-y-6">

          <div className="glass-panel rounded-xl p-6">

            <h2 className="text-xl font-bold text-cyan-300 mb-4">
              {mode} Workspace
            </h2>
            <p className="text-white/50 text-sm mb-4">
                {mode === "SQL" && "Generate SQL queries from natural language"}
                {mode === "Excel" && "Analyze spreadsheets using AI"}
                {mode === "Power BI" && "Generate DAX and dashboard insights"}
                {mode === "Visualization" && "Create charts and graphs"}
                {mode === "Insights" && "Business intelligence and forecasting"}
                </p>

            {/* <InputBox
              value={prompt}
              onChange={setPrompt}
              onSubmit={() => {}}
            /> */}
            <InputBox
                mode={mode}
                value={prompt}
                onChange={setPrompt}
                onSubmit={() => {}}
                />
                

               

          </div>
          <ResponsePanel mode={mode} />
          <InsightPanel mode={mode} />

          <VisualizationPanel mode={mode} />

          

        </div>
      </div>
    </div>
  );
}