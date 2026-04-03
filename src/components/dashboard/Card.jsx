export default function Card({ title, value, type }) {
  const getStyles = () => {
    switch (type) {
      case "income":
        return {
          bg: "bg-green-50 dark:bg-green-900/20",
          text: "text-green-600 dark:text-green-400",
          icon: "💰"
        };
      case "expense":
        return {
          bg: "bg-red-50 dark:bg-red-900/20",
          text: "text-red-600 dark:text-red-400",
          icon: "💸"
        };
      default:
        return {
          bg: "bg-blue-50 dark:bg-blue-900/20",
          text: "text-blue-600 dark:text-blue-400",
          icon: "📊"
        };
    }
  };

  const styles = getStyles();

  return (
    <div
      className={`p-4 sm:p-5 rounded-2xl shadow border dark:border-gray-700 
                  flex items-center justify-between gap-3 ${styles.bg}
                  hover:shadow-md transition`}
    >
      
      {/* Text Section */}
      <div className="min-w-0">
        <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          {title}
        </p>

        <h2
          className={`text-lg sm:text-xl md:text-2xl font-bold ${styles.text} truncate`}
        >
          ₹{value.toLocaleString("en-IN")}
        </h2>
      </div>

      {/* Icon */}
      <div className="text-2xl sm:text-3xl shrink-0">
        {styles.icon}
      </div>
    </div>
  );
}