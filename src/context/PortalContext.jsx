import { useCallback, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  dismissToast as dismissToastAction,
  fetchPlacements,
  loginUser,
  logoutUser,
  selectCollege as selectCollegeAction,
  showToast as showToastAction,
  toggleShortlist as toggleShortlistAction,
  updateQuestionProgress as updateQuestionProgressAction,
} from '../store/slices/portalSlice';

export function PortalProvider({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const promise = dispatch(fetchPlacements());
    return () => {
      promise.abort();
    };
  }, [dispatch]);

  return children;
}

export function usePortal() {
  const dispatch = useDispatch();
  const portal = useSelector((state) => state.portal);

  const account = portal.authUser?.email?.toLowerCase() || 'guest';

  const questionProgress = useMemo(
    () => Object.fromEntries(portal.savedProgress.map(({ id, status }) => [id, status])),
    [portal.savedProgress]
  );

  const showToast = useCallback(
    (message, type = 'info') => {
      dispatch(showToastAction({ message, type }));
    },
    [dispatch]
  );

  const dismissToast = useCallback(() => {
    dispatch(dismissToastAction());
  }, [dispatch]);

  const login = useCallback(
    (user) => {
      dispatch(loginUser(user));
    },
    [dispatch]
  );

  const logout = useCallback(() => {
    dispatch(logoutUser());
  }, [dispatch]);

  const selectCollege = useCallback(
    (nextCollegeId) => {
      dispatch(selectCollegeAction(nextCollegeId));
    },
    [dispatch]
  );

  const toggleShortlist = useCallback(
    (companyId) => {
      dispatch(toggleShortlistAction(companyId));
    },
    [dispatch]
  );

  const updateQuestionProgress = useCallback(
    (id, status) => {
      dispatch(updateQuestionProgressAction({ id, status }));
    },
    [dispatch]
  );

  const refetchPlacements = useCallback(() => dispatch(fetchPlacements()), [dispatch]);

  return {
    authUser: portal.authUser,
    account,
    college: portal.college,
    selectCollege,
    shortlisted: portal.shortlisted,
    toggleShortlist,
    toast: portal.toast,
    showToast,
    dismissToast,
    login,
    logout,
    questionProgress,
    updateQuestionProgress,
    placementData: portal.placementData,
    placementStatus: portal.placementStatus,
    placementError: portal.placementError,
    refetchPlacements,
  };
}
