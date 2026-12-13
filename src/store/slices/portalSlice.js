import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getCollege } from '../../data/colleges';
import {
  branches as fallbackBranches,
  collegeInfo as fallbackCollegeInfo,
  companies as fallbackCompanies,
  sectorWiseData as fallbackSectorWiseData,
  yearWiseTrend as fallbackYearWiseTrend,
} from '../../data/placementData';
import { clearSavedUser, getSavedUser, saveUser } from '../../services/authStorage';
import { fetchPlacementData } from '../../services/placementApi';
import {
  getPortalList,
  getSavedCollege,
  getShortlist,
  saveCollege,
  savePortalValue,
  saveShortlist,
} from '../../services/portalStorage';

export const INITIAL_PLACEMENT_DATA = {
  collegeInfo: fallbackCollegeInfo,
  companies: fallbackCompanies,
  branches: fallbackBranches,
  yearWiseTrend: fallbackYearWiseTrend,
  sectorWiseData: fallbackSectorWiseData,
};

export const fetchPlacements = createAsyncThunk(
  'portal/fetchPlacements',
  async (_, { signal, rejectWithValue }) => {
    try {
      return await fetchPlacementData({ signal });
    } catch (error) {
      return rejectWithValue(error?.message || 'Unable to load placement records');
    }
  }
);

const initialUser = getSavedUser();
const initialAccount = initialUser?.email?.toLowerCase() || 'guest';

const portalSlice = createSlice({
  name: 'portal',
  initialState: {
    authUser: initialUser,
    college: getCollege(getSavedCollege()),
    shortlisted: getShortlist(),
    toast: null,
    savedProgress: getPortalList(`placement_student_progress:${initialAccount}`),
    placementData: INITIAL_PLACEMENT_DATA,
    placementStatus: 'success',
    placementError: null,
  },
  reducers: {
    loginUser(state, action) {
      const user = action.payload;
      state.authUser = user;
      state.savedProgress = getPortalList(`placement_student_progress:${user.email.toLowerCase()}`);
      saveUser(user);
    },
    logoutUser(state) {
      state.authUser = null;
      state.savedProgress = getPortalList('placement_student_progress:guest');
      clearSavedUser();
    },
    selectCollege(state, action) {
      const nextCollegeId = action.payload;
      state.college = getCollege(nextCollegeId);
      saveCollege(nextCollegeId);
    },
    toggleShortlist(state, action) {
      const companyId = action.payload;
      const list = state.placementData?.companies || fallbackCompanies;
      const company = list.find((c) => c.id === companyId);

      if (state.shortlisted.includes(companyId)) {
        state.shortlisted = state.shortlisted.filter((id) => id !== companyId);
        state.toast = {
          message: `Removed ${company?.name || 'company'} from shortlist`,
          type: 'info',
        };
      } else {
        state.shortlisted.push(companyId);
        state.toast = {
          message: `Added ${company?.name || 'company'} to target shortlist! ⭐`,
          type: 'bookmark',
        };
      }
      saveShortlist(state.shortlisted);
    },
    showToast(state, action) {
      const { message, type = 'info' } =
        typeof action.payload === 'string' ? { message: action.payload } : action.payload;
      state.toast = { message, type };
    },
    dismissToast(state) {
      state.toast = null;
    },
    updateQuestionProgress(state, action) {
      const { id, status } = action.payload;
      const account = state.authUser?.email?.toLowerCase() || 'guest';
      const progressKey = `placement_student_progress:${account}`;
      const nextProgress = state.savedProgress.filter((item) => item.id !== id);
      if (status) nextProgress.push({ id, status });
      state.savedProgress = nextProgress;
      if (!savePortalValue(progressKey, nextProgress)) {
        state.toast = {
          message: 'Browser storage is unavailable. Progress is saved for this visit only.',
          type: 'info',
        };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlacements.fulfilled, (state, action) => {
        if (action.payload && typeof action.payload === 'object') {
          state.placementData = action.payload;
          state.placementStatus =
            Array.isArray(action.payload.companies) && action.payload.companies.length === 0
              ? 'empty'
              : 'success';
          state.placementError = null;
        }
      })
      .addCase(fetchPlacements.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.placementError = action.payload || 'Unable to load placement records';
      });
  },
});

export const {
  loginUser,
  logoutUser,
  selectCollege,
  toggleShortlist,
  showToast,
  dismissToast,
  updateQuestionProgress,
} = portalSlice.actions;

export default portalSlice.reducer;
