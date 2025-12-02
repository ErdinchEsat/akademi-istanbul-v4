import api from '../api/axios';
import { Course, Category, CourseCreateData, Module, Lesson } from '../types/lms';

export const lmsService = {
    getCategories: async (): Promise<Category[]> => {
        const response = await api.get('/lms/categories/');
        return response.data;
    },

    createCategory: async (name: string): Promise<Category> => {
        const response = await api.post('/lms/categories/', { name });
        return response.data;
    },

    getMyCourses: async (): Promise<Course[]> => {
        console.log('🚀 lmsService.getMyCourses called');
        try {
            const response = await api.get('/lms/courses/');
            console.log('✅ lmsService.getMyCourses response:', response.data);
            return response.data;
        } catch (error) {
            console.error('❌ lmsService.getMyCourses error:', error);
            throw error;
        }
    },

    createCourse: async (data: CourseCreateData): Promise<Course> => {
        // Transform data for backend
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('description', data.description);
        formData.append('category', data.category.toString());

        if (data.image) {
            formData.append('image', data.image);
        }

        const response = await api.post('/lms/courses/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    getCourse: async (id: string): Promise<Course> => {
        const response = await api.get(`/lms/courses/${id}/`);
        return response.data;
    },

    updateCourse: async (id: string, data: Partial<CourseCreateData>): Promise<Course> => {
        const formData = new FormData();
        if (data.title) formData.append('title', data.title);
        if (data.description) formData.append('description', data.description);
        if (data.category) formData.append('category', data.category.toString());
        if (data.image) formData.append('image', data.image);
        if (data.is_published !== undefined) formData.append('is_published', data.is_published.toString());

        const response = await api.patch(`/lms/courses/${id}/`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    deleteCourse: async (id: string): Promise<void> => {
        await api.delete(`/lms/courses/${id}/`);
    },

    // Modules
    createModule: async (courseId: number | string, data: { title: string, description?: string, order?: number }): Promise<Module> => {
        const response = await api.post('/lms/modules/', {
            course: courseId,
            title: data.title,
            description: data.description,
            order: data.order || 1
        });
        return response.data;
    },

    updateModule: async (id: number, title: string): Promise<Module> => {
        const response = await api.patch(`/lms/modules/${id}/`, { title });
        return response.data;
    },

    deleteModule: async (id: number): Promise<void> => {
        await api.delete(`/lms/modules/${id}/`);
    },

    // Lessons
    // Lessons
    createLesson: async (moduleId: number, data: any, onProgress?: (progress: number) => void): Promise<Lesson> => {
        const formData = new FormData();
        formData.append('module', moduleId.toString());
        formData.append('title', data.title);
        formData.append('resourcetype', data.resourcetype);

        // VideoLesson
        if (data.resourcetype === 'VideoLesson') {
            if (data.source_file) formData.append('source_file', data.source_file);
            if (data.video_url) formData.append('video_url', data.video_url);
        }

        // DocumentLesson
        if (data.resourcetype === 'DocumentLesson' && data.file) {
            formData.append('file', data.file);
        }

        // LiveLesson
        if (data.resourcetype === 'LiveLesson') {
            if (data.start_time) formData.append('start_time', data.start_time);
            if (data.end_time) formData.append('end_time', data.end_time);
            if (data.meeting_link) formData.append('meeting_link', data.meeting_link);
        }

        // Assignment
        if (data.resourcetype === 'Assignment') {
            if (data.due_date) formData.append('due_date', data.due_date);
            if (data.points) formData.append('points', data.points.toString());
            if (data.file_submission_required !== undefined) formData.append('file_submission_required', data.file_submission_required.toString());
        }

        // QuizLesson
        if (data.resourcetype === 'QuizLesson') {
            if (data.passing_score) formData.append('passing_score', data.passing_score.toString());
            if (data.duration_minutes) formData.append('duration_minutes', data.duration_minutes.toString());
            if (data.questions) formData.append('questions', JSON.stringify(data.questions));
        }

        const response = await api.post('/lms/lessons/', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            onUploadProgress: (progressEvent) => {
                if (onProgress && progressEvent.total) {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    );
                    onProgress(percentCompleted);
                }
            },
        });
        return response.data;
    },

    deleteLesson: async (id: number): Promise<void> => {
        await lmsApi.delete(`/lessons/${id}/`);
    },

    updateLesson: async (id: number, data: Partial<Lesson>): Promise<Lesson> => {
        const formData = new FormData();
        if (data.resourcetype) formData.append('resourcetype', data.resourcetype);
        if (data.module) formData.append('module', data.module.toString());
        if (data.title) formData.append('title', data.title);
        if (data.order) formData.append('order', data.order.toString());

        // VideoLesson
        if (data.resourcetype === 'VideoLesson') {
            if (data.source_file instanceof File) formData.append('source_file', data.source_file);
            if (data.video_url) formData.append('video_url', data.video_url);
        }

        // DocumentLesson (PDF, DOCX, XLSX)
        if (data.resourcetype === 'DocumentLesson' && data.file instanceof File) {
            formData.append('file', data.file);
        }

        // LiveLesson
        if (data.resourcetype === 'LiveLesson') {
            if (data.start_time) formData.append('start_time', data.start_time);
            if (data.end_time) formData.append('end_time', data.end_time);
            if (data.meeting_link) formData.append('meeting_link', data.meeting_link);
        }

        // Assignment
        if (data.resourcetype === 'Assignment') {
            if (data.due_date) formData.append('due_date', data.due_date);
            if (data.points) formData.append('points', data.points.toString());
            if (data.file_submission_required !== undefined) formData.append('file_submission_required', data.file_submission_required.toString());
        }

        // QuizLesson
        if (data.resourcetype === 'QuizLesson') {
            if (data.passing_score) formData.append('passing_score', data.passing_score.toString());
            if (data.duration_minutes) formData.append('duration_minutes', data.duration_minutes.toString());
            if (data.questions) formData.append('questions', JSON.stringify(data.questions));
        }

        // Common optional fields
        if (data.duration) formData.append('duration', data.duration);
        if (data.content) formData.append('content', data.content);

        const response = await lmsApi.patch(`/lessons/${id}/`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    }
};
