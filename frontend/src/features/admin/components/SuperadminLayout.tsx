/**
 * Superadmin Layout Component
 * Optimized with memoization, DRY utils, secure auth checks
 * Follows Akademi Istanbul rules: No code duplication, proper cleanup, security
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link, Outlet, useLocation, useOutletContext } from 'react-router-dom';
import {
    LayoutDashboard,
    Building2,
    Video,
    BookOpen,
    Users,
    GraduationCap,
    ScrollText,
    Menu,
    X,
    Search,
    Bell,
    ChevronDown
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getInitials } from '../utils/avatar';
import Breadcrumbs from './Breadcrumbs';

// Navigation items - memoized outside component
const NAVIGATION_ITEMS = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Akademiler', href: '/admin/academies', icon: Building2 },
    { name: 'Canlı Dersler', href: '/admin/live-classes', icon: Video },
    { name: 'Tüm Dersler', href: '/admin/lessons', icon: BookOpen },
    { name: 'Kullanıcılar', href: '/admin/users', icon: Users },
    { name: 'Öğretmen Yönetimi', href: '/admin/teacher-management', icon: GraduationCap },
    { name: 'Loglar', href: '/admin/logs', icon: ScrollText },
] as const;

const SuperadminLayout: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();
    const { user } = useAuth();
    const { setAuthModalOpen } = useOutletContext<{ setAuthModalOpen: (open: boolean) => void }>();

    // Open auth modal if not authenticated
    useEffect(() => {
        if (!user) {
            setAuthModalOpen(true);
        }
    }, [user, setAuthModalOpen]);

    // Memoized helper function for active route check
    const isActive = useCallback((path: string) => {
        if (path === '/admin') {
            return location.pathname === '/admin';
        }
        return location.pathname.startsWith(path);
    }, [location.pathname]);

    // Memoized user initials using DRY utility
    const userInitials = useMemo(() => getInitials(user?.name), [user?.name]);

    // Memoized toggle sidebar handler
    const toggleSidebar = useCallback(() => {
        setSidebarOpen(prev => !prev);
    }, []);

    // Show login prompt if not authenticated
    if (!user) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-slate-50">
                <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-4">
                        <Users size={40} className="text-indigo-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Admin Girişi Gerekli</h2>
                    <p className="text-slate-600 mb-6">Bu sayfaya erişmek için admin hesabınızla giriş yapmalısınız</p>
                    <div className="flex gap-3 justify-center">
                        <button
                            onClick={() => setAuthModalOpen(true)}
                            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                        >
                            Giriş Yap
                        </button>
                        <Link
                            to="/"
                            className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors font-medium"
                        >
                            Ana Sayfa
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // Security: Show unauthorized if not admin (CRITICAL - prevents privilege escalation)
    if (user.role !== 'ADMIN') {
        return (
            <div className="flex items-center justify-center min-h-screen bg-slate-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-2">Yetkisiz Erişim</h2>
                    <p className="text-slate-600 mb-4">Bu sayfaya erişim yetkiniz yok</p>
                    <Link to="/" className="text-indigo-600 hover:underline">Ana sayfaya dön</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-slate-50">
            {/* Sidebar */}
            <aside
                className={`${sidebarOpen ? 'w-64' : 'w-20'
                    } bg-white border-r border-slate-200 transition-all duration-300 flex flex-col`}
            >
                {/* Logo */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200">
                    {sidebarOpen && (
                        <h1 className="text-xl font-bold text-indigo-600">
                            Admin Panel
                        </h1>
                    )}
                    <button
                        onClick={toggleSidebar}
                        className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
                        aria-label={sidebarOpen ? 'Sidebar\'ı kapat' : 'Sidebar\'ı aç'}
                    >
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Navigation - Optimized with useMemo */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {NAVIGATION_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${active
                                    ? 'bg-indigo-50 text-indigo-600 font-medium'
                                    : 'text-slate-700 hover:bg-slate-50'
                                    }`}
                                title={!sidebarOpen ? item.name : undefined}
                            >
                                <Icon size={20} className="flex-shrink-0" />
                                {sidebarOpen && <span>{item.name}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* User Profile - DRY utility usage */}
                {sidebarOpen && (
                    <div className="p-4 border-t border-slate-200">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold">
                                {userInitials}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-slate-900 truncate">
                                    {user.name}
                                </p>
                                <p className="text-xs text-slate-500 truncate">Superadmin</p>
                            </div>
                        </div>
                    </div>
                )}
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* TopBar */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
                    {/* Search */}
                    <div className="flex-1 max-w-lg">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                placeholder="Global arama..."
                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                aria-label="Global arama"
                            />
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-4">
                        {/* Notifications */}
                        <button
                            className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                            aria-label="Bildirimler"
                        >
                            <Bell size={20} />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>

                        {/* User Menu - DRY utility usage */}
                        <button
                            className="flex items-center gap-2 px-3 py-2 hover:bg-slate-100 rounded-lg"
                            aria-label="Kullanıcı menüsü"
                        >
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold">
                                {userInitials}
                            </div>
                            <ChevronDown size={16} className="text-slate-600" />
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-6">
                    <Breadcrumbs />
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default React.memo(SuperadminLayout);
