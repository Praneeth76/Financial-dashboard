# 💰 Finance Dashboard

A clean, interactive, and responsive finance dashboard built to help users track, analyze, and understand their financial activity.

This project focuses on **frontend design, state management, and user experience**, showcasing how financial data can be presented in a clear and intuitive way.

---

## 🚀 Live Demo

[👉 View Live Demo](https://financial-dashboard-taupe-zeta.vercel.app/)

---

## 📌 Features

### 📊 Dashboard Overview

* Displays **Total Balance, Income, and Expenses**
* Real-time calculations based on transaction data
* Clean, color-coded summary cards for quick understanding

---

### 📈 Charts & Visualization

* **Balance Trend Chart**

  * Shows running balance over time (not raw transactions)
  * Proper date formatting and smooth visualization
* **Spending Breakdown (Pie Chart)**

  * Displays category-wise expense distribution
  * Vertical legend for better readability with many categories
* Handles **empty data states gracefully**

---

### 💳 Transactions Management

* View all transactions with:

  * Date
  * Category
  * Amount
  * Type (Income/Expense)
* Features:

  * 🔍 Search by category
  * 🎯 Filter by type and category
  * 📅 Date range filtering
  * 🔃 Sorting (latest, oldest, amount)
* Clean table UI with hover effects and color coding

---

### ➕ Transaction Form (Admin Only)

* Add new transactions with:

  * Amount
  * Category
  * Type
  * Date
* Form validation and instant updates

---

### 🔐 Role-Based UI (Simulated)

* **Viewer**

  * Can only view data
* **Admin**

  * Can add and delete transactions
* Role switch available via dropdown in navbar

---

### 📊 Insights Section

* Displays meaningful analytics:

  * Top spending category
  * Total income & expenses
  * Smart financial message (saving vs overspending)
* Fully handles empty states

---

### 🌙 Dark Mode

* Toggle between **Light and Dark themes**
* Theme preference saved in **localStorage**
* Consistent styling across all components

---

### 📭 Empty States

* Handled across:

  * Transactions
  * Charts
  * Insights
* Provides clear feedback instead of blank UI

---

### 📱 Responsive Design

* Fully responsive across:

  * Mobile 📱
  * Tablet 📲
  * Desktop 💻
* Uses flexible grid layouts and adaptive components

---

## ⚙️ Tech Stack

* **Frontend:** React (Vite)
* **Styling:** Tailwind CSS
* **Charts:** Recharts
* **State Management:** React Context API
* **Persistence:** Local Storage

---

## 🧠 Key Design Decisions

* Used **Context API** for global state (transactions, role, theme)
* Implemented **derived state** for filtering and sorting
* Focused on **component modularity** (separate form, row, charts, etc.)
* Prioritized **UX clarity over complexity**
* Ensured **edge case handling** (empty states, no data scenarios)

---

## 📂 Project Structure

```
src/
├── components/
│   ├── dashboard/
│   ├── transactions/
│   ├── insights/
│   └── shared/
├── context/
├── data/
├── pages/
└── App.jsx
```

---

## 🛠️ Installation & Setup

```bash
# Clone the repository
git clone https://github.com/Praneeth76/Financial-dashboard.git

# Navigate to project
cd finance-dashboard

# Install dependencies
npm install

# Run the project
npm run dev
```

---

## 🚀 Future Improvements

* Edit transaction functionality
* Monthly comparison insights
* Export data (CSV/JSON)
* Advanced filtering (multi-category, grouping)
* Animations and micro-interactions

---

## 📸 Screenshots

### Dashboard View
![Dashboard Overview](./public/screenshots/Dashboard-overview.png)

### Transactions Management
![Transactions Table](./public/screenshots/Transactions.png)

### Charts & Analytics
![Charts Visualization](./public/screenshots/charts.png)

### Dark Mode
![Dark Mode Theme](./public/screenshots/dark-mode.png)

---

## 💡 Conclusion

This project demonstrates:

* Strong frontend fundamentals
* Clean UI/UX design
* Effective state management
* Thoughtful handling of real-world scenarios

---

## 🙌 Acknowledgement

Built as part of a frontend evaluation assignment to showcase practical development skills and design thinking.
