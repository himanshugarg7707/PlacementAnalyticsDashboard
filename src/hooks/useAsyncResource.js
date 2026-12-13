import { useCallback, useEffect, useRef, useState } from 'react';

function isEmptyPayload(value) {
  if (value == null) return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object' && Array.isArray(value.companies)) {
    return value.companies.length === 0;
  }
  return false;
}

export default function useAsyncResource(fetcher, { initialData = null, immediate = true } = {}) {
  const [data, setData] = useState(initialData);
  const [status, setStatus] = useState(initialData ? 'success' : immediate ? 'loading' : 'idle');
  const [error, setError] = useState(null);
  const abortRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  const execute = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    if (!initialData) {
      setStatus('loading');
    }
    setError(null);

    try {
      const result = await fetcher({ signal: controller.signal });
      if (!mountedRef.current || controller.signal.aborted) return null;

      setData(result);
      setStatus(isEmptyPayload(result) ? 'empty' : 'success');
      return result;
    } catch (err) {
      if (err?.name === 'AbortError' || controller.signal.aborted || !mountedRef.current) {
        return null;
      }
      setError(err);
      if (!initialData) {
        setStatus('error');
      }
      return null;
    }
  }, [fetcher, initialData]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [immediate, execute]);

  return {
    data,
    status,
    error,
    isLoading: status === 'loading',
    isEmpty: status === 'empty',
    isError: status === 'error',
    isSuccess: status === 'success',
    refetch: execute,
  };
}
