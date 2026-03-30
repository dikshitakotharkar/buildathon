/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { ExpenseList } from "./components/ExpenseList";
import { Summary } from "./components/Summary";
import { Settings } from "./components/Settings";
import { ExpenseForm } from "./components/ExpenseForm";
import { useExpenses } from "./hooks/useExpenses";
import { Expense } from "./types";

export default function App() {
  const { state, addExpense, updateExpense, deleteExpense, setMonthlyLimit } = useExpenses();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const handleAddExpense = () => {
    setEditingExpense(null);
    setIsFormOpen(true);
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setIsFormOpen(true);
  };

  const handleSubmitExpense = (expenseData: Omit<Expense, "id">) => {
    if (editingExpense) {
      updateExpense(editingExpense.id, expenseData);
    } else {
      addExpense(expenseData);
    }
    setIsFormOpen(false);
  };

  const handleDeleteExpense = (id: string) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      deleteExpense(id);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <Dashboard 
            state={state} 
            onAddExpense={handleAddExpense} 
            onEditExpense={handleEditExpense}
            onDeleteExpense={handleDeleteExpense}
          />
        );
      case "expenses":
        return (
          <ExpenseList 
            expenses={state.expenses} 
            onEdit={handleEditExpense} 
            onDelete={handleDeleteExpense} 
          />
        );
      case "summary":
        return <Summary state={state} />;
      case "settings":
        return <Settings state={state} onSetMonthlyLimit={setMonthlyLimit} />;
      default:
        return <Dashboard state={state} onAddExpense={handleAddExpense} onEditExpense={handleEditExpense} onDeleteExpense={handleDeleteExpense} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
      
      <ExpenseForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSubmit={handleSubmitExpense}
        initialData={editingExpense}
      />
    </Layout>
  );
}
