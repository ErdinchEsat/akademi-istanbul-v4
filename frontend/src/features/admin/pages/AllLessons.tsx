/**
 * All Lessons Page
 * Browse and manage all lessons across academies
 * Follows Akademi Istanbul rules: hooks, optimization, pagination
 */

import React, { useState, useMemo, useCallback } from 'react';
import { BookOpen, Search, Filter, RefreshCw, Eye, Edit, Trash2, Play, FileText, Award, Video } from 'lucide-react';
import Pagination from '../components/Pagination';

// Lesson type icons
const LESSON_TYPE_ICONS = {
    VIDEO: Video,
    DOCUMENT: FileText,
    QUIZ: Award,
    LIVE: Play,
} as const;

const AllLessons: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [showFilters, setShowFilters] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(25);

    // TODO: Replace with useLessons hook when backend is ready
    const lessons: any[] = [];
    const loading = false;
    const error = null;
    const totalLessons = 0;

    // Memoize total pages
    const totalPages = useMemo(() => Math.ceil(totalLessons / itemsPerPage), [totalLessons, itemsPerPage]);

    const handlePageChange = useCallback((page: number) => {
        setCurrentPage(page);
    }, []);

    const handleItemsPerPageChange = useCallback((items: number) => {
        setItemsPerPage(items);
        setCurrentPage(1);
    }, []);

    if (loading) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Tüm Dersler</h1>
                </div>
                <div className="bg-white rounded-lg border border-slate-200 p-8 animate-pulse">
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="h-16 bg-slate-200 rounded"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Tüm Dersler</h1>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-red-800 font-semibold mb-1">Dersler Yüklenemedi</h3>
                            <p className="text-red-600 text-sm">{error}</p>
                        </div>
                        <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2">
                            <RefreshCw size={16} />
                            Tekrar Dene
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Tüm Dersler</h1>
                <p className="text-slate-600 mt-1">{totalLessons} ders bulundu</p>
            </div>

            {/* Filters Bar */}
            <div className="bg-white rounded-lg border border-slate-200 p-4 mb-6">
                <div className="flex items-center gap-4 flex-wrap">
                    {/* Search */}
                    <div className="flex-1 min-w-[300px]">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                placeholder="Ders başlığı ara..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                aria-label="Ders ara"
                            />
                        </div>
                    </div>

                    {/* Filters Toggle */}
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`px-4 py-2 rounded-lg border transition-colors flex items-center gap-2 ${showFilters ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'border-slate-200 hover:bg-slate-50'
                            }`}
                    >
                        <Filter size={20} />
                        Filtreler
                    </button>

                    {/* Refresh */}
                    <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50" aria-label="Verileri yenile">
                        <RefreshCw size={20} className="text-slate-600" />
                    </button>
                </div>

                {/* Advanced Filters */}
                {showFilters && (
                    <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Ders Tipi</label>
                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="all">Tümü</option>
                                <option value="VIDEO">Video</option>
                                <option value="DOCUMENT">Doküman</option>
                                <option value="QUIZ">Quiz</option>
                                <option value="LIVE">Canlı Ders</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Durum</label>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="all">Tümü</option>
                                <option value="PUBLISHED">Yayında</option>
                                <option value="DRAFT">Taslak</option>
                                <option value="PROCESSING">İşleniyor</option>
                            </select>
                        </div>
                    </div>
                )}
            </div>

            {/* Lessons Table */}
            {lessons.length === 0 ? (
                <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
                    <BookOpen className="mx-auto mb-4 text-slate-300" size={64} />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Ders Bulunamadı</h3>
                    <p className="text-slate-500">Backend hazır olduğunda dersler burada görünecek</p>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Ders Başlığı</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Tip</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Kurs</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Akademi</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Öğretmen</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Durum</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">İzlenme</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">İşlemler</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {lessons.map(lesson => {
                                    const TypeIcon = LESSON_TYPE_ICONS[lesson.type as keyof typeof LESSON_TYPE_ICONS] || BookOpen;

                                    return (
                                        <tr key={lesson.id} className="hover:bg-slate-50">
                                            <td className="px-6 py-4 text-sm font-medium text-slate-900">{lesson.title}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <TypeIcon size={16} className="text-slate-500" />
                                                    <span className="text-sm text-slate-600">{lesson.type}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{lesson.course_name}</td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{lesson.academy_name}</td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{lesson.teacher_name}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${lesson.status === 'PUBLISHED' ? 'bg-green-100 text-green-700' :
                                                        lesson.status === 'DRAFT' ? 'bg-gray-100 text-gray-700' :
                                                            'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {lesson.status === 'PUBLISHED' ? 'Yayında' : lesson.status === 'DRAFT' ? 'Taslak' : 'İşleniyor'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">{lesson.views || 0}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button className="p-1.5 hover:bg-slate-100 rounded" aria-label="Önizle">
                                                        <Eye size={16} className="text-slate-600" />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-blue-50 rounded" aria-label="Düzenle">
                                                        <Edit size={16} className="text-blue-600" />
                                                    </button>
                                                    <button className="p-1.5 hover:bg-red-50 rounded" aria-label="Sil">
                                                        <Trash2 size={16} className="text-red-600" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalLessons > 0 && (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                            itemsPerPage={itemsPerPage}
                            onItemsPerPageChange={handleItemsPerPageChange}
                            totalItems={totalLessons}
                        />
                    )}
                </div>
            )}
        </div>
    );
};

export default React.memo(AllLessons);
