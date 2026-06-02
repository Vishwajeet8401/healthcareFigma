import { useState, useEffect, useCallback, useRef } from 'react';
import { ApiResponse } from '../services/api';

// ─── useApi — fire-and-forget data fetching ───────────────
interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useApi<T>(
  fetcher: () => Promise<ApiResponse<T>>,
  deps: unknown[] = [],
  skip = false
): UseApiState<T> {
  const [data,    setData]    = useState<T | null>(null);
  const [loading, setLoading] = useState(!skip);
  const [error,   setError]   = useState<string | null>(null);
  const [tick,    setTick]    = useState(0);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    if (skip) { setLoading(false); return; }
    setLoading(true);
    setError(null);
    fetcher()
      .then(res => {
        if (!mounted.current) return;
        if (res.success && res.data !== undefined) {
          setData(res.data);
        } else {
          setError((res as any).message ?? (res as any).error ?? 'Unknown error');
        }
      })
      .catch(err => {
        if (!mounted.current) return;
        setError(err?.message ?? 'Network error');
      })
      .finally(() => {
        if (mounted.current) setLoading(false);
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick, skip]);

  const refetch = useCallback(() => setTick(t => t + 1), []);

  return { data, loading, error, refetch };
}

// ─── useMutation — for POST/PUT/DELETE operations ────────
interface MutationState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  mutate: (args?: unknown) => Promise<T | null>;
  reset: () => void;
}

export function useMutation<T, A = unknown>(
  mutator: (args: A) => Promise<ApiResponse<T>>
): MutationState<T> {
  const [data,    setData]    = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  const mutate = useCallback(async (args: A): Promise<T | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await mutator(args);
      if (res.success && res.data !== undefined) {
        setData(res.data);
        return res.data;
      } else {
        const msg = (res as any).message ?? (res as any).error ?? 'Operation failed';
        setError(msg);
        throw new Error(msg);
      }
    } catch (err: any) {
      setError(err.message ?? 'Operation failed');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [mutator]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return { data, loading, error, mutate: mutate as any, reset };
}
