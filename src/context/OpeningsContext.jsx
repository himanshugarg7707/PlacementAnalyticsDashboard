import { createContext, useCallback, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteCampusOpening,
  fetchOpeningsByCampus,
  saveCampusOpening,
} from '../store/slices/openingsSlice';

const OpeningsCampusContext = createContext(null);

export function OpeningsProvider({ campusId, children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const promise = dispatch(fetchOpeningsByCampus(campusId));
    return () => {
      promise.abort();
    };
  }, [campusId, dispatch]);

  return (
    <OpeningsCampusContext.Provider value={campusId}>
      {children}
    </OpeningsCampusContext.Provider>
  );
}

export function useOpenings() {
  const dispatch = useDispatch();
  const campusId = useContext(OpeningsCampusContext);
  const { items: openings, status, error } = useSelector((state) => state.openings);

  const refresh = useCallback(() => {
    if (!campusId) return Promise.resolve();
    return dispatch(fetchOpeningsByCampus(campusId));
  }, [campusId, dispatch]);

  const save = useCallback(
    async (opening, key) => {
      await dispatch(saveCampusOpening({ campusId, opening, key })).unwrap();
    },
    [campusId, dispatch]
  );

  const remove = useCallback(
    async (id, key) => {
      await dispatch(deleteCampusOpening({ id, key })).unwrap();
    },
    [dispatch]
  );

  return { openings, status, error, refresh, save, remove };
}
