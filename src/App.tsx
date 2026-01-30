import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import { useThemeColors } from './hooks/useThemeColors';

const AppContent = () => {
  const colors = useThemeColors();

  return (
    <div
      className="flex flex-col min-h-screen"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        '--theme-primary': colors.primary,
        '--theme-primary-dark': colors.primaryDark,
        '--theme-primary-light': colors.primaryLight,
        '--theme-secondary': colors.secondary,
        '--theme-secondary-dark': colors.secondaryDark,
        '--theme-secondary-light': colors.secondaryLight,
        '--theme-background': colors.background,
        '--theme-background-secondary': colors.backgroundSecondary,
        '--theme-background-tertiary': colors.backgroundTertiary,
        '--theme-text': colors.text,
        '--theme-text-secondary': colors.textSecondary,
        '--theme-text-tertiary': colors.textTertiary,
        '--theme-text-inverse': colors.textInverse,
        '--theme-border': colors.border,
        '--theme-border-light': colors.borderLight,
        '--theme-accent': colors.accent,
        '--theme-accent-hover': colors.accentHover,
      } as React.CSSProperties}
    >
      <Navigation />
      <main className="flex-grow" style={{ backgroundColor: colors.background }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <AppContent />
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
