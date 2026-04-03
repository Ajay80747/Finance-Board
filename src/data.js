export const initialTransactions = [
  { id: 1, date: '2026-03-28', amount: 50.00, category: 'Food', type: 'expense', description: 'Groceries' },
  { id: 2, date: '2026-03-27', amount: 1200.00, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: 3, date: '2026-03-26', amount: 25.00, category: 'Transport', type: 'expense', description: 'Bus fare' },
  { id: 4, date: '2026-03-25', amount: 75.00, category: 'Entertainment', type: 'expense', description: 'Movie ticket' },
  { id: 5, date: '2026-03-24', amount: 500.00, category: 'Freelance', type: 'income', description: 'Project payment' },
  { id: 6, date: '2026-03-23', amount: 150.00, category: 'Food', type: 'expense', description: 'Restaurant dinner' },
  { id: 7, date: '2026-03-22', amount: 800.00, category: 'Rent', type: 'expense', description: 'Monthly Rent' },
  { id: 8, date: '2026-03-21', amount: 100.00, category: 'Utilities', type: 'expense', description: 'Electricity Bill' },
  { id: 9, date: '2026-03-20', amount: 45.00, category: 'Food', type: 'expense', description: 'Coffee and Snacks' },
  { id: 10, date: '2026-03-19', amount: 200.00, category: 'Shopping', type: 'expense', description: 'New Shoes' },
];

export const calculateSummary = (transactions) => {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  return {
    totalBalance: income - expenses,
    income,
    expenses
  };
};

export const getSpendingByCategory = (transactions) => {
  const categories = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });
  return Object.keys(categories).map(name => ({
    name,
    value: categories[name]
  }));
};

export const getTrendData = (transactions) => {
  // Simplified trend data for the last few days/months
  const daily = {};
  transactions.forEach(t => {
    const day = t.date.substring(5); // MM-DD
    if (!daily[day]) daily[day] = { name: day, income: 0, expense: 0 };
    if (t.type === 'income') daily[day].income += t.amount;
    else daily[day].expense += t.amount;
  });
  return Object.values(daily).sort((a, b) => a.name.localeCompare(b.name));
};

export const getInsights = (transactions) => {
  const categorySpending = getSpendingByCategory(transactions);
  const highestCategory = categorySpending.reduce((prev, current) => 
    (prev.value > current.value) ? prev : current
  , { name: 'None', value: 0 });

  const summary = calculateSummary(transactions);
  const savingsRate = summary.income > 0 ? ((summary.income - summary.expenses) / summary.income * 100).toFixed(1) : 0;

  return [
    {
      title: 'Highest Spending',
      value: highestCategory.name,
      detail: `$${highestCategory.value.toFixed(2)}`,
      icon: '🔥'
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      detail: 'of total income saved',
      icon: '🧠'
    },
    {
      title: 'Monthly Status',
      value: summary.totalBalance >= 0 ? 'Surplus' : 'Deficit',
      detail: `$${Math.abs(summary.totalBalance).toFixed(2)} ${summary.totalBalance >= 0 ? 'remaining' : 'overspent'}`,
      icon: '📈'
    }
  ];
};
