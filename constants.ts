import { 
  Utensils, 
  Car, 
  Home, 
  Gamepad2, 
  Zap, 
  ShoppingBag, 
  HeartPulse, 
  MoreHorizontal 
} from "lucide-react";
import { Category, Expense, CategoryBudget } from "./types";

export const CATEGORIES: Category[] = [
  "Food",
  "Transport",
  "Housing",
  "Entertainment",
  "Utilities",
  "Shopping",
  "Health",
  "Other"
];

export const CATEGORY_ICONS: Record<Category, any> = {
  Food: Utensils,
  Transport: Car,
  Housing: Home,
  Entertainment: Gamepad2,
  Utilities: Zap,
  Shopping: ShoppingBag,
  Health: HeartPulse,
  Other: MoreHorizontal
};

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: "#F97316", // orange-500
  Transport: "#3B82F6", // blue-500
  Housing: "#6366F1", // indigo-500
  Entertainment: "#A855F7", // purple-500
  Utilities: "#22C55E", // green-500
  Shopping: "#EC4899", // pink-500
  Health: "#EF4444", // red-500
  Other: "#64748B" // slate-500
};

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: "1",
    description: "Whole Foods Market",
    amount: 142.50,
    date: "2026-03-24",
    category: "Food",
    note: "Weekly supplies"
  },
  {
    id: "2",
    description: "Le Petit Bistro",
    amount: 86.00,
    date: "2026-03-23",
    category: "Food",
    note: "Client dinner"
  },
  {
    id: "3",
    description: "Uber Technologies",
    amount: 24.15,
    date: "2026-03-22",
    category: "Transport",
    note: "To airport"
  },
  {
    id: "4",
    description: "Consolidated Edison",
    amount: 312.40,
    date: "2026-03-20",
    category: "Utilities",
    note: "Electricity bill"
  }
];

export const INITIAL_CATEGORY_BUDGETS: CategoryBudget[] = [
  { category: "Food", limit: 800 },
  { category: "Transport", limit: 300 },
  { category: "Housing", limit: 2000 },
  { category: "Entertainment", limit: 400 },
  { category: "Utilities", limit: 500 },
  { category: "Shopping", limit: 600 },
  { category: "Health", limit: 200 },
  { category: "Other", limit: 200 }
];

export const DEFAULT_MONTHLY_LIMIT = 6000;
