import { defineStore } from 'pinia';
import { client } from '@/plugins/axios.js';

export const useAddFile = defineStore('add-file', () => {
    function addFile(data) {
        let formData = new FormData();
        formData.append('file', data);

        return new Promise((resolve, reject) => {
            client.post('/media_objects', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
                .then((res) => {
                    console.log('Fayl yuklandi', res.data);
                    resolve(res);
                })
                .catch((err) => {
                    console.log('Fayl yuklashda xatolik', err);
                    reject(err);
                });
        });
    }

    return { addFile };
});