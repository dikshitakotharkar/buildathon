export type Category = 
  | "Food" 
  | "Transport" 
  | "Housing" 
  | "Entertainment" 
  | "Utilities" 
  | "Shopping" 
  | "Health" 
  | "Other";

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string; // ISO string
  category: Category;
  note?: string;
}

export interface CategoryBudget {
  category: Category;
  limit: number;
}

export interface AppState {
  expenses: Expense[];
  monthlyLimit: number;
  categoryBudgets: CategoryBudget[];
}
