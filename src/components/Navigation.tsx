import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useThemeColors } from '../hooks/useThemeColors';

const Navigation = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const colors = useThemeColors();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className="shadow-md sticky top-0 z-50"
      style={{
        backgroundColor: colors.backgroundSecondary,
        color: colors.text,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link
              to="/"
              className="text-xl sm:text-2xl font-bold"
              style={{ color: colors.primary }}
            >
              TravelAgency
            </Link>
            {/* Desktop Navigation */}
            <div className="hidden md:flex md:ml-8 space-x-4 lg:space-x-6">
              <Link
                to="/"
                className="px-3 py-2 rounded-md text-sm font-medium transition-colors"
                style={{
                  color: isActive('/') ? colors.primary : colors.textSecondary,
                  backgroundColor: isActive('/') ? colors.backgroundTertiary : 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive('/')) {
                    e.currentTarget.style.color = colors.primary;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive('/')) {
                    e.currentTarget.style.color = colors.textSecondary;
                  }
                }}
              >
                {t('nav.home')}
              </Link>
              <Link
                to="/about"
                className="px-3 py-2 rounded-md text-sm font-medium transition-colors"
                style={{
                  color: isActive('/about') ? colors.primary : colors.textSecondary,
                  backgroundColor: isActive('/about') ? colors.backgroundTertiary : 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive('/about')) {
                    e.currentTarget.style.color = colors.primary;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive('/about')) {
                    e.currentTarget.style.color = colors.textSecondary;
                  }
                }}
              >
                {t('nav.about')}
              </Link>
              <Link
                to="/services"
                className="px-3 py-2 rounded-md text-sm font-medium transition-colors"
                style={{
                  color: isActive('/services') ? colors.primary : colors.textSecondary,
                  backgroundColor: isActive('/services') ? colors.backgroundTertiary : 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive('/services')) {
                    e.currentTarget.style.color = colors.primary;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive('/services')) {
                    e.currentTarget.style.color = colors.textSecondary;
                  }
                }}
              >
                {t('nav.services')}
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'en' | 'fr' | 'ar')}
              className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm focus:outline-none focus:ring-2"
              style={{
                backgroundColor: colors.background,
                borderColor: colors.border,
                color: colors.text,
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = colors.primary;
                e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.primary}33`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = colors.border;
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="ar">AR</option>
            </select>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-md transition-colors focus:outline-none"
              style={{
                color: colors.text,
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.backgroundTertiary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md transition-colors"
              style={{
                color: colors.text,
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.backgroundTertiary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div
            className="md:hidden pb-4 border-t mt-2 pt-4"
            style={{ borderColor: colors.border }}
          >
            <div className="flex flex-col space-y-2">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-base font-medium transition-colors"
                style={{
                  color: isActive('/') ? colors.primary : colors.textSecondary,
                  backgroundColor: isActive('/') ? colors.backgroundTertiary : 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive('/')) {
                    e.currentTarget.style.color = colors.primary;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive('/')) {
                    e.currentTarget.style.color = colors.textSecondary;
                  }
                }}
              >
                {t('nav.home')}
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-base font-medium transition-colors"
                style={{
                  color: isActive('/about') ? colors.primary : colors.textSecondary,
                  backgroundColor: isActive('/about') ? colors.backgroundTertiary : 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive('/about')) {
                    e.currentTarget.style.color = colors.primary;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive('/about')) {
                    e.currentTarget.style.color = colors.textSecondary;
                  }
                }}
              >
                {t('nav.about')}
              </Link>
              <Link
                to="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-base font-medium transition-colors"
                style={{
                  color: isActive('/services') ? colors.primary : colors.textSecondary,
                  backgroundColor: isActive('/services') ? colors.backgroundTertiary : 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive('/services')) {
                    e.currentTarget.style.color = colors.primary;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive('/services')) {
                    e.currentTarget.style.color = colors.textSecondary;
                  }
                }}
              >
                {t('nav.services')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

