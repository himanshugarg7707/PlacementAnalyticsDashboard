import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { requestOpenings } from '../../services/openingsApi';

export const fetchOpeningsByCampus = createAsyncThunk(
  'openings/fetchByCampus',
  async (campusId, { signal, rejectWithValue }) => {
    try {
      const data = await requestOpenings(`?campus=${encodeURIComponent(campusId)}`, { signal });
      return { campusId, data };
    } catch (error) {
      return rejectWithValue(error?.message || 'Openings are temporarily unavailable.');
    }
  }
);

export const saveCampusOpening = createAsyncThunk(
  'openings/save',
  async ({ campusId, opening, key }, { rejectWithValue }) => {
    try {
      return await requestOpenings(opening.id ? `/${opening.id}` : '', {
        method: opening.id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ ...opening, campusId }),
      });
    } catch (error) {
      return rejectWithValue(error?.message || 'Unable to save opening.');
    }
  }
);

export const deleteCampusOpening = createAsyncThunk(
  'openings/delete',
  async ({ id, key }, { rejectWithValue }) => {
    try {
      await requestOpenings(`/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${key}` },
      });
      return id;
    } catch (error) {
      return rejectWithValue(error?.message || 'Unable to delete opening.');
    }
  }
);

const openingsSlice = createSlice({
  name: 'openings',
  initialState: {
    campusId: null,
    items: [],
    status: 'loading',
    error: '',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOpeningsByCampus.pending, (state, action) => {
        state.campusId = action.meta.arg;
        state.status = 'loading';
        state.error = '';
      })
      .addCase(fetchOpeningsByCampus.fulfilled, (state, action) => {
        if (state.campusId !== action.payload.campusId) return;
        state.items = action.payload.data;
        state.status = 'success';
      })
      .addCase(fetchOpeningsByCampus.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.error = action.payload || 'Openings are temporarily unavailable.';
        state.status = 'error';
      })
      .addCase(saveCampusOpening.fulfilled, (state, action) => {
        const saved = action.payload;
        state.items = [...state.items.filter((item) => item.id !== saved.id), saved];
      })
      .addCase(deleteCampusOpening.fulfilled, (state, action) => {
        const deletedId = action.payload;
        state.items = state.items.filter((item) => item.id !== deletedId);
      });
  },
});

export default openingsSlice.reducer;
