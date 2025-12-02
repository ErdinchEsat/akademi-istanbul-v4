import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Briefcase, ArrowRight, GraduationCap, Globe, Search, Ticket, Loader2, AlertCircle } from 'lucide-react';
import { User } from '@/types';
import clsx from 'clsx';
import { MainOrganizationCard } from '../components/MainOrganizationCard';
import { useAcademies } from '@/hooks/useAcademies';

interface AcademySelectionProps {
  user: User;
  onSelectTenant: (tenant: any) => void;
  onSelectCareerCenter: () => void;
}

const AcademySelection: React.FC<AcademySelectionProps> = ({ user, onSelectTenant, onSelectCareerCenter }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activationCode, setActivationCode] = useState('');

  // Fetch academies from API (Akademi Kuralları: Service Layer)
  const { academies, loading, error } = useAcademies();

  // Filter academies based on search
  const filteredAcademies = academies.filter(academy =>
    academy.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleActivate = async () => {
    if (!activationCode.trim()) {
      alert('Lütfen aktivasyon kodunu girin.');
      return;
    }

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      if (activationCode === 'VALIDCODE') {
        alert('Aktivasyon başarılı!');
      } else {
        throw new Error('Invalid code');
      }
    } catch (error) {
      alert('Aktivasyon kodu geçersiz!');
    }
  };

  const handleMainOrgClick = () => {
    console.log('🖱️ Main Organization Clicked! Selecting Tenant 1 (Akademi İstanbul)');

    // FORCE UPDATE LocalStorage immediately
    localStorage.setItem('selectedTenantId', '1');

    // Explicitly set tenant to 1 (Akademi İstanbul / Public Tenant)
    onSelectTenant({ id: 1, name: 'Akademi İstanbul', color: 'indigo', logo: '/logo.png', type: 'main' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* Header */}
        <div className="text-center space-y-4 animate-in slide-in-from-top-10 duration-500">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-2xl mb-4">
            <GraduationCap className="w-10 h-10 text-indigo-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Hoş Geldiniz, {user.name.split(' ')[0]}!
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Akademi İstanbul platformuna erişin veya ilçe akademinizi seçin
          </p>
        </div>

        {/* Main Organization Section */}
        <div className="mb-10">
          <MainOrganizationCard onClick={handleMainOrgClick} />
        </div>

        {/* Activation Code Section */}
        <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-6 rounded-2xl shadow-xl text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <Ticket className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Aktivasyon Kodu</h3>
                <p className="text-indigo-100 text-sm">Belediyenizden aldığınız kodu girerek eğitimlere erişin.</p>
              </div>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="text"
                placeholder="Kodu giriniz..."
                className="bg-white/10 border border-white/20 placeholder-white/40 text-white text-sm rounded-xl px-4 py-3 focus:bg-white/20 focus:ring-2 focus:ring-white/50 focus:border-white/50 w-full md:w-64 transition-all backdrop-blur-sm"
                value={activationCode}
                onChange={(e) => setActivationCode(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleActivate()}
              />
              <button
                onClick={handleActivate}
                disabled={!activationCode.trim()}
                className="bg-white text-indigo-600 text-sm font-bold px-6 py-3 rounded-xl hover:bg-indigo-50 hover:scale-105 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                Etkinleştir
              </button>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Academies Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-slate-400 uppercase tracking-wider text-sm font-bold">
              <Building2 className="w-4 h-4" /> Akademilerim
            </div>

            {/* Search */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="İlçe akademisi ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid gap-4">
              {/* Loading State */}
              {loading && (
                <div className="flex flex-col items-center justify-center py-12 bg-white rounded-2xl">
                  <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
                  <p className="text-slate-600 font-medium">Akademiler yükleniyor...</p>
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="flex flex-col items-center justify-center py-12 bg-red-50 rounded-2xl border border-red-200">
                  <AlertCircle className="w-12 h-12 text-red-600 mb-4" />
                  <p className="text-red-800 font-medium mb-2">Akademiler yüklenemedi</p>
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              {/* Academy List */}
              {!loading && !error && filteredAcademies.length > 0 && (
                filteredAcademies.map((academy) => (
                  <button
                    key={academy.id}
                    onClick={() => onSelectTenant({ id: academy.id.toString(), name: academy.name })}
                    className="group relative bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all text-left overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 transition-all"></div>
                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center shadow-sm border border-indigo-200 group-hover:scale-105 transition-transform">
                          <Building2 className="w-8 h-8 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-700 transition-colors">{academy.name}</h3>
                          <p className="text-sm text-slate-500">İlçe Akademisi</p>
                          {academy.studentCount !== undefined && (
                            <p className="text-xs text-slate-400 mt-1">
                              {academy.studentCount} öğrenci · {academy.teacherCount || 0} eğitmen
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-indigo-500 opacity-10 transition-transform group-hover:scale-150"></div>
                  </button>
                ))
              )}

              {/* Empty State */}
              {!loading && !error && filteredAcademies.length === 0 && (
                <div className="text-center py-8 text-slate-500 bg-white rounded-2xl border border-dashed border-slate-300">
                  <p>Aradığınız kriterlere uygun akademi bulunamadı.</p>
                  <button onClick={() => setSearchQuery('')} className="text-indigo-600 font-bold mt-2 hover:underline">Aramayı Temizle</button>
                  {/* Add New Academy Card */}
                  <button
                    onClick={() => navigate('/admin/academies')}
                    className="group border-2 border-dashed border-gray-300 p-6 rounded-2xl text-center hover:border-indigo-400 hover:bg-indigo-50 transition-all flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-indigo-600"
                  >
                    <Globe className="w-6 h-6" />
                    <span className="font-medium">Yeni Akademi Ekle</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Career Center Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-slate-400 uppercase tracking-wider text-sm font-bold">
              <Briefcase className="w-4 h-4" /> Kariyer & Fırsatlar
            </div>

            <button
              onClick={onSelectCareerCenter}
              className="w-full h-full min-h-[300px] bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group text-left flex flex-col justify-between"
            >
              {/* Decor */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl group-hover:bg-white/10 transition-colors"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/20 rounded-full translate-y-1/3 -translate-x-1/3 blur-3xl"></div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500">
                  <Briefcase className="w-8 h-8 text-indigo-300" />
                </div>
                <h2 className="text-3xl font-extrabold mb-3">Kariyer Merkezi</h2>
                <p className="text-slate-300 leading-relaxed text-lg">
                  Sertifikalarınızla eşleşen iş ilanları, staj fırsatları ve yapay zeka destekli kariyer danışmanlığı.
                </p>
              </div>

              <div className="relative z-10 mt-8 flex items-center gap-2 text-indigo-300 font-bold group-hover:translate-x-2 transition-transform">
                Fırsatları İncele <ArrowRight className="w-5 h-5" />
              </div>
            </button>
          </div>

        </div>

        {/* Footer Info */}
        <div className="pt-12 border-t border-gray-200 text-center text-slate-400 text-sm">
          <p>© 2024 Akademi İstanbul Platformu. Tüm hakları saklıdır.</p>
          <div className="flex justify-center gap-4 mt-2">
            <span>Kullanım Şartları</span>
            <span>Gizlilik Politikası</span>
            <span>Yardım</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AcademySelection;
