import { Route, Routes } from 'react-router-dom';
import { useDarkMode } from './hooks/useDarkMode.js';
import NotFound from './pages/NotFound.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';

export default function App() {
  const { isDark, toggle } = useDarkMode();

  return (
    <Routes>
      <Route path="/" element={<PortfolioPage isDark={isDark} onToggleTheme={toggle} />} />
      <Route path="*" element={<NotFound isDark={isDark} onToggleTheme={toggle} />} />
    </Routes>
  );
}
