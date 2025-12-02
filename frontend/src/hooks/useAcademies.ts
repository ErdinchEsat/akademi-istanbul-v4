/**
 * useAcademies Hook
 * Custom hook for fetching and managing academy data
 * Akademi Kuralları: Clean state management with loading/error states
 */

import { useState, useEffect } from 'react';
import { fetchAcademies, Academy } from '@/services/academyService';

interface UseAcademiesReturn {
    academies: Academy[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

export const useAcademies = (): UseAcademiesReturn => {
    const [academies, setAcademies] = useState<Academy[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadAcademies = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchAcademies();
            setAcademies(data);
        } catch (err) {
            setError('Akademiler yüklenirken bir hata oluştu');
            console.error('Failed to load academies:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAcademies();

        // Cleanup function (Akademi Kuralları: Clean Effect)
        return () => {
            setAcademies([]);
        };
    }, []);

    return {
        academies,
        loading,
        error,
        refetch: loadAcademies,
    };
};
