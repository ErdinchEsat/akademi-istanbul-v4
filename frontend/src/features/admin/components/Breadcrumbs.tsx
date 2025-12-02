/**
 * Breadcrumb Navigation Component
 * Shows current location in admin panel hierarchy
 * Follows Akademi Istanbul rules: DRY, memoization, accessibility
 */

import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
    label: string;
    path: string;
}

const Breadcrumbs: React.FC = () => {
    const location = useLocation();

    // Memoize breadcrumb items from current path
    const breadcrumbs = useMemo((): BreadcrumbItem[] => {
        const pathnames = location.pathname.split('/').filter(x => x);

        // Map paths to readable labels
        const labelMap: Record<string, string> = {
            'admin': 'Admin Panel',
            'academies': 'Akademiler',
            'live-classes': 'Canlı Dersler',
            'lessons': 'Tüm Dersler',
            'users': 'Kullanıcılar',
            'teacher-management': 'Öğretmen Yönetimi',
            'logs': 'Sistem Logları',
        };

        const items: BreadcrumbItem[] = [];
        let currentPath = '';

        pathnames.forEach((segment) => {
            currentPath += `/${segment}`;
            items.push({
                label: labelMap[segment] || segment,
                path: currentPath,
            });
        });

        return items;
    }, [location.pathname]);

    // Don't show breadcrumbs on admin root
    if (location.pathname === '/admin' || location.pathname === '/admin/') {
        return null;
    }

    return (
        <nav className="flex items-center gap-2 text-sm mb-6" aria-label="Breadcrumb">
            <Link
                to="/admin"
                className="flex items-center gap-1 text-slate-600 hover:text-indigo-600 transition-colors"
            >
                <Home size={16} />
                <span>Ana Sayfa</span>
            </Link>

            {breadcrumbs.map((item, index) => {
                const isLast = index === breadcrumbs.length - 1;

                return (
                    <React.Fragment key={item.path}>
                        <ChevronRight size={16} className="text-slate-400" />
                        {isLast ? (
                            <span className="text-slate-900 font-medium">{item.label}</span>
                        ) : (
                            <Link
                                to={item.path}
                                className="text-slate-600 hover:text-indigo-600 transition-colors"
                            >
                                {item.label}
                            </Link>
                        )}
                    </React.Fragment>
                );
            })}
        </nav>
    );
};

export default React.memo(Breadcrumbs);
