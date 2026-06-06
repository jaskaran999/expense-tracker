import React, { useState, useEffect } from 'react';
import './App.css';

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [filter, setFilter] = useState('All');

  // Save to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const categories = ['Food', 'Transport', 'Entertainment', 'Utilities', 'Health', 'Shopping', 'Other'];

  const addExpense = () => {
    if (!description.trim() || !amount || amount <= 0) {
      alert('Please fill all fields correctly');
      return;
    }

    const newExpense = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString('en-IN')
    };

    setExpenses([newExpense, ...expenses]);
    setDescription('');
    setAmount('');
    setCategory('Food');
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const filteredExpenses = filter === 'All' 
    ? expenses 
    : expenses.filter(exp => exp.category === filter);

  const totalSpent = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  const categoryTotals = categories.map(cat => ({
    category: cat,
    total: expenses.filter(exp => exp.category === cat).reduce((sum, exp) => sum + exp.amount, 0)
  }));

  return (
    <div className="container">
      <header className="header">
        <h1>💰 Expense Tracker</h1>
        <p>Track your spending, save your money</p>
      </header>

      {/* Input Section */}
      <div className="input-section">
        <h2>Add New Expense</h2>
        
        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g., Lunch at cafe"
            onKeyPress={(e) => e.key === 'Enter' && addExpense()}
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            min="0"
            onKeyPress={(e) => e.key === 'Enter' && addExpense()}
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <button className="btn-add" onClick={addExpense}>Add Expense</button>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stat-card total">
          <h3>Total Spent</h3>
          <p className="amount">₹{totalSpent.toFixed(2)}</p>
        </div>
        <div className="stat-card expenses-count">
          <h3>Expenses</h3>
          <p className="amount">{filteredExpenses.length}</p>
        </div>
        <div className="stat-card average">
          <h3>Average</h3>
          <p className="amount">
            ₹{filteredExpenses.length > 0 ? (totalSpent / filteredExpenses.length).toFixed(2) : '0'}
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <h3>Filter by Category</h3>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'All' ? 'active' : ''}`}
            onClick={() => setFilter('All')}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="breakdown-section">
        <h2>Spending by Category</h2>
        <div className="category-list">
          {categoryTotals.map(item => (
            item.total > 0 && (
              <div key={item.category} className="category-item">
                <span>{item.category}</span>
                <div className="bar">
                  <div
                    className="bar-fill"
                    style={{ width: `${(item.total / Math.max(...categoryTotals.map(c => c.total), 1)) * 100}%` }}
                  />
                </div>
                <span className="amount">₹{item.total.toFixed(2)}</span>
              </div>
            )
          ))}
        </div>
      </div>

      {/* Expenses List */}
      <div className="expenses-section">
        <h2>Recent Expenses ({filteredExpenses.length})</h2>
        
        {filteredExpenses.length === 0 ? (
          <p className="no-expenses">No expenses yet. Start tracking!</p>
        ) : (
          <div className="expenses-list">
            {filteredExpenses.map(expense => (
              <div key={expense.id} className="expense-item">
                <div className="expense-info">
                  <h4>{expense.description}</h4>
                  <div className="expense-meta">
                    <span className="category-badge">{expense.category}</span>
                    <span className="date">{expense.date}</span>
                  </div>
                </div>
                <div className="expense-amount">
                  <span className="amount">₹{expense.amount.toFixed(2)}</span>
                  <button
                    className="btn-delete"
                    onClick={() => deleteExpense(expense.id)}
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}