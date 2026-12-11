import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getCollege } from '../data/colleges';
import {
  branches as fallbackBranches,
  collegeInfo as fallbackCollegeInfo,
  companies as fallbackCompanies,
  sectorWiseData as fallbackSectorWiseData,
  yearWiseTrend as fallbackYearWiseTrend,
} from '../data/placementData';
import useAsyncResource from '../hooks/useAsyncResource';
import { clearSavedUser, getSavedUser, saveUser } from '../services/authStorage';
import { fetchPlacementData } from '../services/placementApi';
import {
  getPortalList,
  getSavedCollege,
  getShortlist,
  saveCollege,
  savePortalValue,
  saveShortlist,
} from '../services/portalStorage';

const PortalContext = createContext(null);

const INITIAL_PLACEMENT_DATA = {
  collegeInfo: fallbackCollegeInfo,
  companies: fallbackCompanies,
  branches: fallbackBranches,
  yearWiseTrend: fallbackYearWiseTrend,
  sectorWiseData: fallbackSectorWiseData,
};

export function PortalProvider({ children }) {
  const [authUser, setAuthUser] = useState(getSavedUser);
  const [college, setCollege] = useState(() => getCollege(getSavedCollege()));
  const [shortlisted, setShortlisted] = useState(getShortlist);
  const [toast, setToast] = useState(null);

  const account = authUser?.email?.toLowerCase() || 'guest';
  const progressKey = `placement_student_progress:${account}`;
  const [savedProgress, setSavedProgress] = useState(() => getPortalList(progressKey));

  const {
    data: placementData,
    status: placementStatus,
    error: placementError,
    refetch: refetchPlacements,
  } = useAsyncResource(fetchPlacementData, { initialData: INITIAL_PLACEMENT_DATA });

  const questionProgress = useMemo(
    () => Object.fromEntries(savedProgress.map(({ id, status }) => [id, status])),
    [savedProgress]
  );

  useEffect(() => {
    saveShortlist(shortlisted);
  }, [shortlisted]);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const login = useCallback((user) => {
    setAuthUser(user);
    setSavedProgress(getPortalList(`placement_student_progress:${user.email.toLowerCase()}`));
    saveUser(user);
  }, []);

  const logout = useCallback(() => {
    setAuthUser(null);
    setSavedProgress(getPortalList('placement_student_progress:guest'));
    clearSavedUser();
  }, []);

  const selectCollege = useCallback((nextCollegeId) => {
    setCollege(getCollege(nextCollegeId));
    saveCollege(nextCollegeId);
  }, []);

  const toggleShortlist = useCallback(
    (companyId) => {
      const list = placementData?.companies || fallbackCompanies;
      const company = list.find((c) => c.id === companyId);
      setShortlisted((prev) => {
        if (prev.includes(companyId)) {
          showToast(`Removed ${company?.name || 'company'} from shortlist`, 'info');
          return prev.filter((id) => id !== companyId);
        }
        showToast(`Added ${company?.name || 'company'} to target shortlist! ⭐`, 'bookmark');
        return [...prev, companyId];
      });
    },
    [placementData?.companies, showToast]
  );

  const updateQuestionProgress = useCallback(
    (id, status) => {
      setSavedProgress((prev) => {
        const nextProgress = prev.filter((item) => item.id !== id);
        if (status) nextProgress.push({ id, status });
        if (!savePortalValue(progressKey, nextProgress)) {
          showToast('Browser storage is unavailable. Progress is saved for this visit only.');
        }
        return nextProgress;
      });
    },
    [progressKey, showToast]
  );

  const value = useMemo(
    () => ({
      authUser,
      account,
      college,
      selectCollege,
      shortlisted,
      toggleShortlist,
      toast,
      showToast,
      dismissToast,
      login,
      logout,
      questionProgress,
      updateQuestionProgress,
      placementData: placementData || INITIAL_PLACEMENT_DATA,
      placementStatus,
      placementError,
      refetchPlacements,
    }),
    [
      authUser,
      account,
      college,
      selectCollege,
      shortlisted,
      toggleShortlist,
      toast,
      showToast,
      dismissToast,
      login,
      logout,
      questionProgress,
      updateQuestionProgress,
      placementData,
      placementStatus,
      placementError,
      refetchPlacements,
    ]
  );

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal() {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return context;
}
