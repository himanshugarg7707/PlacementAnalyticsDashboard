import { configureStore } from '@reduxjs/toolkit';
import openingsReducer from './slices/openingsSlice';
import portalReducer from './slices/portalSlice';
import themeReducer from './slices/themeSlice';

export function createPortalStore(preloadedState) {
  return configureStore({
    reducer: {
      theme: themeReducer,
      portal: portalReducer,
      openings: openingsReducer,
    },
    preloadedState,
  });
}

export const store = createPortalStore();
