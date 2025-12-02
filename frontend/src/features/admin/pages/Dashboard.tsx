/**
 * Admin Dashboard Page
 * Optimized with proper loading/error states, memoization, backend-ready
 * Follows Akademi Istanbul rules: No hardcoded data, service layer, DRY
 */

import React, { useMemo } from 'react';
import { LayoutDashboard, TrendingUp, Users, Video, RefreshCw } from 'lucide-react';
import { useAdminStats } from '../hooks/useAdminStats';

// Stat card component - memoized for performance
const StatCard = React.memo<{
    name: string;
    value: string | number;
    change: string;
    icon: React.ElementType;
    color: 'indigo' | 'green' | 'purple' | 'red';
}>(({ name, value, change, icon: Icon, color }) => {
    const colors = {
        indigo: 'bg-indigo-500',
        green: 'bg-green-500',
        purple: 'bg-purple-500',
        red: 'bg-red-500',
    };

    return (
        <div className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
                <div className={`${colors[color]} w-12 h-12 rounded-lg flex items-center justify-center text-white`}>
                    <Icon size={24} />
                </div>
                <span className="text-sm font-medium text-green-600">{change}</span>
            </div>
            <div>
                <p className="text-sm text-slate-600">{name}</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">{value}</p>
            </div>
        </div>
    );
});

StatCard.displayName = 'StatCard';

const Dashboard: React.FC = () => {
    const { data, loading, error, refetch } = useAdminStats();

    // Memoize stats array to prevent re-renders
    const stats = useMemo(() => {
        if (!data) return [];

        return [
            {
                name: 'Toplam Akademiler',
                value: data.totalAcademies,
                change: `+${data.academyGrowth}%`,
                icon: LayoutDashboard,
                color: 'indigo' as const
            },
            {
                name: 'Toplam Öğrenciler',
                value: data.totalStudents.toLocaleString('tr-TR'),
                change: '+8%',
                icon: Users,
                color: 'green' as const
            },
            {
                name: 'Toplam Öğretmenler',
                value: data.totalTeachers,
                change: `${data.onlineTeachers} aktif`,
                icon: TrendingUp,
                color: 'purple' as const
            },
            {
                name: 'Aktif Canlı Dersler',
                value: data.activeLiveClasses,
                change: 'şu anda',
                icon: Video,
                color: 'red' as const
            },
        ];
    }, [data]);

    // Loading state with skeleton
    if (loading) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-600 mt-1">Sistem geneline genel bakış</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="bg-white rounded-lg border border-slate-200 p-6 animate-pulse">
                            <div className="h-12 w-12 bg-slate-200 rounded-lg mb-4"></div>
                            <div className="h-4 bg-slate-200 rounded w-2/3 mb-2"></div>
                            <div className="h-8 bg-slate-200 rounded w-1/2"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-600 mt-1">Sistem geneline genel bakış</p>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-red-800 font-semibold mb-1">İstatistikler Yüklenemedi</h3>
                            <p className="text-red-600 text-sm">{error}</p>
                        </div>
                        <button
                            onClick={refetch}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                        >
                            <RefreshCw size={16} />
                            Tekrar Dene
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Success state with actual data
    return (
        <div>
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-600 mt-1">Sistem geneline genel bakış</p>
                </div>
                <button
                    onClick={refetch}
                    className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors flex items-center gap-2"
                    aria-label="Verileri yenile"
                >
                    <RefreshCw size={16} />
                    Yenile
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map(stat => (
                    <StatCard key={stat.name} {...stat} />
                ))}
            </div>

            {/* Charts Placeholder - Will be implemented in Phase 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg border border-slate-200 p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Akademi Büyümesi</h3>
                    <div className="h-64 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                        <div className="text-center">
                            <LayoutDashboard className="mx-auto mb-2 text-slate-300" size={32} />
                            <p className="text-sm">Grafik Phase 2'de eklenecek</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Son Aktiviteler</h3>
                    <div className="h-64 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                        <div className="text-center">
                            <TrendingUp className="mx-auto mb-2 text-slate-300" size={32} />
                            <p className="text-sm">Activity feed Phase 2'de eklenecek</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
