/**
 * Academy Card Component
 * Displays individual academy with stats and actions
 * Follows Akademi Istanbul rules: DRY, memoization, accessibility
 */

import React, { useMemo } from 'react';
import { Building2, Users, GraduationCap, Shield, MoreVertical, Eye, Edit, Trash2 } from 'lucide-react';
import type { Academy } from '../types/admin';

interface AcademyCardProps {
    academy: Academy;
    onView: (id: number) => void;
    onEdit: (id: number) => void;
    onDelete: (id: number) => void;
}

// Status badge colors - memoized constant
const STATUS_COLORS = {
    active: 'bg-green-100 text-green-700 border-green-200',
    inactive: 'bg-gray-100 text-gray-700 border-gray-200',
    suspended: 'bg-red-100 text-red-700 border-red-200',
} as const;

const STATUS_LABELS = {
    active: 'Aktif',
    inactive: 'Pasif',
    suspended: 'Askıya Alındı',
} as const;

const AcademyCard: React.FC<AcademyCardProps> = React.memo(({ academy, onView, onEdit, onDelete }) => {
    const [showMenu, setShowMenu] = React.useState(false);

    // Memoize formatted date
    const createdDate = useMemo(() => {
        return new Date(academy.created_at).toLocaleDateString('tr-TR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }, [academy.created_at]);

    // Memoize status color
    const statusColor = useMemo(() => STATUS_COLORS[academy.status], [academy.status]);
    const statusLabel = useMemo(() => STATUS_LABELS[academy.status], [academy.status]);

    return (
        <div className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-lg transition-shadow relative">
            {/* Action Menu */}
            <div className="absolute top-4 right-4">
                <button
                    onClick={() => setShowMenu(!showMenu)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                    aria-label="Akademi menüsü"
                >
                    <MoreVertical size={20} className="text-slate-600" />
                </button>

                {showMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg border border-slate-200 shadow-lg z-10">
                        <button
                            onClick={() => {
                                onView(academy.id);
                                setShowMenu(false);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                        >
                            <Eye size={16} />
                            Detayları Gör
                        </button>
                        <button
                            onClick={() => {
                                onEdit(academy.id);
                                setShowMenu(false);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                        >
                            <Edit size={16} />
                            Düzenle
                        </button>
                        <button
                            onClick={() => {
                                onDelete(academy.id);
                                setShowMenu(false);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-red-50 flex items-center gap-2 text-red-600"
                        >
                            <Trash2 size={16} />
                            Sil
                        </button>
                    </div>
                )}
            </div>

            {/* Logo */}
            <div className="flex items-center gap-4 mb-4">
                {academy.logo ? (
                    <img
                        src={academy.logo}
                        alt={`${academy.name} logo`}
                        className="w-16 h-16 rounded-lg object-cover border border-slate-200"
                    />
                ) : (
                    <div className="w-16 h-16 rounded-lg bg-indigo-100 flex items-center justify-center">
                        <Building2 size={32} className="text-indigo-600" />
                    </div>
                )}
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900 truncate">{academy.name}</h3>
                    <p className="text-sm text-slate-500 truncate">{academy.subdomain}.academyapp.com</p>
                </div>
            </div>

            {/* Status Badge */}
            <div className="mb-4">
                <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full border ${statusColor}`}>
                    {statusLabel}
                </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                        <Users size={16} className="text-indigo-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{academy.student_count}</p>
                    <p className="text-xs text-slate-500">Öğrenci</p>
                </div>
                <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                        <GraduationCap size={16} className="text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{academy.teacher_count}</p>
                    <p className="text-xs text-slate-500">Öğretmen</p>
                </div>
                <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                        <Shield size={16} className="text-green-600" />
                    </div>
                    <p className="text-2xl font-bold text-slate-900">{academy.admin_count}</p>
                    <p className="text-xs text-slate-500">Admin</p>
                </div>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500">Oluşturulma: {createdDate}</p>
            </div>
        </div>
    );
});

AcademyCard.displayName = 'AcademyCard';

export default AcademyCard;
