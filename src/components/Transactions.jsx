import React, { useState } from 'react';
import { useRole } from './RoleContext';

const Transactions = ({ transactions, setTransactions }) => {
  const { role } = useRole();
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [newTransaction, setNewTransaction] = useState({ date: '', amount: '', category: '', type: 'expense', description: '' });
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleFilterChange = (e) => setFilterType(e.target.value);
  const handleSearchChange = (e) => setSearchTerm(e.target.value);
  const handleSortChange = (e) => setSortBy(e.target.value);
  const handleNewTransactionChange = (e) => {
    const { name, value } = e.target;
    setNewTransaction(prev => ({ ...prev, [name]: value }));
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!newTransaction.date || !newTransaction.amount || !newTransaction.category || !newTransaction.description) return;
    const transactionToAdd = {
      ...newTransaction,
      id: Date.now(),
      amount: parseFloat(newTransaction.amount),
    };
    setTransactions(prev => [transactionToAdd, ...prev]);
    setNewTransaction({ date: '', amount: '', category: '', type: 'expense', description: '' });
  };

  const handleEditClick = (transaction) => {
    setEditingTransaction({ ...transaction });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingTransaction(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateTransaction = (e) => {
    e.preventDefault();
    if (!editingTransaction.date || !editingTransaction.amount || !editingTransaction.category || !editingTransaction.description) return;
    setTransactions(prev => prev.map(t =>
      t.id === editingTransaction.id ? { ...editingTransaction, amount: parseFloat(editingTransaction.amount) } : t
    ));
    setEditingTransaction(null);
  };

  const filteredTransactions = transactions.filter(t => {
    if (filterType !== 'all' && t.type !== filterType) return false;
    if (searchTerm && !t.description.toLowerCase().includes(searchTerm.toLowerCase()) && !t.category.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'amount') return b.amount - a.amount;
    return 0;
  });

  return (
    <div className="transactions-section">
      <h2>Transactions</h2>

      {role === 'admin' && (
        <div className="transaction-form-container">
          <h3>{editingTransaction ? 'Edit Transaction' : 'Add New Transaction'}</h3>
          <form onSubmit={editingTransaction ? handleUpdateTransaction : handleAddTransaction}>
            <input type="date" name="date" value={editingTransaction ? editingTransaction.date : newTransaction.date} onChange={editingTransaction ? handleEditChange : handleNewTransactionChange} required />
            <input type="number" name="amount" placeholder="Amount" value={editingTransaction ? editingTransaction.amount : newTransaction.amount} onChange={editingTransaction ? handleEditChange : handleNewTransactionChange} required />
            <input type="text" name="category" placeholder="Category" value={editingTransaction ? editingTransaction.category : newTransaction.category} onChange={editingTransaction ? handleEditChange : handleNewTransactionChange} required />
            <select name="type" value={editingTransaction ? editingTransaction.type : newTransaction.type} onChange={editingTransaction ? handleEditChange : handleNewTransactionChange} required>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <input type="text" name="description" placeholder="Description" value={editingTransaction ? editingTransaction.description : newTransaction.description} onChange={editingTransaction ? handleEditChange : handleNewTransactionChange} required />
            <button type="submit">{editingTransaction ? 'Update' : 'Add'}</button>
            {editingTransaction && <button type="button" onClick={() => setEditingTransaction(null)}>Cancel</button>}
          </form>
        </div>
      )}

      <div className="filters-sort">
        <label>Filter: <select value={filterType} onChange={handleFilterChange}><option value="all">All</option><option value="income">Income</option><option value="expense">Expense</option></select></label>
        <label>Search: <input type="text" value={searchTerm} onChange={handleSearchChange} /></label>
        <label>Sort: <select value={sortBy} onChange={handleSortChange}><option value="date">Date</option><option value="amount">Amount</option></select></label>
      </div>

      <div className="transactions-list">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              {role === 'admin' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {sortedTransactions.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.description}</td>
                <td>{t.category}</td>
                <td>{t.type}</td>
                <td style={{ color: t.type === 'income' ? 'green' : 'red' }}>
                  {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                </td>
                {role === 'admin' && <td><button onClick={() => handleEditClick(t)}>Edit</button></td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
