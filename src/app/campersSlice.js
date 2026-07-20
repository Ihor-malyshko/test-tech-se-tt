import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getCampers } from '@/api/campers';

const initialFilters = {
  location: '',
  form: '',
  engine: '',
  transmission: '',
};

const initialState = {
  items: [],
  total: 0,
  page: 1,
  limit: 4,
  status: 'loading',
  isLoadingMore: false,
  error: null,
  filters: initialFilters,
  appliedFilters: initialFilters,
  favorites: [],
};

export const searchCampers = createAsyncThunk(
  'campers/searchCampers',
  async (_, { getState }) => {
    const { filters, limit } = getState().campers;

    return getCampers({ filters, page: 1, limit });
  },
);

export const loadMoreCampers = createAsyncThunk(
  'campers/loadMoreCampers',
  async (_, { getState }) => {
    const { appliedFilters, page, limit } = getState().campers;

    return getCampers({ filters: appliedFilters, page: page + 1, limit });
  },
);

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
    setEngine(state, action) {
      state.filters.engine = action.payload;
    },
    setTransmission(state, action) {
      state.filters.transmission = action.payload;
    },
    clearFilters(state) {
      state.filters = { ...initialFilters };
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
  extraReducers: (builder) => {
    builder
      .addCase(searchCampers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.page = 1;
        state.items = [];
        state.appliedFilters = { ...state.filters };
      })
      .addCase(searchCampers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.items;
        state.total = action.payload.total;
      })
      .addCase(searchCampers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(loadMoreCampers.pending, (state) => {
        state.isLoadingMore = true;
        state.error = null;
      })
      .addCase(loadMoreCampers.fulfilled, (state, action) => {
        state.isLoadingMore = false;
        state.page += 1;
        state.items = [...state.items, ...action.payload.items];
        state.total = action.payload.total;
      })
      .addCase(loadMoreCampers.rejected, (state, action) => {
        state.isLoadingMore = false;
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const {
  setLocation,
  setForm,
  setEngine,
  setTransmission,
  clearFilters,
  toggleFavorite,
} = campersSlice.actions;

export default campersSlice.reducer;
