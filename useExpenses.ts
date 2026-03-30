import { useState, useEffect, useCallback } from "react";
import { Expense, AppState } from "../types";
import { INITIAL_EXPENSES, DEFAULT_MONTHLY_LIMIT, INITIAL_CATEGORY_BUDGETS } from "../constants";

const STORAGE_KEY = "the_ledger_state";

export function useExpenses() {
  const [state, setState] = useState<AppState>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error("Failed to parse stored state", e);
      }
    }
    return {
      expenses: INITIAL_EXPENSES,
      monthlyLimit: DEFAULT_MONTHLY_LIMIT,
      categoryBudgets: INITIAL_CATEGORY_BUDGETS
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addExpense = useCallback((expense: Omit<Expense, "id">) => {
    const newExpense: Expense = {
      ...expense,
      id: Math.random().toString(36).substring(2, 9)
    };
    setState(prev => ({
      ...prev,
      expenses: [newExpense, ...prev.expenses]
    }));
  }, []);

  const updateExpense = useCallback((id: string, updates: Partial<Expense>) => {
    setState(prev => ({
      ...prev,
      expenses: prev.expenses.map(exp => exp.id === id ? { ...exp, ...updates } : exp)
    }));
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      expenses: prev.expenses.filter(exp => exp.id !== id)
    }));
  }, []);

  const setMonthlyLimit = useCallback((limit: number) => {
    setState(prev => ({ ...prev, monthlyLimit: limit }));
  }, []);

  return {
    state,
    addExpense,
    updateExpense,
    deleteExpense,
    setMonthlyLimit
  };
}
