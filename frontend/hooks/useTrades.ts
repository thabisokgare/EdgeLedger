'use client';

import { useState, useCallback, useEffect } from 'react';
import { Trade } from '@/lib/types';
import { apiClient } from '@/lib/api';

interface UseTradesiOptions {
  page?: number;
  pageSize?: number;
  autoFetch?: boolean;
}

export function useTrades(options: UseTradesiOptions = {}) {
  const { page = 1, pageSize = 10, autoFetch = true } = options;
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTrades = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.getTrades(page, pageSize);
      if (response.data) {
        setTrades(response.data);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch trades';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  useEffect(() => {
    if (autoFetch) {
      fetchTrades();
    }
  }, [autoFetch, fetchTrades]);

  return {
    trades,
    loading,
    error,
    refetch: fetchTrades,
  };
}

export function useTrade(id: string) {
  const [trade, setTrade] = useState<Trade | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTrade = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiClient.getTrade(id);
      if (response.data) {
        setTrade(response.data);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch trade';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchTrade();
    }
  }, [id, fetchTrade]);

  return {
    trade,
    loading,
    error,
    refetch: fetchTrade,
  };
}
