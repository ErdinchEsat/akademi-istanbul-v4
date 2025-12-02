import React, { useState } from 'react';
import { X, Building2, Globe, User, Mail, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { createAcademy, CreateAcademyData } from '../services/adminService';

interface AcademyCreationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export const AcademyCreationModal: React.FC<AcademyCreationModalProps> = ({
    isOpen,
    onClose,
    onSuccess,
}) => {
    const [formData, setFormData] = useState<CreateAcademyData>({
        name: '',
        schema_name: '',
        domain: '',
        admin_email: '',
        admin_username: '',
        admin_password: '',
        admin_first_name: '',
        admin_last_name: '',
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const [createdUsername, setCreatedUsername] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Auto-generate schema_name and domain from name
        if (name === 'name') {
            const schemaName = value.toLowerCase()
                .replace(/ı/g, 'i')
                .replace(/ğ/g, 'g')
                .replace(/ü/g, 'u')
                .replace(/ş/g, 's')
                .replace(/ö/g, 'o')
                .replace(/ç/g, 'c')
                .replace(/[^a-z0-9]/g, '_')
                .replace(/_+/g, '_')
                .replace(/^_|_$/g, '');

            setFormData(prev => ({
                ...prev,
                schema_name: schemaName,
                domain: `${schemaName}.localhost`,
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await createAcademy(formData);
            setSuccess(true);
            setCreatedUsername(response.admin_username);

            // Wait 2 seconds then close and refresh
            setTimeout(() => {
                onSuccess();
                onClose();
                resetForm();
            }, 2000);
        } catch (err: any) {
            setError(err.response?.data?.error || 'Akademi oluşturulamadı');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            schema_name: '',
            domain: '',
            admin_email: '',
            admin_username: '',
            admin_password: '',
            admin_first_name: '',
            admin_last_name: '',
        });
        setSuccess(false);
        setError(null);
        setCreatedUsername('');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900">Yeni Akademi Oluştur</h2>
                            <p className="text-sm text-gray-500">Boş akademi yapısı oluşturulacak</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600"
                        disabled={loading}
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Success Message */}
                    {success && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-medium text-green-900">Akademi başarıyla oluşturuldu!</h3>
                                <p className="text-sm text-green-700 mt-1">
                                    Admin kullanıcı adı: <span className="font-mono font-semibold">{createdUsername}</span>
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-medium text-red-900">Hata</h3>
                                <p className="text-sm text-red-700 mt-1">{error}</p>
                            </div>
                        </div>
                    )}

                    {/* Academy Info */}
                    <div className="space-y-4">
                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                            <Building2 className="w-4 h-4" />
                            Akademi Bilgileri
                        </h3>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Akademi Adı *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Örn: Kadıköy Akademi"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Schema Adı *
                                </label>
                                <input
                                    type="text"
                                    name="schema_name"
                                    value={formData.schema_name}
                                    onChange={handleChange}
                                    required
                                    placeholder="kadikoy"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                                <p className="text-xs text-gray-500 mt-1">Küçük harf, rakam, alt çizgi</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                                    <Globe className="w-3 h-3" />
                                    Domain *
                                </label>
                                <input
                                    type="text"
                                    name="domain"
                                    value={formData.domain}
                                    onChange={handleChange}
                                    required
                                    placeholder="kadikoy.localhost"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Admin User Info */}
                    <div className="space-y-4">
                        <h3 className="font-medium text-gray-900 flex items-center gap-2">
                            <User className="w-4 h-4" />
                            Yönetici Bilgileri
                        </h3>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Ad
                                </label>
                                <input
                                    type="text"
                                    name="admin_first_name"
                                    value={formData.admin_first_name}
                                    onChange={handleChange}
                                    placeholder="Admin"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Soyad
                                </label>
                                <input
                                    type="text"
                                    name="admin_last_name"
                                    value={formData.admin_last_name}
                                    onChange={handleChange}
                                    placeholder="Kullanıcı"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                                <Mail className="w-3 h-3" />
                                E-posta *
                            </label>
                            <input
                                type="email"
                                name="admin_email"
                                value={formData.admin_email}
                                onChange={handleChange}
                                required
                                placeholder="admin@kadikoy.com"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Kullanıcı Adı *
                                </label>
                                <input
                                    type="text"
                                    name="admin_username"
                                    value={formData.admin_username}
                                    onChange={handleChange}
                                    required
                                    placeholder="kadikoy_admin"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                                    <Lock className="w-3 h-3" />
                                    Şifre *
                                </label>
                                <input
                                    type="password"
                                    name="admin_password"
                                    value={formData.admin_password}
                                    onChange={handleChange}
                                    required
                                    placeholder="••••••••"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-3 pt-4 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={loading}
                            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50"
                        >
                            İptal
                        </button>
                        <button
                            type="submit"
                            disabled={loading || success}
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    Oluşturuluyor...
                                </>
                            ) : success ? (
                                <>
                                    <CheckCircle className="w-4 h-4" />
                                    Başarılı
                                </>
                            ) : (
                                <>
                                    <Building2 className="w-4 h-4" />
                                    Akademi Oluştur
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
