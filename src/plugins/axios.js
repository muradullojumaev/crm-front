import axios from "axios";

const client = axios.create({
    baseURL: 'http://localhost:8505/api/',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/ld+json'
    }
});

client.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = 'Bearer ' + token;
    }
    return config;
});

export { client };