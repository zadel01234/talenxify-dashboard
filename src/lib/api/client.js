// src/lib/api/client.js
// Main API client for all HTTP requests

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// class ApiClient {
//     constructor(baseURL) {
//         this.baseURL = baseURL;
//     }

//     async request(endpoint, options = {}) {
//         const url = `${this.baseURL}${endpoint}`;

//         const config = {
//             ...options,
//             headers: {
//                 'Content-Type': 'application/json',
//                 ...options.headers,
//             },
//         };

//         try {
//             const response = await fetch(url, config);

//             if (!response.ok) {
//                 throw new Error(`API Error: ${response.status} ${response.statusText}`);
//             }

//             return await response.json();
//         } catch (error) {
//             console.error('API Request failed:', error);
//             throw error;
//         }
//     }

//     async get(endpoint) {
//         return this.request(endpoint, { method: 'GET' });
//     }

//     async post(endpoint, data) {
//         return this.request(endpoint, {
//             method: 'POST',
//             body: JSON.stringify(data),
//         });
//     }

//     async put(endpoint, data) {
//         return this.request(endpoint, {
//             method: 'PUT',
//             body: JSON.stringify(data),
//         });
//     }

//     async patch(endpoint, data) {
//         return this.request(endpoint, {
//             method: 'PATCH',
//             body: JSON.stringify(data),
//         });
//     }

//     async delete(endpoint) {
//         return this.request(endpoint, { method: 'DELETE' });
//     }
// }

// export const apiClient = new ApiClient(API_BASE_URL);




// lib/api/client.js
// API client with authentication support

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// class ApiClient {
//     constructor(baseURL) {
//         this.baseURL = baseURL;
//     }

//     // Get auth token from localStorage or your auth solution
//     getAuthToken() {
//         if (typeof window !== 'undefined') {
//             // Option 1: From localStorage
//             return localStorage.getItem('authToken') || localStorage.getItem('access');

//             // Option 2: From sessionStorage
//             // return sessionStorage.getItem('authToken');

//             // Option 3: From cookies (if using next-auth)
//             // import { getSession } from 'next-auth/react';
//             // const session = await getSession();
//             // return session?.accessToken;
//         }
//         return null;
//     }

//     async request(endpoint, options = {}) {
//         const url = `${this.baseURL}${endpoint}`;

//         // Get auth token
//         const token = this.getAuthToken();

//         const config = {
//             ...options,
//             headers: {
//                 'Content-Type': 'application/json',
//                 // Add Authorization header if token exists
//                 // Try both Bearer and Token formats (your backend might use either)
//                 ...(token && {
//                     'Authorization': `Bearer ${token}`,
//                     // If your backend uses 'Token' instead of 'Bearer', uncomment this:
//                     // 'Authorization': `Token ${token}`,
//                 }),
//                 ...options.headers,
//             },
//         };

//         try {
//             const response = await fetch(url, config);

//             // Handle 401 Unauthorized
//             if (response.status === 401) {
//                 console.error('Unauthorized: Please login');
//                 // Clear invalid token
//                 if (typeof window !== 'undefined') {
//                     localStorage.removeItem('authToken');
//                     localStorage.removeItem('access_token');
//                 }

//                 // Optional: Redirect to login page
//                 // if (typeof window !== 'undefined') {
//                 //   window.location.href = '/login';
//                 // }

//                 throw new Error('Unauthorized - Please login again');
//             }

//             // Handle 404 Not Found
//             if (response.status === 404) {
//                 throw new Error(`Endpoint not found: ${endpoint}`);
//             }

//             if (!response.ok) {
//                 // Try to get error message from response
//                 const errorData = await response.json().catch(() => ({}));
//                 const errorMessage = errorData.message || errorData.detail || errorData.error;
//                 throw new Error(
//                     errorMessage || `API Error: ${response.status} ${response.statusText}`
//                 );
//             }

//             // Handle 204 No Content
//             if (response.status === 204) {
//                 return null;
//             }

//             return await response.json();
//         } catch (error) {
//             console.error('API Request failed:', error);
//             throw error;
//         }
//     }

