import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Feb", value: 2000 },
  { name: "Mar", value: 4000 },
  { name: "Apr", value: 9000 },
];

export default function ChartCard() {
  return (
    <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#555" />
          <Tooltip />
          <Line dataKey="value" stroke="#22c55e" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
