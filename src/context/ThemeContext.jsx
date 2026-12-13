import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme as toggleThemeAction } from '../store/slices/themeSlice';

export function ThemeProvider({ children }) {
  const theme = useSelector((state) => state.theme.mode);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('light-theme', theme === 'light');
    if (document.body) {
      document.body.setAttribute('data-theme', theme);
      document.body.classList.toggle('light-theme', theme === 'light');
    }
  }, [theme]);

  return children;
}

export function useTheme() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode);
  const toggleTheme = useCallback(() => {
    dispatch(toggleThemeAction());
  }, [dispatch]);

  return { theme, toggleTheme };
}
