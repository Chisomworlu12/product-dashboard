import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAllProducts } from "../hooks/useProducts";
import Spinner from "./ui/Spinner";

const BrandChart = () => {
  const { data, isLoading } = useAllProducts();

  if (isLoading) return <Spinner text="Loading chart..." />;

  // Count products per brand
  const brandCounts = data?.products.reduce(
    (acc: Record<string, number>, product) => {
      const brand = product.brand ?? "Unknown";
      acc[brand] = (acc[brand] || 0) + 1;
      return acc;
    },
    {}
  );

  // Sort by count and take top 10
  const chartData = Object.entries(brandCounts ?? {})
    .map(([brand, count]) => ({ brand, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-base font-semibold text-gray-900 mb-1">
        Products by Brand
      </h2>
      <p className="text-xs text-gray-400 mb-6">Top 10 brands by product count</p>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={chartData}
          margin={{ top: 0, right: 0, left: -20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="brand"
            tick={{ fontSize: 11, fill: "#9ca3af" }}
            angle={-45}
            textAnchor="end"
            interval={0}
          />
          <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} />
          <Tooltip
            contentStyle={{
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              fontSize: "12px",
            }}
          />
          <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} name="Products" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BrandChart;