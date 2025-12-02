/**
 * Custom Hook: useUsers
 * Manages users data with filters, stats, and bulk operations
 * Backend-ready with proper cleanup and optimization
 */

import { useState, useEffect, useCallback } from 'react';
import { fetchUsers, fetchUserStats, suspendUser, activateUser, deleteUser, bulkSuspendUsers, bulkDeleteUsers, UserFilters } from '../services/adminService';

interface UserStats {
    totalStudents: number;
    totalTeachers: number;
    totalAdmins: number;
    activeToday: number;
}

interface UseUsersReturn {
    users: any[];
    stats: UserStats | null;
    loading: boolean;
    error: string | null;
    refetch: () => void;
    suspend: (userId: number) => Promise<void>;
    activate: (userId: number) => Promise<void>;
    remove: (userId: number) => Promise<void>;
    bulkSuspend: (userIds: number[]) => Promise<void>;
    bulkDelete: (userIds: number[]) => Promise<void>;
}

export const useUsers = (filters?: UserFilters): UseUsersReturn => {
    const [users, setUsers] = useState<any[]>([]);
    const [stats, setStats] = useState<UserStats | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [refetchTrigger, setRefetchTrigger] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        let isMounted = true;

        const loadData = async () => {
            try {
                setLoading(true);
                setError(null);

                // Fetch users and stats in parallel
                const [usersData, statsData] = await Promise.all([
                    fetchUsers(filters),
                    fetchUserStats(),
                ]);

                if (isMounted) {
                    setUsers(usersData);
                    setStats(statsData);
                }
            } catch (err: any) {
                if (err.name !== 'AbortError' && isMounted) {
                    setError(err.response?.data?.message || 'Kullanıcılar yüklenemedi');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadData();

        return () => {
            isMounted = false;
            controller.abort();
        };
    }, [refetchTrigger, JSON.stringify(filters)]);

    const refetch = useCallback(() => {
        setRefetchTrigger(prev => prev + 1);
    }, []);

    const suspend = useCallback(async (userId: number) => {
        await suspendUser(userId);
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'suspended' } : u));
    }, []);

    const activate = useCallback(async (userId: number) => {
        await activateUser(userId);
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: 'active' } : u));
    }, []);

    const remove = useCallback(async (userId: number) => {
        await deleteUser(userId);
        setUsers(prev => prev.filter(u => u.id !== userId));
    }, []);

    const bulkSuspend = useCallback(async (userIds: number[]) => {
        await bulkSuspendUsers(userIds);
        setUsers(prev => prev.map(u => userIds.includes(u.id) ? { ...u, status: 'suspended' } : u));
    }, []);

    const bulkDelete = useCallback(async (userIds: number[]) => {
        await bulkDeleteUsers(userIds);
        setUsers(prev => prev.filter(u => !userIds.includes(u.id)));
    }, []);

    return { users, stats, loading, error, refetch, suspend, activate, remove, bulkSuspend, bulkDelete };
};
