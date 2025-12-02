/**
 * Custom Hook: useAcademies
 * Manages academy data fetching with filters, CRUD operations
 * Backend-ready with full error handling and optimization
 */

import { useState, useEffect, useCallback } from 'react';
import { fetchAcademies, createAcademy, updateAcademy, deleteAcademy } from '../services/adminService';
import type { Academy } from '../types/admin';

interface UseAcademiesReturn {
    academies: Academy[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
    create: (data: Partial<Academy>) => Promise<Academy>;
    update: (id: number, data: Partial<Academy>) => Promise<Academy>;
    remove: (id: number) => Promise<void>;
}

export const useAcademies = (filters?: Record<string, any>): UseAcademiesReturn => {
    const [academies, setAcademies] = useState<Academy[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [refetchTrigger, setRefetchTrigger] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        let isMounted = true;

        const loadAcademies = async () => {
            try {
                setLoading(true);
                setError(null);

                const response = await fetchAcademies(filters);
                // Handle paginated response with results array
                const academiesData = Array.isArray(response)
                    ? response
                    : ((response as any).results || []);

                if (isMounted) {
                    setAcademies(academiesData);
                }
            } catch (err: any) {
                if (err.name !== 'AbortError' && isMounted) {
                    console.error('Failed to load academies:', err);
                    setError(err.response?.data?.message || 'Akademiler yüklenemedi');
                    setAcademies([]); // Clear academies on error
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadAcademies();

        return () => {
            isMounted = false;
            controller.abort();
        };
    }, [refetchTrigger, JSON.stringify(filters)]);

    const refetch = useCallback(() => {
        setRefetchTrigger(prev => prev + 1);
    }, []);

    const create = useCallback(async (data: Partial<Academy>): Promise<Academy> => {
        const newAcademy = await createAcademy(data);
        setAcademies(prev => [...prev, newAcademy]);
        return newAcademy;
    }, []);

    const update = useCallback(async (id: number, data: Partial<Academy>): Promise<Academy> => {
        const updatedAcademy = await updateAcademy(id, data);
        setAcademies(prev => prev.map(a => a.id === id ? updatedAcademy : a));
        return updatedAcademy;
    }, []);

    const remove = useCallback(async (id: number): Promise<void> => {
        await deleteAcademy(id);
        setAcademies(prev => prev.filter(a => a.id !== id));
    }, []);

    return { academies, loading, error, refetch, create, update, remove };
};
