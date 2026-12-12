import axios from "axios";

axios.interceptors.request.use( (config) => {
    config.headers.Authorization =  'Bearer'  + localStorage.getItem('token');
    config.headers['Content-Type'] = "application/ld+json";

   if (config.method.toLowerCase()  === 'patch') {
       config.headers['Content-Type'] = 'application/merge-patch+json';
   }

    config.baseURL = 'http://localhost:8505/api';

    return config;
});

export {axios  as client};