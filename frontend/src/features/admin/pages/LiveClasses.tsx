/**
 * Live Classes Page
 * Real-time monitoring of live classes across all academies
 * Follows Akademi Istanbul rules: hooks, loading states, optimization
 */

import React, { useMemo } from 'react';
import { Video, RefreshCw, Eye, Calendar } from 'lucide-react';
import { useLiveClasses } from '../hooks/useLiveClasses';

const LiveClasses: React.FC = () => {
    const { liveClasses, ongoingClasses, loading, error, refetch } = useLiveClasses();

    // Memoize ongoing count
    const ongoingCount = useMemo(() => ongoingClasses.length, [ongoingClasses.length]);

    if (loading) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Canlı Dersler</h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-white rounded-lg border border-slate-200 p-6 animate-pulse">
                            <div className="h-24 bg-slate-200 rounded mb-4"></div>
                            <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Canlı Dersler</h1>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-red-800 font-semibold mb-1">Canlı Dersler Yüklenemedi</h3>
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
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Canlı Dersler</h1>
                        <p className="text-slate-600 mt-1">
                            {ongoingCount > 0 ? (
                                <span className="flex items-center gap-2">
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                    </span>
                                    {ongoingCount} ders şu anda CANLI
                                </span>
                            ) : (
                                'Tüm akademilerdeki canlı dersleri izle'
                            )}
                        </p>
                    </div>
                    <button
                        onClick={refetch}
                        className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 flex items-center gap-2"
                        aria-label="Verileri yenile"
                    >
                        <RefreshCw size={16} />
                        Yenile
                    </button>
                </div>
            </div>

            {/* Content */}
            {liveClasses.length === 0 ? (
                <div className="bg-white rounded-lg border border-slate-200 p-12 text-center">
                    <Video className="mx-auto mb-4 text-slate-300" size={64} />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Aktif Canlı Ders Yok</h3>
                    <p className="text-slate-500">Şu anda devam eden veya zamanlanmış canlı ders bulunmuyor</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {liveClasses.map(liveClass => (
                        <div key={liveClass.id} className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-lg transition-shadow">
                            {liveClass.status === 'ongoing' && (
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                    </span>
                                    <span className="text-xs font-semibold text-red-600 uppercase">CANLI</span>
                                </div>
                            )}

                            <h3 className="text-lg font-semibold text-slate-900 mb-2">{liveClass.title}</h3>
                            <p className="text-sm text-slate-600 mb-4">{liveClass.academy_name}</p>

                            <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                                <Calendar size={16} />
                                {new Date(liveClass.start_time).toLocaleString('tr-TR')}
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                <span className="text-sm text-slate-600">
                                    {liveClass.participants_count}/{liveClass.max_participants} katılımcı
                                </span>
                                <button
                                    className="px-3 py-1.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 flex items-center gap-2"
                                    aria-label="Dersi izle"
                                >
                                    <Eye size={16} />
                                    İzle
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default React.memo(LiveClasses);
