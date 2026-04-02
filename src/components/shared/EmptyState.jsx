export default function EmptyState({ message, action, showAction }) {
  return (
    <div className="flex flex-col items-center justify-center 
                    py-8 sm:py-10 text-center space-y-3">

      {/* Icon */}
      <div className="text-4xl sm:text-5xl">
        📭
      </div>

      {/* Message */}
      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 font-medium max-w-xs sm:max-w-sm">
        {message || "No data available"}
      </p>

      {/* Optional Action */}
      {showAction && (
        <button
          className="mt-2 px-3 sm:px-4 py-2 text-sm sm:text-base 
                     bg-blue-500 hover:bg-blue-600 
                     text-white rounded transition"
        >
          {action || "Add Transaction"}
        </button>
      )}
    </div>
  );
}