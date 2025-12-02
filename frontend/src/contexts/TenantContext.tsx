import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Tenant } from '@/types';

interface TenantContextType {
    currentTenant: Tenant | null;
    setTenant: (tenant: Tenant | null) => void;
}

const TenantContext = createContext<TenantContextType | undefined>(undefined);

export const TenantProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentTenant, setCurrentTenant] = useState<Tenant | null>(null);

    // Restore tenant from localStorage on mount
    React.useEffect(() => {
        const storedTenantId = localStorage.getItem('selectedTenantId');
        if (storedTenantId) {
            // We only have the ID, so we set a minimal tenant object
            // Ideally we should fetch the full tenant details, but for now this suffices for context
            setCurrentTenant({ id: parseInt(storedTenantId), name: 'Loading...', domain: '', schema_name: '' } as Tenant);
        }
    }, []);

    const setTenant = (tenant: Tenant | null) => {
        setCurrentTenant(tenant);
        if (tenant) {
            localStorage.setItem('selectedTenantId', tenant.id.toString());
        } else {
            localStorage.removeItem('selectedTenantId');
        }
    };

    return (
        <TenantContext.Provider value={{ currentTenant, setTenant }}>
            {children}
        </TenantContext.Provider>
    );
};

export const useTenant = () => {
    const context = useContext(TenantContext);
    if (context === undefined) {
        throw new Error('useTenant must be used within a TenantProvider');
    }
    return context;
};
