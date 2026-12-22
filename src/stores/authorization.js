import { defineStore } from 'pinia';
import axios from 'axios';

export const useAuthorization = defineStore('authorization', () => {
    function userAuth(data) {
        return new Promise((resolve, reject) => {
            axios.post('http://localhost:8000/api/users/auth', data, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': ''
                }
            })
                .then((res) => {
                    console.log('token olindi');
                    localStorage.setItem('token', res.data.token);
                    resolve();
                })
                .catch((error) => {
                    console.log('token olishda xatolik');
                    reject(error);
                });
        });
    }

    return { userAuth };
});