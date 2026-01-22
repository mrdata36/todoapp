import React from 'react';
import type { FilterType } from '../types';

interface FiltersProps {
  currentFilter: FilterType;
  setFilter: (filter: FilterType) => void;
  activeCount: number;
  onClearCompleted: () => void;
}

export const Filters: React.FC<FiltersProps> = ({ currentFilter, setFilter, activeCount, onClearCompleted }) => {
  const filters: FilterType[] = ['all', 'active', 'completed'];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 text-sm text-gray-500 dark:text-gray-400">
      <span>{activeCount} items left</span>
      <div className="flex gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setFilter(filter)}
            className={`px-3 py-1 rounded-md capitalize transition-colors ${
              currentFilter === filter
                ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
      <button
        onClick={onClearCompleted}
        className="hover:text-red-500 transition-colors"
      >
        Clear completed
      </button>
    </div>
  );
}