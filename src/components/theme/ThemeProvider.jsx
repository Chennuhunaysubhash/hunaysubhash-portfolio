import { useEffect, useState, useCallback } from 'react';
import { ThemeContext } from './ThemeContext';

export function ThemeProvider({ children }) {
  const isClient = typeof window !== 'undefined';

  const [theme, setTheme] = useState(() => {
    if (isClient) {
      const stored = localStorage.getItem('theme');
      if (stored) return stored;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  const [mounted] = useState(isClient);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme, mounted]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  const value = { theme, setTheme, toggleTheme, mounted };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}