import Summary from "../components/dashboard/Summary";
import Charts from "../components/dashboard/Charts";
import TransactionsTable from "../components/transactions/TransactionsTable";
import Insights from "../components/insights/Insights";
import Navbar from "../components/shared/Navbar";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100">
      
      {/* Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 space-y-4">
        <Navbar />
        <Summary />
        <Charts />
        <TransactionsTable />
        <Insights />
      </div>

    </div>
  );
}