import { useEffect, useState } from 'react';

// Dark is the default; only an explicit "light" choice is remembered.
const getInitialTheme = () => {
  if (typeof window === 'undefined') return true;
  try {
    return localStorage.getItem('theme') !== 'light';
  } catch {
    return true;
  }
};

export function useDarkMode() {
  const [isDark, setIsDark] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      /* storage unavailable (private mode) — theme still applies for this visit */
    }
  }, [isDark]);

  return { isDark, toggle: () => setIsDark((current) => !current) };
}
