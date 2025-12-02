/**
 * Academies Page
 * Full implementation with filters, grid/table view, CRUD operations
 * Follows Akademi Istanbul rules: Service layer, hooks, optimization, security
 */

import React, { useState, useMemo, useCallback } from 'react';
import { Plus, Search, Filter, Grid, List, RefreshCw, X, Building2 } from 'lucide-react';
import { useAcademies } from '../hooks/useAcademies';
import AcademyCard from '../components/AcademyCard';
import { AcademyCreationModal } from '../components/AcademyCreationModal';

type ViewMode = 'grid' | 'table';
type StatusFilter = 'all' | 'active' | 'inactive' | 'suspended';
type SortOption = 'name' | 'date' | 'students';

const Academies: React.FC = () => {
    // State management
    const [viewMode, setViewMode] = useState<ViewMode>('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
    const [sortBy, setSortBy] = useState<SortOption>('date');
    const [showFilters, setShowFilters] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Memoize filters object for useAcademies
    const filters = useMemo(() => {
        const params: Record<string, any> = {};

        if (searchQuery) {
            params.search = searchQuery;
        }

        if (statusFilter !== 'all') {
            params.status = statusFilter;
        }

        params.ordering = sortBy === 'name' ? 'name' : sortBy === 'date' ? '-created_at' : '-student_count';

        return params;
    }, [searchQuery, statusFilter, sortBy]);

    // Hook with filters
    const { academies, loading, error, refetch, remove } = useAcademies(filters);

    // Memoized handlers with useCallback
    const handleView = useCallback((id: number) => {
        // TODO: Implement detail modal in Phase 3.4
        // Opens academy detail modal with tabs
    }, []);

    const handleEdit = useCallback((id: number) => {
        // TODO: Implement edit modal
        // Opens academy wizard in edit mode
    }, []);

    const handleDelete = useCallback(async (id: number) => {
        if (window.confirm('Bu akademiyi silmek istediğinizden emin misiniz?')) {
            try {
                await remove(id);
            } catch (err) {
                alert('Akademi silinirken hata oluştu');
            }
        }
    }, [remove]);

    const handleClearFilters = useCallback(() => {
        setSearchQuery('');
        setStatusFilter('all');
        setSortBy('date');
    }, []);

    // Memoize filtered count
    const filteredCount = useMemo(() => academies.length, [academies.length]);

    // Loading state with skeleton
    if (loading) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Akademiler</h1>
                    <p className="text-slate-600 mt-1">Tüm akademileri yönet</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="bg-white rounded-lg border border-slate-200 p-6 animate-pulse">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-slate-200 rounded-lg"></div>
                                <div className="flex-1">
                                    <div className="h-4 bg-slate-200 rounded w-2/3 mb-2"></div>
                                    <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                                </div>
                            </div>
                            <div className="h-20 bg-slate-200 rounded mb-4"></div>
                            <div className="h-4 bg-slate-200 rounded w-1/3"></div>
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
                    <h1 className="text-3xl font-bold text-slate-900">Akademiler</h1>
                    <p className="text-slate-600 mt-1">Tüm akademileri yönet</p>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-red-800 font-semibold mb-1">Akademiler Yüklenemedi</h3>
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

    // Success state
    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Akademiler</h1>
                        <p className="text-slate-600 mt-1">
                            {filteredCount} akademi {searchQuery || statusFilter !== 'all' ? 'bulundu' : 'mevcut'}
                        </p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
                        aria-label="Yeni akademi oluştur"
                    >
                        <Plus size={20} />
                        Yeni Akademi
                    </button>
                </div>

                {/* Filters Bar */}
                <div className="bg-white rounded-lg border border-slate-200 p-4">
                    <div className="flex items-center gap-4 flex-wrap">
                        {/* Search */}
                        <div className="flex-1 min-w-[300px]">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Akademi adı veya subdomain ara..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    aria-label="Akademi ara"
                                />
                            </div>
                        </div>

                        {/* Filters Toggle */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`px-4 py-2 rounded-lg border transition-colors flex items-center gap-2 ${showFilters ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                                }`}
                        >
                            <Filter size={20} />
                            Filtreler
                        </button>

                        {/* View Mode Toggle */}
                        <div className="flex items-center gap-2 border border-slate-200 rounded-lg p-1">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-600 hover:bg-slate-100'
                                    }`}
                                aria-label="Grid görünümü"
                            >
                                <Grid size={20} />
                            </button>
                            <button
                                onClick={() => setViewMode('table')}
                                className={`p-2 rounded-lg transition-colors ${viewMode === 'table' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-600 hover:bg-slate-100'
                                    }`}
                                aria-label="Liste görünümü"
                            >
                                <List size={20} />
                            </button>
                        </div>

                        {/* Refresh */}
                        <button
                            onClick={refetch}
                            className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                            aria-label="Verileri yenile"
                        >
                            <RefreshCw size={20} className="text-slate-600" />
                        </button>
                    </div>

                    {/* Advanced Filters */}
                    {showFilters && (
                        <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                            {/* Status Filter */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Durum
                                </label>
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                >
                                    <option value="all">Tümü</option>
                                    <option value="active">Aktif</option>
                                    <option value="inactive">Pasif</option>
                                    <option value="suspended">Askıya Alındı</option>
                                </select>
                            </div>

                            {/* Sort By */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Sırala
                                </label>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                >
                                    <option value="date">En Yeni</option>
                                    <option value="name">İsme Göre</option>
                                    <option value="students">Öğrenci Sayısı</option>
                                </select>
                            </div>

                            {/* Clear Filters */}
                            <div className="flex items-end">
                                <button
                                    onClick={handleClearFilters}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-slate-700"
                                >
                                    <X size={16} />
                                    Filtreleri Temizle
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            {academies.length === 0 ? (
                <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
                    <Building2 className="mx-auto mb-4 text-slate-300" size={64} />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                        {searchQuery || statusFilter !== 'all' ? 'Akademi Bulunamadı' : 'Henüz Akademi Yok'}
                    </h3>
                    <p className="text-slate-500 mb-6">
                        {searchQuery || statusFilter !== 'all'
                            ? 'Arama kriterleri değiştirilerek tekrar deneyin'
                            : 'İlk akademinizi oluşturmak için yukarıdaki butona tıklayın'}
                    </p>
                    {(searchQuery || statusFilter !== 'all') && (
                        <button
                            onClick={handleClearFilters}
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            Filtreleri Temizle
                        </button>
                    )}
                </div>
            ) : (
                <>
                    {viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {academies.map(academy => (
                                <AcademyCard
                                    key={academy.id}
                                    academy={academy}
                                    onView={handleView}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-lg border border-slate-200 p-4">
                            <p className="text-slate-500 text-center py-8">
                                Tablo görünümü yakında eklenecek
                            </p>
                        </div>
                    )}
                </>
            )}

            {/* Academy Creation Modal */}
            <AcademyCreationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={() => {
                    refetch(); // Refresh list after creation
                    setIsModalOpen(false);
                }}
            />
        </div>
    );
};

export default React.memo(Academies);
