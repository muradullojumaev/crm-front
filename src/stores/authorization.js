import {defineStore} from "pinia";
import {ref} from "vue";
import axios from "axios";

export const useAuthorization                           =defineStore(
    'authorization', ()=> {
        const foo    =ref(0)

        function userAuth(data) {
            return new Promise((resolve, reject)  => {
                axios.post('http://localhost:8505/api/users/auth', data)
                    .then((res)  => {
                        console.log('token olindi')
                        localStorage.setItem('token', res.data.token)
                        resolve();
                    })
                    .catch((error)   => {
                        console.log('token olishda xatolik',)
                        reject(error);
                    })
            })

        }
        return {userAuth}
    })
