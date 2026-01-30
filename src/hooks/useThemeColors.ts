import { useTheme } from '../context/ThemeContext';
import { getThemeColors } from '../config/themeColors';
import type { ThemeColors } from '../config/themeColors';

export const useThemeColors = (): ThemeColors => {
  const { theme } = useTheme();
  return getThemeColors(theme);
};

