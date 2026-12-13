import { describe, expect, it } from 'vitest';
import { createPortalStore } from '../index';
import { useUiFilterStore } from '../useUiFilterStore';
import { setTheme, toggleTheme } from '../slices/themeSlice';
import {
  dismissToast,
  loginUser,
  logoutUser,
  selectCollege,
  toggleShortlist,
} from '../slices/portalSlice';

describe('Redux Toolkit store & slices', () => {
  it('toggles and sets theme mode', () => {
    const store = createPortalStore();
    expect(store.getState().theme.mode).toBe('dark');

    store.dispatch(toggleTheme());
    expect(store.getState().theme.mode).toBe('light');

    store.dispatch(setTheme('dark'));
    expect(store.getState().theme.mode).toBe('dark');
  });

  it('handles auth login/logout, college switch, and shortlist toast', () => {
    const store = createPortalStore();

    store.dispatch(loginUser({ name: 'Test User', email: 'test@iitb.ac.in', role: 'Student' }));
    expect(store.getState().portal.authUser?.email).toBe('test@iitb.ac.in');

    store.dispatch(selectCollege('iit-delhi'));
    expect(store.getState().portal.college.id).toBe('iit-delhi');

    store.dispatch(toggleShortlist(1));
    expect(store.getState().portal.shortlisted).toContain(1);
    expect(store.getState().portal.toast?.type).toBe('bookmark');

    store.dispatch(dismissToast());
    expect(store.getState().portal.toast).toBeNull();

    store.dispatch(logoutUser());
    expect(store.getState().portal.authUser).toBeNull();
  });

  it('updates and resets UI filter state in Zustand store', () => {
    useUiFilterStore.getState().setActiveTab('branches');
    useUiFilterStore.getState().setSearchTerm('Google');
    useUiFilterStore.getState().setFilterType('Super Dream');

    expect(useUiFilterStore.getState().activeTab).toBe('branches');
    expect(useUiFilterStore.getState().searchTerm).toBe('Google');
    expect(useUiFilterStore.getState().filterType).toBe('Super Dream');

    useUiFilterStore.getState().resetFilters();
    expect(useUiFilterStore.getState().searchTerm).toBe('');
    expect(useUiFilterStore.getState().filterType).toBe('All');
  });
});
