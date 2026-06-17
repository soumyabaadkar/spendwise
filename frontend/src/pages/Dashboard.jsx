import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api/axios';
import ExpenseForm from '../components/ExpenseForm';

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAmount, setEditAmount] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await api.get('/expenses');
      setExpenses(res.data);
    } catch (err) {
      setError('Failed to load expenses');
    } finally {
      setLoading(false);
    }
  };

  const handleExpenseAdded = (newExpense) => {
    setExpenses([newExpense, ...expenses]);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);
      setExpenses(expenses.filter((exp) => exp._id !== id));
    } catch (err) {
      setError('Failed to delete expense');
    }
  };

  const startEdit = (expense) => {
    setEditingId(expense._id);
    setEditTitle(expense.title);
    setEditAmount(expense.amount);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleUpdate = async (id) => {
    try {
      const res = await api.put(`/expenses/${id}`, {
        title: editTitle,
        amount: editAmount
      });
      setExpenses(expenses.map((exp) => (exp._id === id ? res.data : exp)));
      setEditingId(null);
    } catch (err) {
      setError('Failed to update expense');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const getCategoryData = () => {
    const categoryTotals = {};

    expenses.forEach((exp) => {
      categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + Number(exp.amount);
    });

    return Object.keys(categoryTotals).map((category) => ({
      category,
      total: categoryTotals[category]
    }));
  };

  const getSummary = () => {
    const total = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
    const count = expenses.length;
    const categoryData = getCategoryData();
    const topCategory = categoryData.length > 0
      ? categoryData.reduce((max, c) => (c.total > max.total ? c : max)).category
      : '—';

    return { total, count, topCategory };
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div className="dashboard-header">
        <div className="brand">
          <h1>SpendWise</h1>
          <span className="tagline">Track Smart, Save More</span>
        </div>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div className="dashboard-content">
        {error && <p className="error">{error}</p>}

        <ExpenseForm onExpenseAdded={handleExpenseAdded} />

        {expenses.length > 0 && (
          <div className="summary-row">
            <div className="summary-card">
              <div className="label">Total Spent</div>
              <div className="value">₹{getSummary().total}</div>
            </div>
            <div className="summary-card">
              <div className="label">Expenses</div>
              <div className="value">{getSummary().count}</div>
            </div>
            <div className="summary-card">
              <div className="label">Top Category</div>
              <div className="value">{getSummary().topCategory}</div>
            </div>
          </div>
        )}

        <h2>Your Expenses</h2>
        {expenses.length === 0 ? (
          <p className="empty-state">No expenses yet. Add your first one!</p>
        ) : (
          <ul className="expense-list">
            {expenses.map((expense) => (
              <li key={expense._id} className="expense-item">
                {editingId === expense._id ? (
                  <>
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <input
                      type="number"
                      value={editAmount}
                      onChange={(e) => setEditAmount(e.target.value)}
                    />
                    <div className="actions">
                      <button onClick={() => handleUpdate(expense._id)}>Save</button>
                      <button onClick={cancelEdit}>Cancel</button>
                    </div>
                  </>
                ) : (
                  <>
                    <span className={`category-tag ${expense.category}`}>{expense.category}</span>
                    <span className="expense-title">{expense.title}</span>
                    <span className="expense-amount">₹{expense.amount}</span>
                    <div className="actions">
                      <button onClick={() => startEdit(expense)}>Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(expense._id)}>Delete</button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}

        {expenses.length > 0 && (
          <>
            <h2>Spending by Category</h2>
            <div className="chart-card">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={getCategoryData()} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barCategoryGap="30%">
                  <XAxis dataKey="category" fontSize={13} />
                  <YAxis fontSize={13} />
                  <Tooltip />
                  <Bar dataKey="total" fill="#4f46e5" radius={[6, 6, 0, 0]} maxBarSize={60} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;