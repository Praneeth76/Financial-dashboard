import { useFinance } from "../../context/FinanceContext";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Cell,
  Legend,
} from "recharts";
import EmptyState from "../shared/EmptyState";

export default function Charts() {
  const { transactions } = useFinance();

  const hasData = transactions.length > 0;

  if (!hasData) {
    return (
      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow border dark:border-gray-700">
        <EmptyState message="No data available to display charts" />
      </div>
    );
  }

  // Line data
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  let runningBalance = 0;

  const lineData = sortedTransactions.map((t) => {
    runningBalance += t.type === "income" ? t.amount : -t.amount;

    return {
      date: t.date,
      balance: runningBalance,
    };
  });

  // Expense-only category data
  const categoryData = Object.values(
    transactions.reduce((acc, t) => {
      if (t.type === "expense") {
        acc[t.category] = acc[t.category] || {
          name: t.category,
          value: 0,
        };
        acc[t.category].value += t.amount;
      }
      return acc;
    }, {})
  );

  const COLORS = [
    "#4F46E5",
    "#22C55E",
    "#EF4444",
    "#F59E0B",
    "#06B6D4",
    "#A855F7",
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

      {/* 📈 Line Chart */}
      <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow border dark:border-gray-700">
        <h2 className="font-semibold mb-2 text-gray-700 dark:text-gray-200">
          Balance Trend
        </h2>

        <ResponsiveContainer width="100%" height={220} className="sm:h-62.5">
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="date"
              tickFormatter={(date) =>
                new Date(date).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                })
              }
              tick={{ fontSize: 10 }}
            />

            <YAxis
              tickFormatter={(value) => `₹${value}`}
              tick={{ fontSize: 10 }}
            />

            <Tooltip
              formatter={(value) => `₹${value}`}
              labelFormatter={(label) =>
                new Date(label).toLocaleDateString()
              }
            />

            <Line
              type="monotone"
              dataKey="balance"
              stroke="#4F46E5"
              strokeWidth={3}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 🥧 Pie Chart */}
      <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow border dark:border-gray-700">
        <h2 className="font-semibold mb-2 text-gray-700 dark:text-gray-200">
          Expense Breakdown
        </h2>

        {categoryData.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center mt-10">
            No expense data to display
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={220} className="sm:h-62.5">
            <PieChart>

              <Pie
                data={categoryData}
                dataKey="value"
                outerRadius={70}        // 👈 smaller for mobile
                cx="50%"               // 👈 center on mobile
                className="sm:translate-x-[-10%]" // shift slightly on bigger screens
              >
                {categoryData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip formatter={(value) => `₹${value}`} />

              {/* Responsive Legend */}
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                wrapperStyle={{
                  fontSize: "12px",
                }}
              />

            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}