//     async get(endpoint) {
//         return this.request(endpoint, { method: 'GET' });
//     }

//     async post(endpoint, data) {
//         return this.request(endpoint, {
//             method: 'POST',
//             body: JSON.stringify(data),
//         });
//     }

//     async put(endpoint, data) {
//         return this.request(endpoint, {
//             method: 'PUT',
//             body: JSON.stringify(data),
//         });
//     }

//     async patch(endpoint, data) {
//         return this.request(endpoint, {
//             method: 'PATCH',
//             body: JSON.stringify(data),
//         });
//     }

//     async delete(endpoint) {
//         return this.request(endpoint, { method: 'DELETE' });
//     }

//     // Helper: Set auth token (call this after login)
//     setAuthToken(token) {
//         if (typeof window !== 'undefined') {
//             localStorage.setItem('authToken', token);
//         }
//     }

//     // Helper: Clear auth token (call this on logout)
//     clearAuthToken() {
//         if (typeof window !== 'undefined') {
//             localStorage.removeItem('authToken');
//             localStorage.removeItem('access_token');
//         }
//     }
// }

// export const apiClient = new ApiClient(API_BASE_URL);

// // Usage after login:
// // apiClient.setAuthToken(yourTokenFromLoginResponse);



// lib/api/client.js
// API client with authentication support

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

class ApiClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    // Get auth token from localStorage or your auth solution
    getAuthToken() {
        // For development: Use token from environment variable
        if (process.env.NEXT_PUBLIC_AUTH_TOKEN) {
            return process.env.NEXT_PUBLIC_AUTH_TOKEN;
        }

        if (typeof window !== 'undefined') {
            // Option 1: From localStorage
            return localStorage.getItem('authToken') || localStorage.getItem('access_token');

            // Option 2: From sessionStorage
            // return sessionStorage.getItem('authToken');

            // Option 3: From cookies (if using next-auth)
            // import { getSession } from 'next-auth/react';
            // const session = await getSession();
            // return session?.accessToken;
        }
        return null;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;

        // Get auth token
        const token = this.getAuthToken();

        const config = {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                // Add Authorization header if token exists
                // Try both Bearer and Token formats (your backend might use either)
                ...(token && {
                    'Authorization': `Bearer ${token}`,
                    // If your backend uses 'Token' instead of 'Bearer', uncomment this:
                    // 'Authorization': `Token ${token}`,
                }),
                ...options.headers,
            },
        };

        try {
            const response = await fetch(url, config);

            // Handle 401 Unauthorized
            if (response.status === 401) {
                console.error('Unauthorized: Please login');
                // Clear invalid token
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('authToken');
                    localStorage.removeItem('access_token');
                }

                // Optional: Redirect to login page
                // if (typeof window !== 'undefined') {
                //   window.location.href = '/login';
                // }

                throw new Error('Unauthorized - Please login again');
            }

            // Handle 404 Not Found
            if (response.status === 404) {
                throw new Error(`Endpoint not found: ${endpoint}`);
            }

            if (!response.ok) {
                // Try to get error message from response
                const errorData = await response.json().catch(() => ({}));
                const errorMessage = errorData.message || errorData.detail || errorData.error;
                throw new Error(
                    errorMessage || `API Error: ${response.status} ${response.statusText}`
                );
            }

            // Handle 204 No Content
            if (response.status === 204) {
                return null;
            }

            return await response.json();
        } catch (error) {
            console.error('API Request failed:', error);
            throw error;
        }
    }

    async get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async patch(endpoint, data) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data),
        });
    }

    async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }

    // Helper: Set auth token (call this after login)
    setAuthToken(token) {
        if (typeof window !== 'undefined') {
            localStorage.setItem('authToken', token);
        }
    }

    // Helper: Clear auth token (call this on logout)
    clearAuthToken() {
        if (typeof window !== 'undefined') {
            localStorage.removeItem('authToken');
            localStorage.removeItem('access_token');
        }
    }
}

export const apiClient = new ApiClient(API_BASE_URL);

// Usage after login:
// apiClient.setAuthToken(yourTokenFromLoginResponse);