import { create } from 'zustand';

export const useUiFilterStore = create((set) => ({
  activeTab: 'recruiters',
  searchTerm: '',
  filterType: 'All',
  setActiveTab: (activeTab) => set({ activeTab }),
  setSearchTerm: (searchTerm) => set({ searchTerm }),
  setFilterType: (filterType) => set({ filterType }),
  resetFilters: () => set({ searchTerm: '', filterType: 'All' }),
}));
