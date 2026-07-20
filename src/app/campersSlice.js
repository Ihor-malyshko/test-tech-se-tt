import { createSlice } from '@reduxjs/toolkit';
import { mockCampers } from '@/data/mockCampers';
import { filterCampers } from '@/utils/camperHelpers';

const initialFilters = {
  location: '',
  form: '',
  equipment: [],
};

const initialState = {
  allItems: mockCampers,
  items: mockCampers.slice(0, 4),
  total: mockCampers.length,
  page: 1,
  limit: 4,
  status: 'idle',
  error: null,
  filters: initialFilters,
  appliedFilters: initialFilters,
  favorites: [],
};

const campersSlice = createSlice({
  name: 'campers',
  initialState,
  reducers: {
    setLocation(state, action) {
      state.filters.location = action.payload;
    },
    setForm(state, action) {
      state.filters.form = action.payload;
    },
    toggleEquipment(state, action) {
      const key = action.payload;
      const index = state.filters.equipment.indexOf(key);

      if (index >= 0) {
        state.filters.equipment.splice(index, 1);
      } else {
        state.filters.equipment.push(key);
      }
    },
    applyFilters(state) {
      state.appliedFilters = { ...state.filters };
      state.page = 1;

      const filtered = filterCampers(state.allItems, state.appliedFilters);
      state.total = filtered.length;
      state.items = filtered.slice(0, state.limit);
    },
    loadMore(state) {
      const filtered = filterCampers(state.allItems, state.appliedFilters);
      const nextPage = state.page + 1;
      state.page = nextPage;
      state.items = filtered.slice(0, nextPage * state.limit);
    },
    toggleFavorite(state, action) {
      const id = action.payload;
      const index = state.favorites.indexOf(id);

      if (index >= 0) {
        state.favorites.splice(index, 1);
      } else {
        state.favorites.push(id);
      }
    },
  },
});

export const {
  setLocation,
  setForm,
  toggleEquipment,
  applyFilters,
  loadMore,
  toggleFavorite,
} = campersSlice.actions;

export default campersSlice.reducer;
