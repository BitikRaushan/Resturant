
import React from "react";

const mockResponses = {
  SQL: {
    title: "SQL Query Result",
    content: `SELECT *
FROM users
WHERE country = 'India';`,
  },

  Excel: {
    title: "Excel Analysis",
    content: `import pandas as pd

df = pd.read_excel("sales.xlsx")

print(df.describe())
print(df.isnull().sum())`,
  },

  "Power BI": {
    title: "DAX Measure",
    content: `Total Revenue =
SUM(Sales[Revenue])

Revenue Growth % =
DIVIDE(
    [Total Revenue] -
    [Previous Revenue],
    [Previous Revenue]
)`,
  },

  Visualization: {
    title: "Visualization Script",
    content: `import seaborn as sns
import matplotlib.pyplot as plt

sns.lineplot(
    data=df,
    x="Month",
    y="Revenue"
)

plt.show()`,
  },

  Insights: {
    title: "Business Insights",
    content: `📈 Revenue increased by 14%

🏆 Top Region:
North Zone

👥 Highest Customer Segment:
Enterprise

⚠ Risk Detected:
March sales declined 8%

🔮 Forecast:
Expected growth +8% next month`,
  },
};

export default function InsightPanel({ mode }) {
  const data = mockResponses[mode] || mockResponses.SQL;

  return (
    <div className="glass-panel rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-cyan-300">
          {data.title}
        </h2>

        <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs">
          AI Generated
        </span>
      </div>

      <pre className="bg-black/30 rounded-lg p-4 overflow-x-auto text-sm text-white/80 whitespace-pre-wrap font-mono">
        {data.content}
      </pre>
    </div>
  );
}