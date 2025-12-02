import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8001/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    // Check for both leading slash and no leading slash
    const url = config.url || '';

    // Define endpoints that should NOT have Authorization header (Public endpoints)
    const isPublicAuthEndpoint = url.includes('/token/') || (url.includes('/users/') && config.method === 'post');

    // Authorization Header
    // Skip for public auth endpoints (login/register) to prevent 401 if old token is invalid
    const token = localStorage.getItem('token');
    if (token && !isPublicAuthEndpoint) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    // Context-Aware Tenant Header
    // We generally want this on all requests EXCEPT public auth ones where it might cause CORS issues
    const selectedTenantId = localStorage.getItem('selectedTenantId');

    if (selectedTenantId && !isPublicAuthEndpoint) {
        config.headers['X-Tenant-ID'] = selectedTenantId;
        // console.log(`🌐 Injecting Context Header: X-Tenant-ID = ${selectedTenantId} for ${url}`);
    } else if (isPublicAuthEndpoint) {
        // console.log(`🛡️ Skipping Headers for Public Auth Request: ${url}`);
    }

    return config;
});

export default api;
