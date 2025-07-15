import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "26 Feb", inbound: 0, outbound: 0 },
  { date: "27 Feb", inbound: 3, outbound: 2 },
  { date: "28 Feb", inbound: 11, outbound: 8 },
  { date: "29 Feb", inbound: 1, outbound: 3 },
  { date: "01 Mar", inbound: 2, outbound: 0 },
  { date: "02 Mar", inbound: 0, outbound: 0 },
];

const DashChart = () => (
  <ResponsiveContainer width="90%" height={290}>
    <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line
        type="monotone"
        dataKey="inbound"
        stroke="#00C49F"
        strokeWidth={1}
        name="Inbound Chats"
      />
      <Line
        type="monotone"
        dataKey="outbound"
        stroke="#5857A1"
        strokeWidth={1}
        name="Outbound Chats"
      />
    </LineChart>
  </ResponsiveContainer>
);

export default DashChart;
