/**
 * Teacher Management Page
 * Manage teacher applications and content approval for main Akademi Istanbul
 * Follows Akademi Istanbul rules: hooks, optimization, backend-ready
 */

import React, { useState } from 'react';
import { GraduationCap, Search, Filter, RefreshCw, UserCheck, X, Eye } from 'lucide-react';

const TeacherManagement: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [showFilters, setShowFilters] = useState(false);

    // TODO: Replace with useTeacherApplications hook when backend ready
    const applications: any[] = [];
    const loading = false;
    const error = null;

    if (loading) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Öğretmen Yönetimi</h1>
                </div>
                <div className="bg-white rounded-lg border border-slate-200 p-8 animate-pulse">
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-24 bg-slate-200 rounded"></div>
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
                    <h1 className="text-3xl font-bold text-slate-900">Öğretmen Yönetimi</h1>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-red-800 font-semibold mb-1">Başvurular Yüklenemedi</h3>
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
                <h1 className="text-3xl font-bold text-slate-900">Öğretmen Yönetimi</h1>
                <p className="text-slate-600 mt-1">Ana Akademi İstanbul öğretmen başvuruları ve içerik onayı</p>
            </div>

            {/* Info Card */}
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-8">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
                        <GraduationCap size={24} className="text-white" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-indigo-900 mb-2">Ana Akademi İstanbul Özel Modül</h3>
                        <p className="text-indigo-700">
                            Bu sayfa sadece ana Akademi İstanbul için öğretmen başvurularını yönetmek ve içerik onayı süreçlerini
                            kontrol etmek için tasarlanmıştır. Diğer akademiler kendi öğretmenlerini bağımsız olarak yönetir.
                        </p>
                    </div>
                </div>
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
                                placeholder="Öğretmen adı veya email ara..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                aria-label="Öğretmen ara"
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
                            <label className="block text-sm font-medium text-slate-700 mb-2">Başvuru Durumu</label>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="all">Tümü</option>
                                <option value="PENDING">Beklemede</option>
                                <option value="APPROVED">Onaylandı</option>
                                <option value="REJECTED">Reddedildi</option>
                            </select>
                        </div>
                    </div>
                )}
            </div>

            {/* Content */}
            {applications.length === 0 ? (
                <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
                    <GraduationCap className="mx-auto mb-4 text-slate-300" size={64} />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Başvuru Bulunamadı</h3>
                    <p className="text-slate-500 mb-4">Backend hazır olduğunda öğretmen başvuruları burada görünecek</p>
                    <div className="mt-6 p-4 bg-slate-50 rounded-lg max-w-2xl mx-auto">
                        <h4 className="font-semibold text-slate-900 mb-2">Modül Özellikleri:</h4>
                        <ul className="text-left text-sm text-slate-600 space-y-1">
                            <li>• Öğretmen başvurularını inceleme ve onaylama</li>
                            <li>• Öğretmen profillerini düzenleme</li>
                            <li>• Oluşturulan içerikleri (dersler, quiz'ler) onaylama</li>
                            <li>• İçerik kalite kontrol süreci yönetimi</li>
                            <li>• Öğretmen performans metrikleri</li>
                        </ul>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-lg border border-slate-200">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Öğretmen</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Email</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Uzmanlık</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Başvuru Tarihi</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">Durum</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase">İşlemler</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {applications.map(application => (
                                    <tr key={application.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-4 text-sm font-medium text-slate-900">{application.teacher_name}</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">{application.email}</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">{application.expertise}</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {new Date(application.created_at).toLocaleDateString('tr-TR')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${application.status === 'APPROVED' ? 'bg-green-100 text-green-700' :
                                                    application.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                                                        'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {application.status === 'APPROVED' ? 'Onaylandı' :
                                                    application.status === 'REJECTED' ? 'Reddedildi' : 'Beklemede'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button className="p-1.5 hover:bg-slate-100 rounded" aria-label="Detayları gör">
                                                    <Eye size={16} className="text-slate-600" />
                                                </button>
                                                <button className="p-1.5 hover:bg-green-50 rounded" aria-label="Onayla">
                                                    <UserCheck size={16} className="text-green-600" />
                                                </button>
                                                <button className="p-1.5 hover:bg-red-50 rounded" aria-label="Reddet">
                                                    <X size={16} className="text-red-600" />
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

export default React.memo(TeacherManagement);
