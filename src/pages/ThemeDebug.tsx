import React, { useEffect, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeDebug: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [htmlClass, setHtmlClass] = useState('');

  useEffect(() => {
    const updateHtmlClass = () => {
      setHtmlClass(document.documentElement.className);
    };
    
    updateHtmlClass();
    
    // Watch for changes
    const observer = new MutationObserver(updateHtmlClass);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900 p-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Theme Debug Page
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Theme Info */}
          <div className="bg-white dark:bg-dark-800 p-6 rounded-lg shadow transition-colors duration-300">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Theme Information
            </h2>
            <div className="space-y-2">
              <p className="text-gray-600 dark:text-gray-300">
                <span className="font-medium">Current Theme:</span> 
                <span className="ml-2 font-mono bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">
                  {theme}
                </span>
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <span className="font-medium">HTML Classes:</span> 
                <span className="ml-2 font-mono bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">
                  {htmlClass || 'none'}
                </span>
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <span className="font-medium">Has Dark Class:</span> 
                <span className="ml-2 font-mono bg-gray-100 dark:bg-dark-700 px-2 py-1 rounded">
                  {htmlClass.includes('dark') ? 'Yes' : 'No'}
                </span>
              </p>
            </div>
          </div>

          {/* Test Elements */}
          <div className="bg-white dark:bg-dark-800 p-6 rounded-lg shadow transition-colors duration-300">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Test Elements
            </h2>
            <div className="space-y-4">
              <div className="p-4 bg-gray-100 dark:bg-dark-700 rounded transition-colors duration-300">
                <p className="text-gray-900 dark:text-white">
                  This should change color in dark mode
                </p>
              </div>
              <button
                onClick={toggleTheme}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors duration-300"
              >
                Toggle Theme
              </button>
            </div>
          </div>

          {/* Color Palette */}
          <div className="bg-white dark:bg-dark-800 p-6 rounded-lg shadow transition-colors duration-300">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Color Palette
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-gray-50 dark:bg-dark-700 p-2 rounded text-xs text-gray-900 dark:text-white">
                gray-50 / dark-700
              </div>
              <div className="bg-gray-100 dark:bg-dark-600 p-2 rounded text-xs text-gray-900 dark:text-white">
                gray-100 / dark-600
              </div>
              <div className="bg-gray-200 dark:bg-dark-500 p-2 rounded text-xs text-gray-900 dark:text-white">
                gray-200 / dark-500
              </div>
              <div className="bg-gray-300 dark:bg-dark-400 p-2 rounded text-xs text-gray-900 dark:text-white">
                gray-300 / dark-400
              </div>
            </div>
          </div>

          {/* Console Output */}
          <div className="bg-white dark:bg-dark-800 p-6 rounded-lg shadow transition-colors duration-300">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Console Output
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Check the browser console for debug messages when toggling theme.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeDebug;
