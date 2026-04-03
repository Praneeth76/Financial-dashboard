import { useFinance } from "../../context/FinanceContext";

export default function TransactionRow({ transaction }) {
  const { role, setTransactions, transactions } = useFinance();

  const handleDelete = () => {
    const updated = transactions.filter((t) => t.id !== transaction.id);
    setTransactions(updated);
  };
  

  return (
    <tr className="bg-white dark:bg-gray-800 shadow-sm rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition">

      <td className="p-2 sm:p-3 text-xs sm:text-sm whitespace-nowrap dark:text-gray-200">
        {new Date(transaction.date).toLocaleDateString("en-GB")}
      </td>

      <td className="p-2 sm:p-3 font-medium text-xs sm:text-sm truncate max-w-30 sm:max-w-none dark:text-gray-200">
        {transaction.category}
      </td>

      <td
        className={`p-2 sm:p-3 font-semibold text-xs sm:text-sm ${
          transaction.type === "income"
            ? "text-green-600 dark:text-green-400"
            : "text-red-600 dark:text-red-400"
        }`}
      >
        ₹{transaction.amount.toLocaleString("en-IN")}
      </td>

      <td className="p-2 sm:p-3">
        <span
          className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium ${
            transaction.type === "income"
              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
              : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
          }`}
        >
          {transaction.type}
        </span>
      </td>

      {role === "admin" && (
        <td className="p-2 sm:p-3">
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 text-xs sm:text-sm font-medium"
          >
            Delete
          </button>
        </td>
      )}
    </tr>
  );
}