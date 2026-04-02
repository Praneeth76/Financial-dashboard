import { createContext, useContext, useState, useEffect } from "react";
import { mockTransactions } from "../data/mockData";

const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  
  // Transactions
  const [transactions, setTransactions] = useState(() => {
    const stored = localStorage.getItem("transactions");
    return stored ? JSON.parse(stored) : mockTransactions;
  });

  // Role
  const [role, setRole] = useState("viewer");

  // 🌙 Theme (NEW)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  // Save transactions
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // 🌙 Apply theme to HTML
  useEffect(() => {
    const root = document.documentElement;

    // Reset first (important)
    root.classList.remove("light", "dark");

    if (theme === "dark") {
      root.classList.add("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        setTransactions,
        role,
        setRole,
        theme,      // ✅ added
        setTheme    // ✅ added
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);