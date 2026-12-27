import axios from "axios";

axios.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token && !config.url.includes('users/auth')) {
        config.headers.Authorization = 'Bearer ' + token;
    }

    config.baseURL = import.meta.env.VITE_API_DOMEN + '/api/';

    if (config.data instanceof FormData) {
        delete config.headers["Content-Type"];
    } else if (config.method.toLowerCase() === "patch") {
        config.headers["Content-Type"] = "application/merge-patch+json";
    } else {
        config.headers["Content-Type"] = "application/ld+json";
    }

    return config;
});

export { axios as client };