/**
 * Custom Hook: useLiveClasses
 * Manages live classes data with real-time updates capability
 * Backend-ready with proper cleanup and optimization
 */

import { useState, useEffect, useCallback } from 'react';
import { fetchLiveClasses, fetchOngoingLiveClasses } from '../services/adminService';
import type { LiveClass } from '../types/admin';

interface UseLiveClassesReturn {
    liveClasses: LiveClass[];
    ongoingClasses: LiveClass[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

export const useLiveClasses = (filters?: Record<string, any>): UseLiveClassesReturn => {
    const [liveClasses, setLiveClasses] = useState<LiveClass[]>([]);
    const [ongoingClasses, setOngoingClasses] = useState<LiveClass[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [refetchTrigger, setRefetchTrigger] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        let isMounted = true;

        const loadLiveClasses = async () => {
            try {
                setLoading(true);
                setError(null);

                // Fetch all live classes and ongoing ones in parallel
                const [allClasses, ongoing] = await Promise.all([
                    fetchLiveClasses(filters),
                    fetchOngoingLiveClasses(),
                ]);

                if (isMounted) {
                    setLiveClasses(allClasses);
                    setOngoingClasses(ongoing);
                }
            } catch (err: any) {
                if (err.name !== 'AbortError' && isMounted) {
                    setError(err.response?.data?.message || 'Canlı dersler yüklenemedi');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadLiveClasses();

        // Cleanup function
        return () => {
            isMounted = false;
            controller.abort();
        };
    }, [refetchTrigger, JSON.stringify(filters)]);

    const refetch = useCallback(() => {
        setRefetchTrigger(prev => prev + 1);
    }, []);

    return { liveClasses, ongoingClasses, loading, error, refetch };
};
