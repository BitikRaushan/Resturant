import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  Tooltip,
  Legend
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 15000 },
  { month: "Mar", revenue: 18000 },
  { month: "Apr", revenue: 22000 },
  { month: "May", revenue: 26000 },
  { month: "Jun", revenue: 31000 }
];

const productData = [
  { name: "Laptop", sales: 420 },
  { name: "Phone", sales: 680 },
  { name: "Tablet", sales: 300 },
  { name: "Watch", sales: 250 }
];

const regionData = [
  { name: "North", value: 35 },
  { name: "South", value: 25 },
  { name: "East", value: 20 },
  { name: "West", value: 20 }
];

const COLORS = [
  "#00F0FF",
  "#00C8FF",
  "#AB00FF",
  "#4ADE80"
];

export default function VisualizationPanel() {
  return (
    <div className="space-y-6">

      {/* Row 1 */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Revenue Trend */}
        <div className="glass-panel rounded-xl p-5">
          <h2 className="text-cyan-300 font-bold mb-4">
            Revenue Trend
          </h2>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueData}>
              <XAxis dataKey="month" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#00F0FF"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Product Sales */}
        <div className="glass-panel rounded-xl p-5">
          <h2 className="text-cyan-300 font-bold mb-4">
            Top Product Sales
          </h2>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={productData}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="sales"
                fill="#00F0FF"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Region Distribution */}
        <div className="glass-panel rounded-xl p-5">
          <h2 className="text-cyan-300 font-bold mb-4">
            Revenue by Region
          </h2>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={regionData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label
              >
                {regionData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* AI Summary Card */}
        <div className="glass-panel rounded-xl p-5">
          <h2 className="text-cyan-300 font-bold mb-4">
            AI Dashboard Summary
          </h2>

          <div className="space-y-4 text-white/80">

            <div className="p-3 rounded-lg bg-white/5">
              📈 Revenue Growth: +14%
            </div>

            <div className="p-3 rounded-lg bg-white/5">
              🏆 Best Product: Smartphone
            </div>

            <div className="p-3 rounded-lg bg-white/5">
              🌍 Top Region: North Zone
            </div>

            <div className="p-3 rounded-lg bg-white/5">
              🔮 Forecast: +8% next month
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}