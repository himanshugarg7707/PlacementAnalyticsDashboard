import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { requestOpenings } from '../services/openingsApi';
const OpeningsContext = createContext(null);
export function OpeningsProvider({ campusId, children }) {
  const [openings, setOpenings] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const requestId = useRef(0);
  const refresh = useCallback(async () => {
    const id = ++requestId.current;
    setStatus('loading'); setError('');
    try {
      const data = await requestOpenings(`?campus=${encodeURIComponent(campusId)}`);
      if (id === requestId.current) { setOpenings(data); setStatus('success'); }
    } catch (error) { if (id === requestId.current) { setError(error.message); setStatus('error'); } }
  }, [campusId]);
  useEffect(() => { refresh(); return () => { requestId.current++; }; }, [refresh]);
  const save = async (opening, key) => {
    const saved = await requestOpenings(opening.id ? `/${opening.id}` : '', { method: opening.id ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` }, body: JSON.stringify({ ...opening, campusId }) });
    setOpenings(previous => [...previous.filter(item => item.id !== saved.id), saved]);
  };
  const remove = async (id, key) => {
    await requestOpenings(`/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${key}` } });
    setOpenings(previous => previous.filter(item => item.id !== id));
  };
  return <OpeningsContext.Provider value={{ openings, status, error, refresh, save, remove }}>{children}</OpeningsContext.Provider>;
}
export const useOpenings = () => useContext(OpeningsContext);
