import React, { useState } from 'react';
import SummaryCards from './SummaryCards';
import Visualizations from './Visualizations';
import Transactions from './Transactions';
import RoleSwitcher from './RoleSwitcher';
import Insights from './Insights';
import ThemeToggle from './ThemeToggle';
import { initialTransactions } from '../data';

const Dashboard = () => {
  const [transactions, setTransactions] = useState(initialTransactions);

  return (
    <div className="App">
      <div className="dashboard">
        <h1>AJAY finance board</h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '20px' }}>
          <RoleSwitcher />
          <ThemeToggle />
        </div>
        <SummaryCards transactions={transactions} />
        <Visualizations transactions={transactions} />
        <Transactions transactions={transactions} setTransactions={setTransactions} />
        <Insights transactions={transactions} />
        <footer className="dashboard-footer">
          <p>© 2026 AJAY finance board. All rights reserved.</p>
          <p>Contact: <a href="mailto:ajaykumargorakanti3@gmail.com">ajaykumargorakanti3@gmail.com</a></p>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;
