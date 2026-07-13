import React from "react";

const RESPONSES = {
  SQL: `SELECT u.name, u.email
FROM users u
WHERE state = 'California'
ORDER BY created_at DESC;`,

  Excel: `import pandas as pd

df = pd.read_excel("sales.xlsx")

missing_values = df.isnull().sum()

print(missing_values)

# Missing values found:
# Revenue: 12
# Customer_ID: 3`,

  "Power BI": `Total Revenue =
SUM(Sales[Revenue])

Revenue Growth % =
DIVIDE(
  [Total Revenue] -
  [Previous Revenue],
  [Previous Revenue]
)`,

  Visualization: `import seaborn as sns
import matplotlib.pyplot as plt

sns.lineplot(
    data=df,
    x="Month",
    y="Revenue"
)

plt.show()`,

  Insights: `📈 Revenue increased by 14%

🏆 Top Region:
North Zone

👥 Best Customer Segment:
Enterprise

⚠ Potential Risk:
March sales dropped by 8%

🔮 Forecast:
Expected growth +8% next month`
};

export default function ResponsePanel({ mode }) {
  return (
    <div className="glass-panel rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-cyan-300 font-bold text-xl">
          AI Response
        </h2>

        <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-xs">
          Mock Output
        </span>
      </div>

      <pre className="bg-black/30 rounded-lg p-4 overflow-x-auto whitespace-pre-wrap text-sm text-white/80 font-mono">
        {RESPONSES[mode]}
      </pre>
    </div>
  );
}