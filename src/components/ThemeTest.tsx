import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeTest: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="fixed bottom-4 right-4 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg p-4 shadow-lg">
      <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
        Theme Debug
      </h3>
      <p className="text-xs text-gray-600 dark:text-gray-300 mb-2">
        Current theme: <span className="font-mono">{theme}</span>
      </p>
      <p className="text-xs text-gray-600 dark:text-gray-300 mb-2">
        HTML class: <span className="font-mono">{document.documentElement.className}</span>
      </p>
      <button
        onClick={toggleTheme}
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default ThemeTest;
