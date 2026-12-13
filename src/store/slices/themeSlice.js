import { createSlice } from '@reduxjs/toolkit';
import { getSavedTheme, saveTheme } from '../../services/portalStorage';

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: getSavedTheme(),
  },
  reducers: {
    toggleTheme(state) {
      const next = state.mode === 'dark' ? 'light' : 'dark';
      state.mode = next;
      saveTheme(next);
    },
    setTheme(state, action) {
      const next = action.payload === 'light' ? 'light' : 'dark';
      state.mode = next;
      saveTheme(next);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
