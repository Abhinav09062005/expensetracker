import React, { useState, useEffect, useRef } from 'react';
import { PlusCircle, Trash2, DollarSign, TrendingUp, TrendingDown, Calendar, Tag, Eye, EyeOff, LogOut, User, BarChart3, PieChart, Settings, Home } from 'lucide-react';


const FloatingCube = ({ delay = 0 }) => {
  return (
    <div 
      className="absolute opacity-10"
      style={{
        animation: 'float 6s ease-in-out infinite',
        animationDelay: `${delay}s`,
        transform: 'translateZ(0)'
      }}
    >
      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-600 transform rotate-45 animate-spin" 
           style={{ animationDuration: '8s' }}></div>
    </div>
  );
};

const AuthContext = React.createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in (simulate checking stored auth)
    const storedUser = sessionStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    sessionStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('expenses');
  };

  const register = (userData) => {
    const newUser = { ...userData, id: Date.now() };
    setUser(newUser);
    sessionStorage.setItem('user', JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Login Component
const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const { login, register } = React.useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      login({ email: formData.email, name: formData.email.split('@')[0] });
    } else {
      register({ email: formData.email, name: formData.name || formData.email.split('@')[0] });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* 3D Background Elements */}
      <FloatingCube delay={0} />
      <FloatingCube delay={2} />
      <FloatingCube delay={4} />
      
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-purple-500 rounded-full opacity-10 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-indigo-500 rounded-full opacity-10 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4 animate-bounce">
            <DollarSign className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-300">
            {isLogin ? 'Sign in to your expense tracker' : 'Start tracking your expenses today'}
          </p>
        </div>

        <div className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                placeholder="Enter your name"
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 pr-12"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium transform hover:scale-105"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-gray-300 hover:text-white transition-colors"
          >
            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(120deg); }
          66% { transform: translateY(-10px) rotate(240deg); }
        }
      `}</style>
    </div>
  );
};

// Navigation Component
const Navigation = ({ currentPage, setCurrentPage, user, logout }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: PieChart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="bg-white/10 backdrop-blur-lg border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <DollarSign className="text-white" size={20} />
              </div>
              <h1 className="text-xl font-bold text-white">ExpenseTracker</h1>
            </div>
            
            <div className="hidden md:flex space-x-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    currentPage === item.id 
                      ? 'bg-white/20 text-white' 
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-white">
              <User size={20} />
              <span className="hidden sm:inline">{user.name}</span>
            </div>
            <button
              onClick={logout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition-colors"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex space-x-1 pb-4">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`flex-1 flex flex-col items-center space-y-1 p-2 rounded-lg transition-all duration-300 ${
                currentPage === item.id 
                  ? 'bg-white/20 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <item.icon size={18} />
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

// Dashboard Component (Enhanced Original)
const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0]
  });
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const categories = [
    'Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 
    'Healthcare', 'Education', 'Travel', 'Other'
  ];

  const categoryColors = {
    Food: 'bg-red-100 text-red-800',
    Transportation: 'bg-blue-100 text-blue-800',
    Entertainment: 'bg-purple-100 text-purple-800',
    Shopping: 'bg-green-100 text-green-800',
    Bills: 'bg-yellow-100 text-yellow-800',
    Healthcare: 'bg-pink-100 text-pink-800',
    Education: 'bg-indigo-100 text-indigo-800',
    Travel: 'bg-orange-100 text-orange-800',
    Other: 'bg-gray-100 text-gray-800'
  };

  // Load expenses from storage
  useEffect(() => {
    const storedExpenses = sessionStorage.getItem('expenses');
    if (storedExpenses) {
      setExpenses(JSON.parse(storedExpenses));
    }
  }, []);

  // Save expenses to storage
  useEffect(() => {
    sessionStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = () => {
    if (formData.description && formData.amount) {
      const newExpense = {
        id: Date.now(),
        ...formData,
        amount: parseFloat(formData.amount),
        date: formData.date
      };
      setExpenses([...expenses, newExpense]);
      setFormData({
        description: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const filteredExpenses = expenses.filter(expense => {
    if (filter === 'all') return true;
    return expense.category === filter;
  }).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'amount') return b.amount - a.amount;
    return a.description.localeCompare(b.description);
  });

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const monthlyTotal = expenses
    .filter(expense => {
      const expenseDate = new Date(expense.date);
      const now = new Date();
      return expenseDate.getMonth() === now.getMonth() && 
             expenseDate.getFullYear() === now.getFullYear();
    })
    .reduce((sum, expense) => sum + expense.amount, 0);

  const categoryTotals = categories.map(category => ({
    category,
    total: expenses
      .filter(expense => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0)
  })).filter(item => item.total > 0);

  return (
    <div className="p-6 relative">
      {/* Background 3D Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-32 h-32 bg-blue-500/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-purple-500/10 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 relative z-10">
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Total Expenses</p>
              <p className="text-3xl font-bold text-white">${totalExpenses.toFixed(2)}</p>
            </div>
            <TrendingUp className="text-red-400 w-8 h-8" />
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">This Month</p>
              <p className="text-3xl font-bold text-white">${monthlyTotal.toFixed(2)}</p>
            </div>
            <Calendar className="text-blue-400 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Total Entries</p>
              <p className="text-3xl font-bold text-white">{expenses.length}</p>
            </div>
            <Tag className="text-purple-400 w-8 h-8" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        {/* Add Expense Form */}
        <div className="lg:col-span-1">
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <PlusCircle className="text-green-400" />
              Add Expense
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  placeholder="Enter expense description"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Amount
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                  placeholder="0.00"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                >
                  {categories.map(category => (
                    <option key={category} value={category} className="bg-gray-800 text-white">{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                />
              </div>

              <button
                type="button"
                onClick={addExpense}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium flex items-center justify-center gap-2 transform hover:scale-105"
              >
                <PlusCircle size={20} />
                Add Expense
              </button>
            </div>
          </div>

          {/* Category Breakdown */}
          {categoryTotals.length > 0 && (
            <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 mt-6">
              <h3 className="text-lg font-semibold text-white mb-4">Category Breakdown</h3>
              <div className="space-y-3">
                {categoryTotals.map(({ category, total }) => (
                  <div key={category} className="flex justify-between items-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[category]}`}>
                      {category}
                    </span>
                    <span className="font-semibold text-white">${total.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Expenses List */}
        <div className="lg:col-span-2">
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h2 className="text-xl font-semibold text-white">Recent Expenses</h2>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="p-2 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white text-sm"
                >
                  <option value="all" className="bg-gray-800">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category} className="bg-gray-800">{category}</option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-2 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white text-sm"
                >
                  <option value="date" className="bg-gray-800">Sort by Date</option>
                  <option value="amount" className="bg-gray-800">Sort by Amount</option>
                  <option value="description" className="bg-gray-800">Sort by Description</option>
                </select>
              </div>
            </div>

            {filteredExpenses.length === 0 ? (
              <div className="text-center py-12">
                <TrendingDown className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-300 text-lg">No expenses found</p>
                <p className="text-gray-400 text-sm">Add your first expense to get started</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredExpenses.map(expense => (
                  <div key={expense.id} className="flex items-center justify-between p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-medium text-white">{expense.description}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[expense.category]}`}>
                          {expense.category}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400">{expense.date}</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-white">
                        ${expense.amount.toFixed(2)}
                      </span>
                      <button
                        onClick={() => deleteExpense(expense.id)}
                        className="text-red-400 hover:text-red-300 p-1 hover:bg-red-500/20 rounded transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Analytics Page
// Analytics Page
const AnalyticsPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [timeRange, setTimeRange] = useState('month');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    'Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 
    'Healthcare', 'Education', 'Travel', 'Other'
  ];

  const categoryColors = {
    Food: '#ef4444',
    Transportation: '#3b82f6',
    Entertainment: '#8b5cf6',
    Shopping: '#10b981',
    Bills: '#f59e0b',
    Healthcare: '#ec4899',
    Education: '#6366f1',
    Travel: '#f97316',
    Other: '#6b7280'
  };

  // Load expenses
  useEffect(() => {
    const storedExpenses = sessionStorage.getItem('expenses');
    if (storedExpenses) {
      setExpenses(JSON.parse(storedExpenses));
    }
  }, []);

  // Filter expenses by time range
  const getFilteredExpenses = () => {
    const now = new Date();
    const filtered = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      
      switch (timeRange) {
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return expenseDate >= weekAgo;
        case 'month':
          return expenseDate.getMonth() === now.getMonth() && 
                 expenseDate.getFullYear() === now.getFullYear();
        case 'quarter':
          const quarterStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
          return expenseDate >= quarterStart;
        case 'year':
          return expenseDate.getFullYear() === now.getFullYear();
        default:
          return true;
      }
    });

    return selectedCategory === 'all' 
      ? filtered 
      : filtered.filter(expense => expense.category === selectedCategory);
  };

  const filteredExpenses = getFilteredExpenses();

  // Calculate analytics data
  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const avgExpense = filteredExpenses.length > 0 ? totalAmount / filteredExpenses.length : 0;

  // Category breakdown
  const categoryData = categories.map(category => {
    const categoryExpenses = filteredExpenses.filter(expense => expense.category === category);
    const total = categoryExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const count = categoryExpenses.length;
    return { category, total, count, percentage: totalAmount > 0 ? (total / totalAmount) * 100 : 0 };
  }).filter(item => item.total > 0).sort((a, b) => b.total - a.total);

  // Daily spending trend (last 30 days)
  const getDailySpending = () => {
    const dailyData = {};
    const last30Days = [];
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      last30Days.push(dateStr);
      dailyData[dateStr] = 0;
    }

    filteredExpenses.forEach(expense => {
      if (dailyData.hasOwnProperty(expense.date)) {
        dailyData[expense.date] += expense.amount;
      }
    });

    return last30Days.map(date => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      amount: dailyData[date]
    }));
  };

  const dailySpending = getDailySpending();

  // Find spending patterns
  const highestExpense = filteredExpenses.reduce((max, expense) => 
    expense.amount > max.amount ? expense : max, { amount: 0 });
  
  const mostFrequentCategory = categoryData.length > 0 ? categoryData[0] : null;

  return (
    <div className="p-6 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-40 h-40 bg-purple-500/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-gray-300">Analyze your spending patterns and trends</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
          >
            <option value="week" className="bg-gray-800">Last Week</option>
            <option value="month" className="bg-gray-800">This Month</option>
            <option value="quarter" className="bg-gray-800">This Quarter</option>
            <option value="year" className="bg-gray-800">This Year</option>
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
          >
            <option value="all" className="bg-gray-800">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category} className="bg-gray-800">{category}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 relative z-10">
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Total Spent</p>
              <p className="text-2xl font-bold text-white">${totalAmount.toFixed(2)}</p>
            </div>
            <TrendingUp className="text-red-400 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Average Expense</p>
              <p className="text-2xl font-bold text-white">${avgExpense.toFixed(2)}</p>
            </div>
            <BarChart3 className="text-blue-400 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Total Transactions</p>
              <p className="text-2xl font-bold text-white">{filteredExpenses.length}</p>
            </div>
            <Tag className="text-purple-400 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Categories Used</p>
              <p className="text-2xl font-bold text-white">{categoryData.length}</p>
            </div>
            <PieChart className="text-green-400 w-8 h-8" />
          </div>
        </div>
      </div>

      {filteredExpenses.length === 0 ? (
        <div className="text-center py-12 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20">
          <BarChart3 className="mx-auto text-gray-400 mb-4" size={64} />
          <h2 className="text-2xl font-bold text-white mb-2">No Data Available</h2>
          <p className="text-gray-400">Add some expenses to see your analytics!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
          {/* Category Breakdown */}
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">Category Breakdown</h2>
            <div className="space-y-4">
              {categoryData.map(({ category, total, count, percentage }) => (
                <div key={category} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: categoryColors[category] }}
                      ></div>
                      <span className="text-white font-medium">{category}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-bold">${total.toFixed(2)}</div>
                      <div className="text-gray-400 text-sm">{count} transactions</div>
                    </div>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-1000"
                      style={{ 
                        width: `${percentage}%`,
                        backgroundColor: categoryColors[category]
                      }}
                    ></div>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-400 text-sm">{percentage.toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spending Insights */}
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20">
            <h2 className="text-xl font-semibold text-white mb-6">Spending Insights</h2>
            <div className="space-y-6">
              {highestExpense.amount > 0 && (
                <div className="p-4 bg-white/10 rounded-lg">
                  <h3 className="text-lg font-medium text-white mb-2">Highest Expense</h3>
                  <div className="text-2xl font-bold text-red-400 mb-1">
                    ${highestExpense.amount.toFixed(2)}
                  </div>
                  <div className="text-gray-300">{highestExpense.description}</div>
                  <div className="text-gray-400 text-sm">{highestExpense.category} • {highestExpense.date}</div>
                </div>
              )}

              {mostFrequentCategory && (
                <div className="p-4 bg-white/10 rounded-lg">
                  <h3 className="text-lg font-medium text-white mb-2">Most Active Category</h3>
                  <div className="flex items-center gap-3 mb-2">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: categoryColors[mostFrequentCategory.category] }}
                    ></div>
                    <span className="text-xl font-bold text-white">{mostFrequentCategory.category}</span>
                  </div>
                  <div className="text-gray-300">
                    ${mostFrequentCategory.total.toFixed(2)} across {mostFrequentCategory.count} transactions
                  </div>
                  <div className="text-gray-400 text-sm">
                    {mostFrequentCategory.percentage.toFixed(1)}% of total spending
                  </div>
                </div>
              )}

              <div className="p-4 bg-white/10 rounded-lg">
                <h3 className="text-lg font-medium text-white mb-2">Spending Frequency</h3>
                <div className="text-gray-300">
                  You spend an average of <span className="text-white font-bold">${avgExpense.toFixed(2)}</span> per transaction
                </div>
                {timeRange === 'month' && (
                  <div className="text-gray-400 text-sm mt-1">
                    Based on {filteredExpenses.length} transactions this month
                  </div>
                )}
              </div>

              {dailySpending.some(day => day.amount > 0) && (
                <div className="p-4 bg-white/10 rounded-lg">
                  <h3 className="text-lg font-medium text-white mb-3">Daily Trend (Last 30 Days)</h3>
                  <div className="h-32 flex items-end justify-between gap-1">
                    {dailySpending.slice(-10).map((day, index) => {
                      const maxAmount = Math.max(...dailySpending.map(d => d.amount));
                      const height = maxAmount > 0 ? (day.amount / maxAmount) * 100 : 0;
                      
                      return (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <div 
                            className="w-full bg-blue-500 rounded-t transition-all duration-1000 hover:bg-blue-400"
                            style={{ height: `${Math.max(height, 2)}%` }}
                            title={`${day.date}: $${day.amount.toFixed(2)}`}
                          ></div>
                          <div className="text-xs text-gray-400 mt-1 transform -rotate-45">
                            {day.date.split(' ')[1]}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Reports Page
// Reports Page
const ReportsPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [dateRange, setDateRange] = useState('last30');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [reportType, setReportType] = useState('summary');

  const categories = [
    'Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 
    'Healthcare', 'Education', 'Travel', 'Other'
  ];

  const categoryColors = {
    Food: '#ef4444',
    Transportation: '#3b82f6',
    Entertainment: '#8b5cf6',
    Shopping: '#10b981',
    Bills: '#f59e0b',
    Healthcare: '#ec4899',
    Education: '#6366f1',
    Travel: '#f97316',
    Other: '#6b7280'
  };

  // Load expenses from storage
  useEffect(() => {
    const storedExpenses = sessionStorage.getItem('expenses');
    if (storedExpenses) {
      setExpenses(JSON.parse(storedExpenses));
    }
  }, []);

  // Filter expenses based on date range and categories
  const getFilteredExpenses = () => {
    const now = new Date();
    let startDate = new Date();
    
    switch (dateRange) {
      case 'last7':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'last30':
        startDate.setDate(now.getDate() - 30);
        break;
      case 'last90':
        startDate.setDate(now.getDate() - 90);
        break;
      case 'thisMonth':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      case 'lastMonth':
        startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const endDate = new Date(now.getFullYear(), now.getMonth(), 0);
        return expenses.filter(expense => {
          const expenseDate = new Date(expense.date);
          return expenseDate >= startDate && expenseDate <= endDate &&
                 (selectedCategories.length === 0 || selectedCategories.includes(expense.category));
        });
      case 'thisYear':
        startDate = new Date(now.getFullYear(), 0, 1);
        break;
      default:
        startDate.setDate(now.getDate() - 30);
    }
    
    return expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate >= startDate &&
             (selectedCategories.length === 0 || selectedCategories.includes(expense.category));
    });
  };

  const filteredExpenses = getFilteredExpenses();

  // Calculate summary statistics
  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const averageExpense = filteredExpenses.length > 0 ? totalAmount / filteredExpenses.length : 0;
  
  // Category breakdown
  const categoryBreakdown = categories.map(category => {
    const categoryExpenses = filteredExpenses.filter(expense => expense.category === category);
    const total = categoryExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const count = categoryExpenses.length;
    const percentage = totalAmount > 0 ? (total / totalAmount) * 100 : 0;
    
    return {
      category,
      total,
      count,
      percentage,
      color: categoryColors[category]
    };
  }).filter(item => item.total > 0).sort((a, b) => b.total - a.total);

  // Daily spending trend
  const getDailyTrend = () => {
    const dailyData = {};
    filteredExpenses.forEach(expense => {
      const date = expense.date;
      dailyData[date] = (dailyData[date] || 0) + expense.amount;
    });
    
    return Object.entries(dailyData)
      .map(([date, amount]) => ({ date, amount }))
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(-14); // Last 14 days
  };

  const dailyTrend = getDailyTrend();

  // Monthly comparison
  const getMonthlyComparison = () => {
    const now = new Date();
    const currentMonth = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getMonth() === now.getMonth() && 
             expenseDate.getFullYear() === now.getFullYear();
    }).reduce((sum, expense) => sum + expense.amount, 0);

    const lastMonth = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      return expenseDate.getMonth() === lastMonthDate.getMonth() && 
             expenseDate.getFullYear() === lastMonthDate.getFullYear();
    }).reduce((sum, expense) => sum + expense.amount, 0);

    return { currentMonth, lastMonth };
  };

  const monthlyComparison = getMonthlyComparison();
  const monthlyChange = monthlyComparison.lastMonth > 0 
    ? ((monthlyComparison.currentMonth - monthlyComparison.lastMonth) / monthlyComparison.lastMonth) * 100 
    : 0;

  // Export functionality
  const exportToCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Amount'];
    const csvContent = [
      headers.join(','),
      ...filteredExpenses.map(expense => 
        [expense.date, `"${expense.description}"`, expense.category, expense.amount].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `expense-report-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="p-6 relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-32 h-32 bg-purple-500/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-blue-500/10 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <PieChart className="text-purple-400" />
            Expense Reports
          </h1>
          <p className="text-gray-300">Analyze your spending patterns and trends</p>
        </div>
        
        <div className="flex flex-wrap gap-3 mt-4 lg:mt-0">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="p-2 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-purple-500 text-white text-sm"
          >
            <option value="last7" className="bg-gray-800">Last 7 Days</option>
            <option value="last30" className="bg-gray-800">Last 30 Days</option>
            <option value="last90" className="bg-gray-800">Last 90 Days</option>
            <option value="thisMonth" className="bg-gray-800">This Month</option>
            <option value="lastMonth" className="bg-gray-800">Last Month</option>
            <option value="thisYear" className="bg-gray-800">This Year</option>
          </select>
          
          <button
            onClick={exportToCSV}
            className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 text-sm font-medium"
            disabled={filteredExpenses.length === 0}
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 relative z-10">
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Total Spent</p>
              <p className="text-2xl font-bold text-white">${totalAmount.toFixed(2)}</p>
            </div>
            <DollarSign className="text-green-400 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Transactions</p>
              <p className="text-2xl font-bold text-white">{filteredExpenses.length}</p>
            </div>
            <Tag className="text-blue-400 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Average Expense</p>
              <p className="text-2xl font-bold text-white">${averageExpense.toFixed(2)}</p>
            </div>
            <BarChart3 className="text-purple-400 w-8 h-8" />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-300 text-sm font-medium">Monthly Change</p>
              <p className={`text-2xl font-bold ${monthlyChange >= 0 ? 'text-red-400' : 'text-green-400'}`}>
                {monthlyChange >= 0 ? '+' : ''}{monthlyChange.toFixed(1)}%
              </p>
            </div>
            {monthlyChange >= 0 ? 
              <TrendingUp className="text-red-400 w-8 h-8" /> : 
              <TrendingDown className="text-green-400 w-8 h-8" />
            }
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Category Breakdown */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20">
          <h2 className="text-xl font-semibold text-white mb-6">Category Breakdown</h2>
          
          {categoryBreakdown.length > 0 ? (
            <div className="space-y-4">
              {categoryBreakdown.map((item, index) => (
                <div key={item.category} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-white font-medium">{item.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold">${item.total.toFixed(2)}</div>
                      <div className="text-gray-400 text-sm">{item.count} transactions</div>
                    </div>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${item.percentage}%`, 
                        backgroundColor: item.color,
                        animationDelay: `${index * 100}ms`
                      }}
                    ></div>
                  </div>
                  <div className="text-right text-gray-400 text-sm">
                    {item.percentage.toFixed(1)}% of total
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <PieChart className="mx-auto text-gray-400 mb-2" size={48} />
              <p className="text-gray-300">No expenses found for selected criteria</p>
            </div>
          )}
        </div>

        {/* Daily Spending Trend */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20">
          <h2 className="text-xl font-semibold text-white mb-6">Daily Spending Trend (Last 14 Days)</h2>
          
          {dailyTrend.length > 0 ? (
            <div className="space-y-3">
              {dailyTrend.map((day, index) => {
                const maxAmount = Math.max(...dailyTrend.map(d => d.amount));
                const barWidth = maxAmount > 0 ? (day.amount / maxAmount) * 100 : 0;
                
                return (
                  <div key={day.date} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300 text-sm">
                        {new Date(day.date).toLocaleDateString()}
                      </span>
                      <span className="text-white font-semibold">
                        ${day.amount.toFixed(2)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-700"
                        style={{ 
                          width: `${barWidth}%`,
                          animationDelay: `${index * 50}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <BarChart3 className="mx-auto text-gray-400 mb-2" size={48} />
              <p className="text-gray-300">No daily data available</p>
            </div>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="mt-8 bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 relative z-10">
        <h2 className="text-xl font-semibold text-white mb-4">Filter by Categories</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryToggle(category)}
              className={`px-3 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedCategories.includes(category) || selectedCategories.length === 0
                  ? 'bg-white/20 text-white border border-white/30' 
                  : 'bg-white/10 text-gray-400 border border-white/10 hover:bg-white/15'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        {selectedCategories.length > 0 && (
          <button
            onClick={() => setSelectedCategories([])}
            className="mt-3 text-purple-400 hover:text-purple-300 text-sm underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Recent Transactions */}
      {filteredExpenses.length > 0 && (
        <div className="mt-8 bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 relative z-10">
          <h2 className="text-xl font-semibold text-white mb-4">Recent Transactions</h2>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {filteredExpenses.slice(0, 10).map(expense => (
              <div key={expense.id} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: categoryColors[expense.category] }}
                  ></div>
                  <div>
                    <p className="text-white font-medium">{expense.description}</p>
                    <p className="text-gray-400 text-sm">{expense.date} • {expense.category}</p>
                  </div>
                </div>
                <span className="text-white font-bold">${expense.amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Settings Page

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState({
    currency: 'USD',
    theme: 'dark',
    notifications: true,
    autoBackup: false,
    weekStart: 'monday',
    budgetAlert: true,
    monthlyBudget: 1000,
    exportFormat: 'json'
  });
  const [customCategories, setCustomCategories] = useState([]);
  const [newCategory, setNewCategory] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [exportStatus, setExportStatus] = useState('');
  const { user } = React.useContext(AuthContext);

  // Load settings on component mount
  useEffect(() => {
    const storedSettings = sessionStorage.getItem('userSettings');
    if (storedSettings) {
      setSettings(JSON.parse(storedSettings));
    }
    
    const storedCategories = sessionStorage.getItem('customCategories');
    if (storedCategories) {
      setCustomCategories(JSON.parse(storedCategories));
    }
  }, []);

  // Save settings when changed
  useEffect(() => {
    sessionStorage.setItem('userSettings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    sessionStorage.setItem('customCategories', JSON.stringify(customCategories));
  }, [customCategories]);

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const addCustomCategory = () => {
    if (newCategory.trim() && !customCategories.includes(newCategory.trim())) {
      setCustomCategories(prev => [...prev, newCategory.trim()]);
      setNewCategory('');
    }
  };

  const removeCustomCategory = (category) => {
    setCustomCategories(prev => prev.filter(cat => cat !== category));
    setShowDeleteConfirm(null);
  };

  const exportData = () => {
    const expenses = JSON.parse(sessionStorage.getItem('expenses') || '[]');
    const data = {
      expenses,
      settings,
      customCategories,
      exportDate: new Date().toISOString(),
      user: user.email
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    setExportStatus('Data exported successfully!');
    setTimeout(() => setExportStatus(''), 3000);
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      sessionStorage.removeItem('expenses');
      sessionStorage.removeItem('userSettings');
      sessionStorage.removeItem('customCategories');
      setSettings({
        currency: 'USD',
        theme: 'dark',
        notifications: true,
        autoBackup: false,
        weekStart: 'monday',
        budgetAlert: true,
        monthlyBudget: 1000,
        exportFormat: 'json'
      });
      setCustomCategories([]);
      alert('All data cleared successfully!');
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'categories', label: 'Categories', icon: Tag },
    { id: 'data', label: 'Data Management', icon: BarChart3 }
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-300">Customize your expense tracking experience</p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 mb-6">
        <div className="flex flex-wrap border-b border-white/20">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'text-white bg-white/10 border-b-2 border-blue-500'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{user.name}</h3>
                  <p className="text-gray-300">{user.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <h4 className="text-white font-medium mb-2">Account Type</h4>
                  <p className="text-gray-300">Free Account</p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <h4 className="text-white font-medium mb-2">Member Since</h4>
                  <p className="text-gray-300">Today</p>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg">
                <h4 className="text-blue-300 font-medium mb-2">Profile Settings</h4>
                <p className="text-gray-300 text-sm mb-4">Update your profile information and preferences.</p>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
                  Edit Profile
                </button>
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Currency Selection */}
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <label className="block text-white font-medium mb-2">Currency</label>
                  <select
                    value={settings.currency}
                    onChange={(e) => updateSetting('currency', e.target.value)}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  >
                    <option value="USD" className="bg-gray-800">USD ($)</option>
                    <option value="EUR" className="bg-gray-800">EUR (€)</option>
                    <option value="GBP" className="bg-gray-800">GBP (£)</option>
                    <option value="INR" className="bg-gray-800">INR (₹)</option>
                    <option value="JPY" className="bg-gray-800">JPY (¥)</option>
                  </select>
                </div>

                {/* Week Start */}
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <label className="block text-white font-medium mb-2">Week Starts On</label>
                  <select
                    value={settings.weekStart}
                    onChange={(e) => updateSetting('weekStart', e.target.value)}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  >
                    <option value="monday" className="bg-gray-800">Monday</option>
                    <option value="sunday" className="bg-gray-800">Sunday</option>
                  </select>
                </div>

                {/* Monthly Budget */}
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <label className="block text-white font-medium mb-2">Monthly Budget</label>
                  <input
                    type="number"
                    value={settings.monthlyBudget}
                    onChange={(e) => updateSetting('monthlyBudget', parseFloat(e.target.value))}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                    placeholder="1000"
                  />
                </div>

                {/* Export Format */}
                <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                  <label className="block text-white font-medium mb-2">Export Format</label>
                  <select
                    value={settings.exportFormat}
                    onChange={(e) => updateSetting('exportFormat', e.target.value)}
                    className="w-full p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  >
                    <option value="json" className="bg-gray-800">JSON</option>
                    <option value="csv" className="bg-gray-800">CSV</option>
                  </select>
                </div>
              </div>

              {/* Toggle Settings */}
              <div className="space-y-4">
                <h4 className="text-white font-medium">Notifications & Alerts</h4>
                {[
                  { key: 'notifications', label: 'Enable Notifications', description: 'Get notified about your expenses' },
                  { key: 'budgetAlert', label: 'Budget Alerts', description: 'Alert when approaching budget limit' },
                  { key: 'autoBackup', label: 'Auto Backup', description: 'Automatically backup your data' }
                ].map(setting => (
                  <div key={setting.key} className="bg-white/5 p-4 rounded-lg border border-white/10 flex items-center justify-between">
                    <div>
                      <h5 className="text-white font-medium">{setting.label}</h5>
                      <p className="text-gray-400 text-sm">{setting.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings[setting.key]}
                        onChange={(e) => updateSetting(setting.key, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Categories Tab */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-white font-medium mb-4">Manage Categories</h4>
                <div className="flex gap-3 mb-6">
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="Add new category"
                    className="flex-1 p-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                    onKeyPress={(e) => e.key === 'Enter' && addCustomCategory()}
                  />
                  <button
                    onClick={addCustomCategory}
                    className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <PlusCircle size={18} />
                    Add
                  </button>
                </div>
              </div>

              <div>
                <h5 className="text-gray-300 font-medium mb-3">Default Categories</h5>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                  {['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Healthcare', 'Education', 'Travel', 'Other'].map(category => (
                    <div key={category} className="bg-white/5 p-3 rounded-lg border border-white/10 flex items-center justify-between">
                      <span className="text-white">{category}</span>
                      <Tag className="text-gray-400" size={16} />
                    </div>
                  ))}
                </div>
              </div>

              {customCategories.length > 0 && (
                <div>
                  <h5 className="text-gray-300 font-medium mb-3">Custom Categories</h5>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {customCategories.map(category => (
                      <div key={category} className="bg-white/5 p-3 rounded-lg border border-white/10 flex items-center justify-between">
                        <span className="text-white">{category}</span>
                        <button
                          onClick={() => setShowDeleteConfirm(category)}
                          className="text-red-400 hover:text-red-300 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Delete Confirmation Modal */}
              {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                  <div className="bg-gray-800 p-6 rounded-xl border border-white/20 max-w-md w-full mx-4">
                    <h3 className="text-white font-semibold mb-4">Delete Category</h3>
                    <p className="text-gray-300 mb-6">
                      Are you sure you want to delete "{showDeleteConfirm}"? This action cannot be undone.
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => removeCustomCategory(showDeleteConfirm)}
                        className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => setShowDeleteConfirm(null)}
                        className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Data Management Tab */}
          {activeTab === 'data' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Export Data */}
                <div className="bg-green-500/10 border border-green-500/20 p-6 rounded-lg">
                  <h4 className="text-green-300 font-medium mb-2 flex items-center gap-2">
                    <BarChart3 size={20} />
                    Export Data
                  </h4>
                  <p className="text-gray-300 text-sm mb-4">
                    Download all your expense data as a backup file.
                  </p>
                  <button
                    onClick={exportData}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors"
                  >
                    Export All Data
                  </button>
                  {exportStatus && (
                    <p className="text-green-300 text-sm mt-2">{exportStatus}</p>
                  )}
                </div>

                {/* Import Data */}
                <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-lg">
                  <h4 className="text-blue-300 font-medium mb-2 flex items-center gap-2">
                    <PlusCircle size={20} />
                    Import Data
                  </h4>
                  <p className="text-gray-300 text-sm mb-4">
                    Import expense data from a backup file.
                  </p>
                  <input
                    type="file"
                    accept=".json"
                    className="w-full text-white bg-white/10 border border-white/20 rounded-lg p-2 text-sm"
                  />
                </div>

                {/* Clear Data */}
                <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-lg">
                  <h4 className="text-red-300 font-medium mb-2 flex items-center gap-2">
                    <Trash2 size={20} />
                    Clear All Data
                  </h4>
                  <p className="text-gray-300 text-sm mb-4">
                    Permanently delete all expenses and settings. This cannot be undone.
                  </p>
                  <button
                    onClick={clearAllData}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition-colors"
                  >
                    Clear All Data
                  </button>
                </div>

                {/* Data Statistics */}
                <div className="bg-purple-500/10 border border-purple-500/20 p-6 rounded-lg">
                  <h4 className="text-purple-300 font-medium mb-2 flex items-center gap-2">
                    <PieChart size={20} />
                    Data Statistics
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-300">
                      <span>Total Expenses:</span>
                      <span>{JSON.parse(sessionStorage.getItem('expenses') || '[]').length}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Custom Categories:</span>
                      <span>{customCategories.length}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Storage Used:</span>
                      <span>~{Math.round(JSON.stringify({
                        expenses: JSON.parse(sessionStorage.getItem('expenses') || '[]'),
                        settings,
                        customCategories
                      }).length / 1024)}KB</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


// Main Product Component
const Product = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  
  return (
    <AuthProvider>
      <AuthContext.Consumer>
        {({ user, logout, isLoading }) => {
          if (isLoading) {
            return (
              <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
              </div>
            );
          }

          if (!user) {
            return <LoginPage />;
          }

          const renderPage = () => {
            switch (currentPage) {
              case 'dashboard':
                return <Dashboard />;
              case 'analytics':
                return <AnalyticsPage />;
              case 'reports':
                return <ReportsPage />;
              case 'settings':
                return <SettingsPage />;
              default:
                return <Dashboard />;
            }
          };

          return (
            <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
              <Navigation 
                currentPage={currentPage} 
                setCurrentPage={setCurrentPage}
                user={user}
                logout={logout}
              />
              <main>
                {renderPage()}
              </main>
            </div>
          );
        }}
      </AuthContext.Consumer>
    </AuthProvider>
  );
};

export default Product;