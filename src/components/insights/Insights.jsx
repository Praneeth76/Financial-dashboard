import { useFinance } from "../../context/FinanceContext";
import EmptyState from "../shared/EmptyState";

export default function Insights() {
  const { transactions } = useFinance();

  const hasData = transactions.length > 0;

  // Empty state
  if (!hasData) {
    return (
      <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow border dark:border-gray-700">
        <EmptyState message="No insights available yet" />
      </div>
    );
  }

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const categorySpend = transactions.reduce((acc, t) => {
    if (t.type === "expense") {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
    }
    return acc;
  }, {});

  const topCategory = Object.keys(categorySpend).length
    ? Object.keys(categorySpend).reduce((a, b) =>
        categorySpend[a] > categorySpend[b] ? a : b
      )
    : "N/A";

  let message = "";
  if (expense > income) {
    message = "You are spending more than you earn ⚠️";
  } else if (income > expense) {
    message = "Great! You are saving money 💰";
  } else {
    message = "Your income and expenses are balanced ⚖️";
  }

  return (
    <div className="bg-white dark:bg-gray-900 p-4 sm:p-5 rounded-2xl shadow border dark:border-gray-700 space-y-4">

      <h2 className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-200">
        Insights
      </h2>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Top Spending
          </p>
          <p className="font-semibold text-gray-800 dark:text-gray-200 text-sm sm:text-base">
            {topCategory}
          </p>
        </div>

        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Total Expenses
          </p>
          <p className="font-semibold text-red-600 dark:text-red-400 text-sm sm:text-base">
            ₹{expense.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
            Total Income
          </p>
          <p className="font-semibold text-green-600 dark:text-green-400 text-sm sm:text-base">
            ₹{income.toLocaleString("en-IN")}
          </p>
        </div>

      </div>

      {/* Smart Message */}
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-medium">
        {message}
      </div>

    </div>
  );
}