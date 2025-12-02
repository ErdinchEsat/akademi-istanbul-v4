import React from 'react';
import { Building2, ArrowRight, Sparkles } from 'lucide-react';

interface MainOrganizationCardProps {
    onClick: () => void;
}

export const MainOrganizationCard: React.FC<MainOrganizationCardProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="group relative w-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl hover:shadow-indigo-500/50 transition-all duration-500 hover:scale-[1.02] overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:bg-white/10 transition-colors" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl" />

            {/* Content */}
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    {/* Logo */}
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-inner group-hover:scale-110 transition-transform duration-500">
                        <Building2 className="w-10 h-10 md:w-12 md:h-12 text-white" />
                    </div>

                    {/* Text */}
                    <div className="text-left">
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
                            <span className="text-sm md:text-base font-semibold text-white/90 uppercase tracking-wider">
                                Ana Organizasyon
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/80">
                            Akademi İstanbul
                        </h2>
                        <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-2xl">
                            Belediye akademilerinin merkezi platformu. Tüm ilçe akademilerimize buradan ulaşabilirsiniz.
                        </p>
                    </div>
                </div>

                {/* CTA Button */}
                <div className="flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 group-hover:bg-white/20 group-hover:translate-x-2 transition-all">
                    <span className="font-bold text-lg">Ana Sayfaya Git</span>
                    <ArrowRight className="w-6 h-6" />
                </div>
            </div>

            {/* Animated border */}
            <div className="absolute inset-0 rounded-3xl border-2 border-white/20 group-hover:border-white/40 transition-colors" />
        </button>
    );
};
