import { useFinance } from "../../context/FinanceContext";

export default function Navbar() {
  const { role, setRole, theme, setTheme } = useFinance();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div
      className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow border dark:border-gray-700 
                 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
    >
      {/* Left - Title */}
      <div>
        <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-white">
         Finance Dashboard
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          Track your finances easily
        </p>
      </div>

      {/* Right Controls */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">

        {/* 🌙 Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="px-3 py-1 rounded border text-xs sm:text-sm font-medium
                     bg-gray-100 hover:bg-gray-200
                     dark:bg-gray-800 dark:hover:bg-gray-700
                     text-gray-700 dark:text-white 
                     border-gray-300 dark:border-gray-600 transition cursor-pointer"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        {/* Role Badge */}
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            role === "admin"
              ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
              : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
          }`}
        >
          {role}
        </span>

        {/* Role Switch */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-2 rounded text-xs sm:text-sm 
                     bg-white dark:bg-gray-800 
                     text-gray-800 dark:text-white 
                     border-gray-300 dark:border-gray-600 cursor-pointer"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

      </div>
    </div>
  );
}