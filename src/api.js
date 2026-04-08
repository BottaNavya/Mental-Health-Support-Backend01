// Central API Configuration
// Change this URL when deploying to production (e.g. "https://your-backend.onrender.com/api")
export const API = "http://localhost:8080/api";

const getAuthHeaders = () => {
    const token = localStorage.getItem('healthsupport_token');
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
};

export const apiGet = async (endpoint) => {
    try {
        const response = await fetch(`${API}${endpoint}`, {
            method: 'GET',
            headers: getAuthHeaders(),
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.message || `API Error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("apiGet Error", error);
        throw error;
    }
};

export const apiPost = async (endpoint, data) => {
    try {
        const response = await fetch(`${API}${endpoint}`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.message || `API Error: ${response.status}`);
        }
        
        // Some responses might not have JSON bodies (like plain text or empty)
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
            return await response.json();
        } else {
            return await response.text();
        }
    } catch (error) {
        console.error("apiPost Error", error);
        throw error;
    }
};

export const apiPut = async (endpoint, data) => {
    try {
        const response = await fetch(`${API}${endpoint}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.message || `API Error: ${response.status}`);
        }
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
            return await response.json();
        } else {
            return await response.text();
        }
    } catch (error) {
        console.error("apiPut Error", error);
        throw error;
    }
};

export const apiDelete = async (endpoint) => {
    try {
        const response = await fetch(`${API}${endpoint}`, {
            method: 'DELETE',
            headers: getAuthHeaders(),
        });
        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.message || `API Error: ${response.status}`);
        }
        return true;
    } catch (error) {
        console.error("apiDelete Error", error);
        throw error;
    }
};
