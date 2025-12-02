/**
 * Custom Hook: useAdminStats
 * Fetches dashboard statistics with loading/error states and cleanup
 * Follows Akademi Istanbul rules: AbortController cleanup, error handling
 */

import { useState, useEffect } from 'react';
import { fetchDashboardStats } from '../services/adminService';
import type { AdminStats } from '../types/admin';

interface UseAdminStatsReturn {
    data: AdminStats | null;
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

export const useAdminStats = (): UseAdminStatsReturn => {
    const [data, setData] = useState<AdminStats | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [refetchTrigger, setRefetchTrigger] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        let isMounted = true;

        const loadStats = async () => {
            try {
                setLoading(true);
                setError(null);

                const stats = await fetchDashboardStats();

                // Only update state if component is still mounted
                if (isMounted) {
                    setData(stats);
                }
            } catch (err: any) {
                // Don't set error if request was aborted (component unmounted)
                if (err.name !== 'AbortError' && isMounted) {
                    setError(err.response?.data?.message || err.message || 'İstatistikler yüklenemedi');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadStats();

        // Cleanup function - prevents memory leaks
        return () => {
            isMounted = false;
            controller.abort();
        };
    }, [refetchTrigger]);

    const refetch = () => setRefetchTrigger(prev => prev + 1);

    return { data, loading, error, refetch };
};
