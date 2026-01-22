import React from 'react';
import { Moon, Sun } from 'lucide-react';


interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="flex items-center justify-between mb-8">
      <h1 className="text-2xl font-bold">
        Todo App
      </h1>

      <button onClick={toggleTheme} aria-label="Toggle Theme">
        {theme === 'light' ? (
          <Moon className="h-6 w-6 text-gray-800 dark:text-gray-200" />
        ) : <Sun className="h-6 w-6 text-gray-800 dark:text-gray-200" />}
      </button>
    </header>
  );
}