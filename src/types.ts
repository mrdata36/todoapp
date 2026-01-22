// src/types.ts
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
  completedAt?: number;
}

export type FilterType = 'all' | 'active' | 'completed';

export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}