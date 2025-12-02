/**
 * Admin Service Layer
 * API calls for superadmin panel
 * Updated to use Superadmin Microservice (port 8002)
 */

import superadminApi from '@/api/superadmin';
import type { AdminStats, Academy, LiveClass, AuditLog } from '../types/admin';

// ============================================================================
// Dashboard APIs
// ============================================================================

/**
 * Fetch dashboard statistics
 * @returns Promise<AdminStats>
 * @throws API error with proper error message
 */
export const fetchDashboardStats = async (): Promise<AdminStats> => {
    const { data } = await superadminApi.get<AdminStats>('/stats/');
    return data;
};

// ============================================================================
// Academy APIs
// ============================================================================

export interface AcademyFilters {
    search?: string;
    status?: 'active' | 'inactive' | 'suspended';
}

/**
 * Fetch all academies with optional filters
 * @param filters - Optional query parameters
 * @returns Promise<Academy[]>
 */
export const fetchAcademies = async (filters?: AcademyFilters): Promise<Academy[]> => {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.status) params.append('status', filters.status);

    const { data } = await superadminApi.get<{ results: Academy[] }>(`/academies/?${params}`);
    return data.results || [];
};

export interface CreateAcademyData {
    name: string;
    schema_name: string;
    domain: string;
    admin_email: string;
    admin_username: string;
    admin_password: string;
    admin_first_name?: string;
    admin_last_name?: string;
}

export const createAcademy = async (data: CreateAcademyData): Promise<{
    message: string;
    academy: Academy;
    admin_username: string
}> => {
    const { data: response } = await superadminApi.post('/academies/', data);
    return response;
};

/**
 * Fetch single academy by ID
 * @param id - Academy ID
 * @returns Promise<Academy>
 */
export const fetchAcademy = async (id: number): Promise<Academy> => {
    const { data } = await superadminApi.get<Academy>(`/academies/${id}/`);
    return data;
};

/**
 * Update existing academy
 * @param id - Academy ID
 * @param academyData - Partial academy data
 * @returns Promise<Academy>
 */
export const updateAcademy = async (id: number, academyData: Partial<Academy>): Promise<Academy> => {
    const { data } = await superadminApi.patch<Academy>(`/academies/${id}/`, academyData);
    return data;
};

/**
 * Delete academy
 * @param id - Academy ID
 * @returns Promise<void>
 */
export const deleteAcademy = async (id: number): Promise<void> => {
    await superadminApi.delete(`/academies/${id}/`);
};

// ============================================================================
// Live Classes APIs
// ============================================================================

/**
 * Fetch all live classes across academies
 * @param filters - Optional filters (status, academy, etc.)
 * @returns Promise<LiveClass[]>
 */
export const fetchLiveClasses = async (filters?: Record<string, any>): Promise<LiveClass[]> => {
    const { data } = await superadminApi.get<LiveClass[]>('/live-classes/', { params: filters });
    return data;
};

/**
 * Fetch ongoing live classes
 * @returns Promise<LiveClass[]>
 */
export const fetchOngoingLiveClasses = async (): Promise<LiveClass[]> => {
    const { data } = await superadminApi.get<LiveClass[]>('/live-classes/ongoing/');
    return data;
};

// ============================================================================
// Audit Logs APIs
// ============================================================================

/**
 * Fetch audit logs with filters
 * @param filters - Date range, user, action type, etc.
 * @returns Promise<AuditLog[]>
 */
export const fetchAuditLogs = async (filters?: Record<string, any>): Promise<AuditLog[]> => {
    const { data } = await superadminApi.get<AuditLog[]>('/audit-logs/', { params: filters });
    return data;
};

/**
 * Export audit logs as CSV
 * @param filters - Same filters as fetchAuditLogs
 * @returns Promise<Blob>
 */
export const exportAuditLogs = async (filters?: Record<string, any>): Promise<Blob> => {
    const { data } = await superadminApi.get('/audit-logs/export/', {
        params: filters,
        responseType: 'blob',
    });
    return data;
};

// ============================================================================
// Users APIs
// ============================================================================

export interface UserFilters {
    academy?: number;
    role?: 'STUDENT' | 'TEACHER' | 'ADMIN';
    status?: 'active' | 'inactive' | 'suspended';
    search?: string;
}

export const fetchUsers = async (filters?: UserFilters): Promise<any[]> => {
    const { data } = await superadminApi.get('/users/', { params: filters });
    return data;
};

export const fetchUserStats = async (): Promise<{
    totalStudents: number;
    totalTeachers: number;
    totalAdmins: number;
    activeToday: number;
}> => {
    const { data } = await superadminApi.get('/users/stats/');
    return data;
};

export const suspendUser = async (userId: number): Promise<void> => {
    await superadminApi.post(`/admin/users/${userId}/suspend/`);
};

export const activateUser = async (userId: number): Promise<void> => {
    await superadminApi.post(`/admin/users/${userId}/activate/`);
};

export const deleteUser = async (userId: number): Promise<void> => {
    await superadminApi.delete(`/admin/users/${userId}/`);
};

export const bulkSuspendUsers = async (userIds: number[]): Promise<void> => {
    await superadminApi.post('/users/bulk-suspend/', { user_ids: userIds });
};

export const bulkDeleteUsers = async (userIds: number[]): Promise<void> => {
    await superadminApi.post('/users/bulk-delete/', { user_ids: userIds });
};
