import { useState } from "react";
import { useFinance } from "../../context/FinanceContext";

export default function TransactionForm() {
  const { transactions, setTransactions } = useFinance();

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
    date: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTx = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
    };

    setTransactions([newTx, ...transactions]);

    setForm({
      amount: "",
      category: "",
      type: "expense",
      date: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4"
    >
      <h2 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">Enter Transaction Details: </h2>
      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
        className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
        required
      />

      <input
        type="text"
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
        required
      />

      <select
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
        className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <input
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
        required
      />

      <button className="col-span-1 sm:col-span-2 lg:col-span-4 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded transition cursor-pointer">
        Add Transaction
      </button>
    </form>
  );
}