import React from "react";
import { TrendingUp, TrendingDown, DollarSign, Calendar, ArrowUpRight, ArrowDownRight, MoreVertical, Plus } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { format, startOfMonth, endOfMonth, isWithinInterval, parseISO } from "date-fns";
import { Expense, AppState } from "../types";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "../constants";
import { cn } from "../lib/utils";

interface DashboardProps {
  state: AppState;
  onAddExpense: () => void;
  onEditExpense: (expense: Expense) => void;
  onDeleteExpense: (id: string) => void;
}

export function Dashboard({ state, onAddExpense, onEditExpense, onDeleteExpense }: DashboardProps) {
  const currentMonth = new Date();
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const monthlyExpenses = state.expenses.filter(exp => 
    isWithinInterval(parseISO(exp.date), { start: monthStart, end: monthEnd })
  );

  const totalSpent = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remainingBudget = state.monthlyLimit - totalSpent;
  const budgetUsagePercent = Math.min((totalSpent / state.monthlyLimit) * 100, 100);

  // Chart data: Group by day for the current month
  const chartData = Array.from({ length: currentMonth.getDate() }, (_, i) => {
    const day = i + 1;
    const dateStr = format(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day), "yyyy-MM-dd");
    const amount = monthlyExpenses
      .filter(exp => exp.date === dateStr)
      .reduce((sum, exp) => sum + exp.amount, 0);
    return { day, amount };
  });

  const recentExpenses = state.expenses.slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white">Dashboard</h2>
          <p className="text-white/40 text-sm mt-1">Welcome back, here's your financial overview.</p>
        </div>
        <button
          onClick={onAddExpense}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold shadow-lg shadow-indigo-600/20 transition-all active:scale-95 group"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          Add Expense
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#151518] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign className="w-16 h-16 text-indigo-500" />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
            </div>
            <span className="text-white/60 font-medium">Total Spent</span>
          </div>
          <div className="text-3xl font-bold text-white mb-2">${totalSpent.toLocaleString()}</div>
          <div className="flex items-center gap-1 text-xs font-medium text-emerald-400">
            <ArrowUpRight className="w-3 h-3" />
            <span>+12.5% from last month</span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#151518] border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Calendar className="w-16 h-16 text-purple-500" />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-purple-500" />
            </div>
            <span className="text-white/60 font-medium">Remaining Budget</span>
          </div>
          <div className="text-3xl font-bold text-white mb-2">${remainingBudget.toLocaleString()}</div>
          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mt-4">
            <div 
              className={cn(
                "h-full transition-all duration-1000",
                budgetUsagePercent > 90 ? "bg-red-500" : budgetUsagePercent > 70 ? "bg-amber-500" : "bg-indigo-500"
              )}
              style={{ width: `${budgetUsagePercent}%` }}
            />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 border border-white/10 shadow-xl shadow-indigo-600/10 relative overflow-hidden group">
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-md">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <span className="text-white/80 font-medium">Monthly Limit</span>
          </div>
          <div className="text-3xl font-bold text-white mb-2">${state.monthlyLimit.toLocaleString()}</div>
          <p className="text-white/60 text-xs mt-2">Set in settings to track your goals.</p>
        </div>
      </div>

      {/* Chart and Recent Expenses */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 p-8 rounded-3xl bg-[#151518] border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white">Spending Overview</h3>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-white/60">
              <Calendar className="w-3.5 h-3.5" />
              {format(currentMonth, "MMMM yyyy")}
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  stroke="#ffffff20" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#ffffff40' }}
                />
                <YAxis 
                  stroke="#ffffff20" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  tick={{ fill: '#ffffff40' }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1A1A1E', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#6366f1' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorAmount)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Expenses */}
        <div className="p-8 rounded-3xl bg-[#151518] border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white">Recent Activity</h3>
            <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors">View All</button>
          </div>
          <div className="space-y-6">
            {recentExpenses.length > 0 ? (
              recentExpenses.map((expense) => {
                const Icon = CATEGORY_ICONS[expense.category as keyof typeof CATEGORY_ICONS];
                return (
                  <div key={expense.id} className="flex items-center gap-4 group">
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300"
                      style={{ backgroundColor: `${CATEGORY_COLORS[expense.category as keyof typeof CATEGORY_COLORS]}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: CATEGORY_COLORS[expense.category as keyof typeof CATEGORY_COLORS] }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-white truncate">{expense.description}</div>
                      <div className="text-xs text-white/40 mt-0.5">{expense.category} • {format(parseISO(expense.date), "MMM d")}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-white">-${expense.amount.toLocaleString()}</div>
                      <button 
                        onClick={() => onEditExpense(expense)}
                        className="text-[10px] text-white/20 hover:text-white/60 transition-colors mt-1"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12">
                <p className="text-white/20 text-sm italic">No recent expenses found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
