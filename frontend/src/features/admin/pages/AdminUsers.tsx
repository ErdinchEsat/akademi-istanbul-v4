/**
 * Admin Users Page
 * User management with stats, filters, table view, bulk actions
 * Follows Akademi Istanbul rules: hooks, optimization, security
 */

import React, { useState, useMemo, useCallback } from 'react';
import { Users as UsersIcon, RefreshCw, Search, Filter, Eye, Ban, Trash2, UserCheck } from 'lucide-react';
import { useUsers } from '../hooks/useUsers';
import { getInitials } from '../utils/avatar';

const AdminUsers: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [academyFilter, setAcademyFilter] = useState('all');
    const [roleFilter, setRoleFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [showFilters, setShowFilters] = useState(false);
    const [selectedUsers, setSelectedUsers] = useState<number[]>([]);

    // Memoize filters
    const filters = useMemo(() => {
        const params: any = {};
        if (searchQuery) params.search = searchQuery;
        if (academyFilter !== 'all') params.academy = academyFilter;
        if (roleFilter !== 'all') params.role = roleFilter;
        if (statusFilter !== 'all') params.status = statusFilter;
        return params;
    }, [searchQuery, academyFilter, roleFilter, statusFilter]);

    const { users, stats, loading, error, refetch, suspend, activate, remove, bulkSuspend, bulkDelete } = useUsers(filters);

    // Memoized handlers
    const handleSuspend = useCallback(async (userId: number) => {
        if (window.confirm('Bu kullanıcıyı askıya almak istediğinizden emin misiniz?')) {
            try {
                await suspend(userId);
            } catch (err) {
                alert('Kullanıcı askıya alınamadı');
            }
        }
    }, [suspend]);

    const handleActivate = useCallback(async (userId: number) => {
        try {
            await activate(userId);
        } catch (err) {
            alert('Kullanıcı aktif edilemedi');
        }
    }, [activate]);

    const handleDelete = useCallback(async (userId: number) => {
        if (window.confirm('Bu kullanıcıyı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz!')) {
            try {
                await remove(userId);
            } catch (err) {
                alert('Kullanıcı silinemedi');
            }
        }
    }, [remove]);

    const handleBulkSuspend = useCallback(async () => {
        if (selectedUsers.length === 0) return;
        if (window.confirm(`${selectedUsers.length} kullanıcıyı askıya almak istediğinizden emin misiniz?`)) {
            try {
                await bulkSuspend(selectedUsers);
                setSelectedUsers([]);
            } catch (err) {
                alert('Toplu askıya alma işlemi başarısız');
            }
        }
    }, [selectedUsers, bulkSuspend]);

    const handleBulkDelete = useCallback(async () => {
        if (selectedUsers.length === 0) return;
        if (window.confirm(`${selectedUsers.length} kullanıcıyı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz!`)) {
            try {
                await bulkDelete(selectedUsers);
                setSelectedUsers([]);
            } catch (err) {
                alert('Toplu silme işlemi başarısız');
            }
        }
    }, [selectedUsers, bulkDelete]);

    const toggleUserSelection = useCallback((userId: number) => {
        setSelectedUsers(prev =>
            prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
        );
    }, []);

    const toggleAllSelection = useCallback(() => {
        if (selectedUsers.length === users.length) {
            setSelectedUsers([]);
        } else {
            setSelectedUsers(users.map(u => u.id));
        }
    }, [selectedUsers.length, users]);

    // Role badge colors
    const getRoleBadge = (role: string) => {
        const badges = {
            STUDENT: 'bg-blue-100 text-blue-700',
            TEACHER: 'bg-purple-100 text-purple-700',
            ADMIN: 'bg-red-100 text-red-700',
        };
        return badges[role as keyof typeof badges] || 'bg-gray-100 text-gray-700';
    };

    // Status badge colors
    const getStatusBadge = (status: string) => {
        const badges = {
            active: 'bg-green-100 text-green-700',
            inactive: 'bg-gray-100 text-gray-700',
            suspended: 'bg-red-100 text-red-700',
        };
        return badges[status as keyof typeof badges] || 'bg-gray-100 text-gray-700';
    };

    if (loading) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Kullanıcılar</h1>
                </div>
                {/* Stats Loading */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="bg-white rounded-lg border border-slate-200 p-6 animate-pulse">
                            <div className="h-12 bg-slate-200 rounded mb-2"></div>
                            <div className="h-8 bg-slate-200 rounded w-1/2"></div>
                        </div>
                    ))}
                </div>
                {/* Table Loading */}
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
                    <h1 className="text-3xl font-bold text-slate-900">Kullanıcılar</h1>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-red-800 font-semibold mb-1">Kullanıcılar Yüklenemedi</h3>
                            <p className="text-red-600 text-sm">{error}</p>
                        </div>
                        <button
                            onClick={refetch}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                        >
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
                <h1 className="text-3xl font-bold text-slate-900">Kullanıcılar</h1>
                <p className="text-slate-600 mt-1">{users.length} kullanıcı bulundu</p>
            </div>

            {/* Stats Cards */}
            {stats && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg border border-slate-200 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                                <UsersIcon size={24} className="text-blue-600" />
                            </div>
                        </div>
                        <p className="text-sm text-slate-600">Toplam Öğrenci</p>
                        <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalStudents.toLocaleString('tr-TR')}</p>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                                <UsersIcon size={24} className="text-purple-600" />
                            </div>
                        </div>
                        <p className="text-sm text-slate-600">Toplam Öğretmen</p>
                        <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalTeachers.toLocaleString('tr-TR')}</p>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
                                <UsersIcon size={24} className="text-red-600" />
                            </div>
                        </div>
                        <p className="text-sm text-slate-600">Toplam Admin</p>
                        <p className="text-3xl font-bold text-slate-900 mt-1">{stats.totalAdmins.toLocaleString('tr-TR')}</p>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 p-6">
                        <div className="flex items-center justify-between mb-2">
                            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                                <UsersIcon size={24} className="text-green-600" />
                            </div>
                        </div>
                        <p className="text-sm text-slate-600">Bugün Aktif</p>
                        <p className="text-3xl font-bold text-slate-900 mt-1">{stats.activeToday.toLocaleString('tr-TR')}</p>
                    </div>
                </div>
            )}

            {/* Filters Bar */}
            <div className="bg-white rounded-lg border border-slate-200 p-4 mb-6">
                <div className="flex items-center gap-4 flex-wrap">
                    {/* Search */}
                    <div className="flex-1 min-w-[300px]">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                placeholder="İsim, email veya akademi ara..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
                    <button
                        onClick={refetch}
                        className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"
                        aria-label="Verileri yenile"
                    >
                        <RefreshCw size={20} className="text-slate-600" />
                    </button>
                </div>

                {/* Advanced Filters */}
                {showFilters && (
                    <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Rol</label>
                            <select
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="all">Tümü</option>
                                <option value="STUDENT">Öğrenci</option>
                                <option value="TEACHER">Öğretmen</option>
                                <option value="ADMIN">Admin</option>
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
                                <option value="active">Aktif</option>
                                <option value="inactive">Pasif</option>
                                <option value="suspended">Askıya Alındı</option>
                            </select>
                        </div>
                    </div>
                )}
            </div>

            {/* Bulk Actions */}
            {selectedUsers.length > 0 && (
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center justify-between">
                        <p className="text-indigo-900 font-medium">{selectedUsers.length} kullanıcı seçildi</p>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleBulkSuspend}
                                className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 flex items-center gap-2"
                            >
                                <Ban size={16} />
                                Askıya Al
                            </button>
                            <button
                                onClick={handleBulkDelete}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2"
                            >
                                <Trash2 size={16} />
                                Sil
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Users Table */}
            {users.length === 0 ? (
                <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
                    <UsersIcon className="mx-auto mb-4 text-slate-300" size={64} />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Kullanıcı Bulunamadı</h3>
                    <p className="text-slate-500">Arama kriterlerine uygun kullanıcı bulunamadı</p>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-3 text-left">
                                        <input
                                            type="checkbox"
                                            checked={selectedUsers.length === users.length && users.length > 0}
                                            onChange={toggleAllSelection}
                                            className="rounded border-slate-300"
                                        />
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Kullanıcı</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Rol</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Akademi</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Durum</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">İşlemler</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {users.map(user => (
                                    <tr key={user.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-4">
                                            <input
                                                type="checkbox"
                                                checked={selectedUsers.includes(user.id)}
                                                onChange={() => toggleUserSelection(user.id)}
                                                className="rounded border-slate-300"
                                            />
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold">
                                                    {getInitials(user.name)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-slate-900">{user.name}</p>
                                                    <p className="text-xs text-slate-500">{user.last_login ? `Son giriş: ${new Date(user.last_login).toLocaleDateString('tr-TR')}` : 'Hiç giriş yapmadı'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getRoleBadge(user.role)}`}>
                                                {user.role === 'STUDENT' ? 'Öğrenci' : user.role === 'TEACHER' ? 'Öğretmen' : 'Admin'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600">{user.academy_name || '-'}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(user.status)}`}>
                                                {user.status === 'active' ? 'Aktif' : user.status === 'suspended' ? 'Askıda' : 'Pasif'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    className="p-1.5 hover:bg-slate-100 rounded"
                                                    aria-label="Detayları gör"
                                                >
                                                    <Eye size={16} className="text-slate-600" />
                                                </button>
                                                {user.status === 'active' ? (
                                                    <button
                                                        onClick={() => handleSuspend(user.id)}
                                                        className="p-1.5 hover:bg-yellow-50 rounded"
                                                        aria-label="Askıya al"
                                                    >
                                                        <Ban size={16} className="text-yellow-600" />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={() => handleActivate(user.id)}
                                                        className="p-1.5 hover:bg-green-50 rounded"
                                                        aria-label="Aktif et"
                                                    >
                                                        <UserCheck size={16} className="text-green-600" />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleDelete(user.id)}
                                                    className="p-1.5 hover:bg-red-50 rounded"
                                                    aria-label="Sil"
                                                >
                                                    <Trash2 size={16} className="text-red-600" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default React.memo(AdminUsers);
