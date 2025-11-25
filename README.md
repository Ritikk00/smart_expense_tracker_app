# 💼 Smart Expense Tracker

A modern, feature-rich expense tracking application built with React, Tailwind CSS, and Recharts. Track your daily expenses by category, filter and analyze them over time, and visualize your spending patterns with interactive charts.

![React](https://img.shields.io/badge/React-19.2.0-blue?logo=react)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.0-blueviolet?logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-2.10.3-brightgreen)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 📝 Expense Entry
- Add expenses with amount, category, date, and optional notes
- 8 predefined categories with icons and color coding
- Input validation for data integrity
- Character limit on notes (100 characters max)

### 📊 Category-wise Tracking
- Categorize each expense and track spending per category
- Real-time category totals
- Category-based filtering
- Visual category indicators with color coding

### 🔍 Filters & Sorting
- **Filter by:**
  - Category (single or all)
  - Date range (start and end date)
  - Amount range (minimum and maximum)
- **Sort by:**
  - Most Recent (default)
  - Oldest First
  - Highest Amount
  - Lowest Amount

### 📈 Analytics & Visualization
- **Pie Chart** - Category-wise expense distribution with percentages
- **Bar Chart** - Monthly spending trends
- **Summary Table** - Detailed category breakdown
- Dynamic chart updates on expense changes

### 📊 Statistics Dashboard
- **Total Spent** - Sum of all expenses
- **Average Expense** - Mean amount per transaction
- **Highest Expense** - Maximum single transaction
- **Lowest Expense** - Minimum single transaction
- **Total Count** - Number of tracked expenses

### 💾 Data Persistence
- All expenses automatically saved to browser's localStorage
- Data persists between sessions
- No backend required

### 🎨 Professional UI
- Clean, modern design with Tailwind CSS
- Responsive layout (mobile, tablet, desktop)
- Smooth animations and transitions
- Gradient backgrounds and shadows
- Dark scrollbar styling

## 🚀 Tech Stack

- **Frontend Framework:** React 19.2.0
- **Styling:** Tailwind CSS 3.3.0 + PostCSS
- **Build Tool:** Vite 7.2.4
- **Charts:** Recharts 2.10.3
- **Date Utilities:** date-fns 2.30.0
- **Storage:** Browser localStorage
- **Development:** Node.js, npm

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm (v9 or higher)
- Git

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/smart-expense-tracker.git
cd smart-expense-tracker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
```

### 5. Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
smart_expense_tracker_app/
├── src/
│   ├── components/
│   │   ├── ChartContainer.jsx      # Charts and analytics
│   │   ├── ExpenseForm.jsx         # Add expense form
│   │   ├── ExpenseList.jsx         # Display expenses list
│   │   ├── FilterPanel.jsx         # Filter and sort options
│   │   └── StatsCard.jsx           # Statistics cards
│   ├── constants/
│   │   └── categories.js           # Category definitions
│   ├── hooks/
│   │   └── useLocalStorage.js      # localStorage management
│   ├── utils/
│   │   ├── dateUtils.js            # Date utilities
│   │   └── filterUtils.js          # Filtering logic
│   ├── App.jsx                     # Main app component
│   ├── App.css                     # App styles
│   ├── index.css                   # Global styles with Tailwind
│   └── main.jsx                    # Entry point
├── public/                         # Static assets
├── index.html                      # HTML template
├── package.json                    # Dependencies & scripts
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind configuration
├── postcss.config.js               # PostCSS configuration
└── README.md                       # This file
```

## 🎯 Usage Guide

### Adding an Expense
1. Fill in the "Add New Expense" form on the left sidebar
2. Enter the amount (required, must be > 0)
3. Select a category from the dropdown
4. Choose the date (defaults to today)
5. Add an optional note (max 100 characters)
6. Click "Add Expense" button

### Filtering Expenses
1. Use the "Filters & Sorting" panel
2. Select a category or keep "All Categories"
3. Choose a sort order (most recent by default)
4. Set date range (optional)
5. Set amount range (optional)
6. Click "Reset Filters" to clear all filters

### Viewing Analytics
1. Click the "📊 Analytics" tab
2. View the Pie Chart for category distribution
3. Check the Bar Chart for monthly trends
4. Review the Category Summary table

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile devices (320px and up)
- 📱 Tablets (768px and up)
- 💻 Desktop screens (1024px and up)

## 🎨 Categories

| Category | Icon | Color |
|----------|------|-------|
| Food & Dining | 🍔 | Orange |
| Travel | ✈️ | Blue |
| Shopping | 🛍️ | Pink |
| Bills & Utilities | 💡 | Yellow |
| Entertainment | 🎬 | Purple |
| Health & Fitness | 🏥 | Green |
| Education | 📚 | Indigo |
| Others | 📌 | Gray |

## 🚀 Future Enhancements

- [ ] Multiple user accounts with authentication
- [ ] Cloud sync across devices
- [ ] CSV/PDF export functionality
- [ ] Budget setting and alerts
- [ ] Recurring expenses
- [ ] Receipt image upload
- [ ] Dark mode toggle
- [ ] Multi-currency support
- [ ] Data backup and restore
- [ ] Advanced analytics (trends, forecasts)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋 Support

If you encounter any issues or have suggestions, please:
1. Check existing issues on GitHub
2. Create a new issue with detailed description
3. Include screenshots if applicable

## 👨‍💻 Author

Created as a modern expense tracking solution.

---

**Happy Tracking! 💰✨**
