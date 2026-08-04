import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function ChartCard({
  title,
  data,
}) {
  return (
    <div
      className="
        bg-surface
        border
        border-border-custom
        rounded-2xl
        p-6
        shadow-sm
        text-left
      "
    >
      <h2 className="text-lg font-bold text-text-primary mb-6">
        {title}
      </h2>

      <ResponsiveContainer
        width="100%"
        height={360}
      >
        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />

          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />

          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />

          <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />

          <Line
            type="monotone"
            dataKey="waste"
            stroke="#10b981"
            strokeWidth={3}
            dot={{ stroke: '#10b981', strokeWidth: 2, r: 4, fill: '#fff' }}
            activeDot={{ r: 6, strokeWidth: 0, fill: '#10b981' }}
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartCard;