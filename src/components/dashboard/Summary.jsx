import { useFinance } from "../../context/FinanceContext";
import Card from "./Card";

export default function Summary() {
  const { transactions } = useFinance();

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
      <Card title="Total Balance" value={balance} type="balance" />
      <Card title="Total Income" value={income} type="income" />
      <Card title="Total Expenses" value={expense} type="expense" />
    </div>
  );
}