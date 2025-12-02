// Superadmin-specific types
export interface AdminStats {
    totalAcademies: number;
    totalStudents: number;
    totalTeachers: number;
    activeLiveClasses: number;
    academyGrowth: number; // percentage
    onlineTeachers: number;
}

export interface Academy {
    id: number;
    name: string;
    schema_name: string;
    subdomain: string;
    logo?: string;
    primary_color?: string;
    secondary_color?: string;
    status: 'active' | 'inactive' | 'suspended';
    student_count: number;
    teacher_count: number;
    admin_count: number;
    created_at: string;
    updated_at: string;
}

export interface AcademyStats {
    total_courses: number;
    published_courses: number;
    draft_courses: number;
    total_students: number;
    active_students: number;
    total_teachers: number;
    recent_activities: Activity[];
}

export interface Activity {
    id: number;
    type: 'academy_created' | 'user_signup' | 'course_published' | 'live_class_started';
    description: string;
    user?: string;
    academy?: string;
    timestamp: string;
}

export interface LiveClass {
    id: number;
    title: string;
    academy_id: number;
    academy_name: string;
    teacher_id: string;
    teacher_name: string;
    teacher_avatar?: string;
    status: 'ongoing' | 'scheduled' | 'ended';
    start_time: string;
    duration: number;
    participants_count: number;
    max_participants: number;
}

export interface AuditLog {
    id: number;
    timestamp: string;
    user_id: string;
    user_name: string;
    academy_id?: number;
    academy_name?: string;
    action: string;
    target: string;
    ip_address: string;
    details: Record<string, any>;
}
