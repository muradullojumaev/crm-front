import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";

export const useChangeCategory                               = defineStore(
    'changeCategory', ()     => {
        function categoryChange(id, data)  {
            return new Promise((resolve, reject)  =>  {
                client.patch('categories/' + id, data)
                    .then((res)  => {
                        console.log('kategoriya o\'zgartirildi')
                        resolve();
                    })
                    .catch(()  =>  {
                        console.log('kategoriyani o\'zgartirishda xatolik')
                        reject();
                    })
            })
        }
        return{categoryChange}
    })
