import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Download,
  FileText,
  Users,
  Building2,
  Wallet,
  PieChart,
  BarChart3
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart as RePieChart, Pie, Cell } from 'recharts';
import { formatCurrency, formatCurrencyAbbreviated } from '../utils/formatters';

const monthlyRevenue = [
  { month: 'Jan', income: 425000, expenses: 180000, profit: 245000 },
  { month: 'Feb', income: 468000, expenses: 195000, profit: 273000 },
  { month: 'Mar', income: 512000, expenses: 210000, profit: 302000 },
  { month: 'Apr', income: 485000, expenses: 205000, profit: 280000 },
  { month: 'May', income: 545000, expenses: 225000, profit: 320000 },
  { month: 'Jun', income: 598000, expenses: 240000, profit: 358000 },
];

const branchRevenue = [
  { name: 'Main Branch', value: 456780, color: '#3b82f6' },
  { name: 'Northside', value: 389450, color: '#8b5cf6' },
  { name: 'Eastside', value: 298340, color: '#10b981' },
  { name: 'Westside', value: 201320, color: '#f59e0b' },
];

const doctorRevenue = [
  { name: 'Dr. Sarah Johnson', patients: 156, revenue: 524000, consultationFee: 28000 },
  { name: 'Dr. Michael Brown', patients: 142, revenue: 478000, consultationFee: 25000 },
  { name: 'Dr. James Lee', patients: 128, revenue: 412000, consultationFee: 22000 },
  { name: 'Dr. Emily Davis', patients: 115, revenue: 385000, consultationFee: 20000 },
];

const expenseCategories = [
  { name: 'Salaries', value: 450000, color: '#3b82f6' },
  { name: 'Supplies', value: 280000, color: '#8b5cf6' },
  { name: 'Lab Costs', value: 185000, color: '#10b981' },
  { name: 'Utilities', value: 95000, color: '#f59e0b' },
  { name: 'Marketing', value: 65000, color: '#ec4899' },
  { name: 'Others', value: 120000, color: '#6366f1' },
];

