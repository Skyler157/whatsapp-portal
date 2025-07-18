import {
  LineChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "10 Jul", newCustomers: 0, revenue: 0 },
  { date: "12 Jul", newCustomers: 10, revenue: 0 },
  { date: "13 Jul", newCustomers: 0, revenue: 20 },
  { date: "14 Jul", newCustomers: 2, revenue: 0 },
  { date: "15 Jul", newCustomers: 0, revenue: 0 },
];

const DashChart = () => {
  return (
    <div className="w-full h-[300px] p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="#e0e0e0" vertical={false} />
          <XAxis dataKey="date" />
          <YAxis axisLine={false} tickLine={false} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="newCustomers"
            stroke="#504992"
            name="New Customers"
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#228B22"
            name="Revenue"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DashChart;
