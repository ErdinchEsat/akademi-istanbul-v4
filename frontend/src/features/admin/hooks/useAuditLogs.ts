/**
 * Custom Hook: useAuditLogs
 * Manages audit logs with filters and export functionality
 * Backend-ready with proper cleanup
 */

import { useState, useEffect, useCallback } from 'react';
import { fetchAuditLogs, exportAuditLogs } from '../services/adminService';
import type { AuditLog } from '../types/admin';

interface UseAuditLogsReturn {
    logs: AuditLog[];
    loading: boolean;
    error: string | null;
    refetch: () => void;
    exportLogs: () => Promise<void>;
    exporting: boolean;
}

export const useAuditLogs = (filters?: Record<string, any>): UseAuditLogsReturn => {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [exporting, setExporting] = useState<boolean>(false);
    const [refetchTrigger, setRefetchTrigger] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        let isMounted = true;

        const loadLogs = async () => {
            try {
                setLoading(true);
                setError(null);

                const data = await fetchAuditLogs(filters);

                if (isMounted) {
                    setLogs(data);
                }
            } catch (err: any) {
                if (err.name !== 'AbortError' && isMounted) {
                    setError(err.response?.data?.message || 'Loglar yüklenemedi');
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadLogs();

        return () => {
            isMounted = false;
            controller.abort();
        };
    }, [refetchTrigger, JSON.stringify(filters)]);

    const refetch = useCallback(() => {
        setRefetchTrigger(prev => prev + 1);
    }, []);

    const exportLogs = useCallback(async () => {
        try {
            setExporting(true);
            const blob = await exportAuditLogs(filters);

            // Create download link
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `audit-logs-${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (err: any) {
            throw new Error(err.response?.data?.message || 'Export işlemi başarısız');
        } finally {
            setExporting(false);
        }
    }, [filters]);

    return { logs, loading, error, refetch, exportLogs, exporting };
};
