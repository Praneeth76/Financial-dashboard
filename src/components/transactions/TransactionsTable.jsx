import { useFinance } from "../../context/FinanceContext";
import { useState } from "react";
import TransactionRow from "./TransactionRow";
import TransactionForm from "./TransactionForm";
import EmptyState from "../shared/EmptyState";

export default function TransactionsTable() {
  const { transactions, role } = useFinance();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sort, setSort] = useState("latest");

  const categories = ["all", ...new Set(transactions.map((t) => t.category))];

  const filtered = transactions
    .filter((t) => {
      const matchesSearch = t.category
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesType = typeFilter === "all" || t.type === typeFilter;
      const matchesCategory =
        categoryFilter === "all" || t.category === categoryFilter;

      const matchesStart =
        !startDate || new Date(t.date) >= new Date(startDate);
      const matchesEnd = !endDate || new Date(t.date) <= new Date(endDate);

      return (
        matchesSearch &&
        matchesType &&
        matchesCategory &&
        matchesStart &&
        matchesEnd
      );
    })
    .sort((a, b) => {
      if (sort === "amount") return b.amount - a.amount;
      if (sort === "oldest") return new Date(a.date) - new Date(b.date);
      return new Date(b.date) - new Date(a.date);
    });

  const handleReset = () => {
    setSearch("");
    setTypeFilter("all");
    setCategoryFilter("all");
    setStartDate("");
    setEndDate("");
    setSort("latest");
  };

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow border dark:border-gray-700 space-y-4">
      {/* Search */}
      <input
        placeholder="Search by category..."
        className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Filters */}
      <div className="space-y-2">
        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
          >
            {categories.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <div className="col-span-1 sm:col-span-2 lg:col-span-2 flex items-center gap-2">
            
            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
              From:
            </span>

            {/* Start Date */}
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />

            <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
              To:
            </span>

            {/* End Date */}
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-600"
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
            <option value="amount">Amount</option>
          </select>
        </div>

        {/* ✅ Date Range Label + Reset */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          {/* Reset Button */}
          <button
            onClick={handleReset}
            className="text-xs sm:text-sm px-3 py-1 rounded 
                 bg-gray-100 hover:bg-gray-200 
                 dark:bg-gray-800 dark:hover:bg-gray-700 
                 text-gray-700 dark:text-gray-200 transition"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {role === "admin" && <TransactionForm />}

      {/* Table */}
      <div className="overflow-x-auto">
        {filtered.length === 0 ? (
          <EmptyState
            message="No transactions match your filters"
            showAction={role === "admin"}
          />
        ) : (
          <table className="min-w-150 w-full text-left border-separate border-spacing-y-2">
            <thead>
              <tr className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">
                <th className="p-2 sm:p-3">Date</th>
                <th className="p-2 sm:p-3">Category</th>
                <th className="p-2 sm:p-3">Amount</th>
                <th className="p-2 sm:p-3">Type</th>
                {role === "admin" && <th className="p-2 sm:p-3">Action</th>}
              </tr>
            </thead>

            <tbody>
              {filtered.map((t) => (
                <TransactionRow key={t.id} transaction={t} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