export function FinancialReports() {
  const [timePeriod, setTimePeriod] = useState<'day' | 'month' | 'year'>('month');

  const totalIncome = monthlyRevenue.reduce((acc, item) => acc + item.income, 0);
  const totalExpenses = monthlyRevenue.reduce((acc, item) => acc + item.expenses, 0);
  const totalProfit = totalIncome - totalExpenses;

  return (
    <div className="min-h-full bg-gradient-to-br from-slate-50 via-yellow-50 to-slate-100 p-4 md:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/30"
            >
              <DollarSign size={32} className="text-white" />
            </motion.div>
            <div>
              <h1 className="text-3xl text-slate-900">Financial Reports</h1>
              <p className="text-slate-600">Comprehensive financial analytics and insights</p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex gap-2 bg-white rounded-xl p-1 shadow-md">
              {['day', 'month', 'year'].map((period) => (
                <motion.button
                  key={period}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setTimePeriod(period as typeof timePeriod)}
                  className={`px-4 py-2 rounded-lg transition-all text-sm ${
                    timePeriod === period
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </motion.button>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              <Download size={20} />
              <span>Export Report</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { 
            label: 'Total Income', 
            value: formatCurrencyAbbreviated(totalIncome), 
            change: '+12.5%',
            isPositive: true,
            icon: TrendingUp, 
            color: 'from-green-500 to-emerald-500',
            bgColor: 'from-green-50 to-emerald-50'
          },
          { 
            label: 'Total Expenses', 
            value: formatCurrencyAbbreviated(totalExpenses), 
            change: '+8.2%',
            isPositive: false,
            icon: TrendingDown, 
            color: 'from-red-500 to-pink-500',
            bgColor: 'from-red-50 to-pink-50'
          },
          { 
            label: 'Net Profit', 
            value: formatCurrencyAbbreviated(totalProfit), 
            change: '+15.8%',
            isPositive: true,
            icon: DollarSign, 
            color: 'from-blue-500 to-cyan-500',
            bgColor: 'from-blue-50 to-cyan-50'
          },
          { 
            label: 'Profit Margin', 
            value: `${((totalProfit / totalIncome) * 100).toFixed(1)}%`, 
            change: '+2.1%',
            isPositive: true,
            icon: PieChart, 
            color: 'from-purple-500 to-pink-500',
            bgColor: 'from-purple-50 to-pink-50'
          },
        ].map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className={`relative overflow-hidden bg-gradient-to-br ${metric.bgColor} rounded-2xl p-6 shadow-lg border border-slate-200/50`}
          >
            <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className={`w-full h-full bg-gradient-to-br ${metric.color} rounded-full blur-3xl`}
              />
            </div>

            <div className="relative z-10">
              <div className={`w-12 h-12 bg-gradient-to-br ${metric.color} rounded-xl flex items-center justify-center mb-4 shadow-md`}>
                <metric.icon size={24} className="text-white" />
              </div>
              <p className="text-slate-600 text-sm mb-1">{metric.label}</p>
              <h3 className="text-3xl text-slate-900 mb-2">{metric.value}</h3>
              <div className="flex items-center gap-1">
                {metric.isPositive ? (
                  <TrendingUp size={16} className="text-green-600" />
                ) : (
                  <TrendingDown size={16} className="text-red-600" />
                )}
                <span className={`text-sm ${metric.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change}
                </span>
                <span className="text-slate-500 text-sm ml-1">vs last period</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Revenue & Expenses Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl text-slate-900 mb-1">Income vs Expenses</h3>
              <p className="text-slate-600 text-sm">Monthly financial overview</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"
            >
              <BarChart3 size={24} className="text-white" />
            </motion.div>
          </div>

          <div className="h-80 min-h-[320px]">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '12px' }} />
                <YAxis stroke="#64748b" style={{ fontSize: '12px' }} tickFormatter={(value) => `₹${value / 1000}K`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, '']}
                />
                <Legend />
                <Bar dataKey="income" fill="#10b981" radius={[8, 8, 0, 0]} name="Income" />
                <Bar dataKey="expenses" fill="#ef4444" radius={[8, 8, 0, 0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl text-slate-900 mb-1">Revenue by Branch</h3>
              <p className="text-slate-600 text-sm">Branch-wise revenue distribution</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30"
            >
              <Building2 size={24} className="text-white" />
            </motion.div>
          </div>

          <div className="h-80 min-h-[320px]">
            <ResponsiveContainer width="100%" height={320}>
              <RePieChart>
                <Pie
                  data={branchRevenue}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                  animationDuration={1000}
                >
                  {branchRevenue.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
                />
              </RePieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Doctor Revenue */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50 mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl text-slate-900 mb-1">Doctor Performance</h3>
            <p className="text-slate-600 text-sm">Revenue tracking and consultation fees</p>
          </div>
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30"
          >
            <Users size={24} className="text-white" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctorRevenue.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200/50"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white">
                  {doctor.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <h4 className="text-slate-900">{doctor.name}</h4>
                  <p className="text-xs text-slate-600">{doctor.patients} patients</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="bg-white/60 rounded-lg p-3">
                  <p className="text-xs text-slate-600 mb-1">Total Revenue</p>
                  <p className="text-xl text-slate-900">₹{(doctor.revenue / 1000).toFixed(0)}K</p>
                </div>
                <div className="bg-white/60 rounded-lg p-3">
                  <p className="text-xs text-slate-600 mb-1">Consultation Fee</p>
                  <p className="text-xl text-slate-900">₹{(doctor.consultationFee / 1000).toFixed(0)}K</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Expense Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl text-slate-900 mb-1">Expense Breakdown</h3>
            <p className="text-slate-600 text-sm">Detailed expense categorization</p>
          </div>
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30"
          >
            <Wallet size={24} className="text-white" />
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {expenseCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-50 rounded-xl p-4 border border-slate-200/50 text-center"
            >
              <div
                className="w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center"
                style={{ backgroundColor: `${category.color}20` }}
              >
                <div
                  className="w-6 h-6 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
              </div>
              <p className="text-xs text-slate-600 mb-1">{category.name}</p>
              <p className="text-lg text-slate-900">₹{(category.value / 1000).toFixed(0)}K</p>
              <p className="text-xs text-slate-500">
                {((category.value / totalExpenses) * 100).toFixed(1)}%
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}