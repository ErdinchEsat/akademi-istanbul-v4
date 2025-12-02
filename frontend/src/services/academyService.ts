/**
 * Academy Service
 * Service layer for academy-related API calls
 * Akademi Kuralları: Separate API logic from components
 */

import { superadminApi } from '@/api/superadmin';

export interface Academy {
    id: number;
    schema_name: string;
    name: string;
    created_on: string;
    studentCount?: number;
    teacherCount?: number;
    adminCount?: number;
}

export interface AcademyListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Academy[];
}

/**
 * Fetch all academies from the server
 * Clean implementation with error handling
 */
export const fetchAcademies = async (): Promise<Academy[]> => {
    try {
        const response = await superadminApi.get<AcademyListResponse>('/academies/');
        return response.data.results;
    } catch (error) {
        console.error('Failed to fetch academies:', error);
        throw error;
    }
};

/**
 * Fetch single academy by ID
 */
export const fetchAcademyById = async (id: number): Promise<Academy> => {
    try {
        const response = await superadminApi.get<Academy>(`/academies/${id}/`);
        return response.data;
    } catch (error) {
        console.error(`Failed to fetch academy ${id}:`, error);
        throw error;
    }
};
