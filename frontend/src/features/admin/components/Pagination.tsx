/**
 * Pagination Component
 * Reusable pagination for tables and grids
 * Follows Akademi Istanbul rules: DRY, React.memo, accessibility
 */

import React, { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    itemsPerPage: number;
    onItemsPerPageChange: (items: number) => void;
    totalItems: number;
}

const Pagination: React.FC<PaginationProps> = React.memo(({
    currentPage,
    totalPages,
    onPageChange,
    itemsPerPage,
    onItemsPerPageChange,
    totalItems
}) => {
    // Memoize page range
    const pageRange = useMemo(() => {
        const range: number[] = [];
        const maxVisible = 7;

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) {
                range.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 5; i++) range.push(i);
                range.push(-1); // Ellipsis
                range.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                range.push(1);
                range.push(-1);
                for (let i = totalPages - 4; i <= totalPages; i++) range.push(i);
            } else {
                range.push(1);
                range.push(-1);
                for (let i = currentPage - 1; i <= currentPage + 1; i++) range.push(i);
                range.push(-1);
                range.push(totalPages);
            }
        }

        return range;
    }, [currentPage, totalPages]);

    // Memoize start/end items
    const startItem = useMemo(() => (currentPage - 1) * itemsPerPage + 1, [currentPage, itemsPerPage]);
    const endItem = useMemo(() => Math.min(currentPage * itemsPerPage, totalItems), [currentPage, itemsPerPage, totalItems]);

    if (totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-white">
            {/* Items info */}
            <div className="flex items-center gap-4">
                <p className="text-sm text-slate-600">
                    {startItem}-{endItem} arası gösteriliyor (Toplam {totalItems})
                </p>

                {/* Items per page selector */}
                <div className="flex items-center gap-2">
                    <label htmlFor="items-per-page" className="text-sm text-slate-600">
                        Sayfa başı:
                    </label>
                    <select
                        id="items-per-page"
                        value={itemsPerPage}
                        onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
                        className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                    </select>
                </div>
            </div>

            {/* Page navigation */}
            <div className="flex items-center gap-2">
                {/* Previous button */}
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Önceki sayfa"
                >
                    <ChevronLeft size={20} className="text-slate-600" />
                </button>

                {/* Page numbers */}
                {pageRange.map((page, index) => {
                    if (page === -1) {
                        return (
                            <span key={`ellipsis-${index}`} className="px-3 py-2 text-slate-400">
                                ...
                            </span>
                        );
                    }

                    return (
                        <button
                            key={page}
                            onClick={() => onPageChange(page)}
                            className={`px-4 py-2 rounded-lg transition-colors ${page === currentPage
                                    ? 'bg-indigo-600 text-white font-medium'
                                    : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                                }`}
                            aria-label={`Sayfa ${page}`}
                            aria-current={page === currentPage ? 'page' : undefined}
                        >
                            {page}
                        </button>
                    );
                })}

                {/* Next button */}
                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Sonraki sayfa"
                >
                    <ChevronRight size={20} className="text-slate-600" />
                </button>
            </div>
        </div>
    );
});

Pagination.displayName = 'Pagination';

export default Pagination;
