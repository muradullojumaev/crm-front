import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";



export const useCreateBook    = defineStore(
    'createBook',  ()        =>  {
        function createBook(data)  {
            return new Promise(  (resolve, reject)   =>  {
                client.post('books', data)
                    .then((res)   => {
                        console.log('kitob yaratish')
                        resolve();
                       })
                    .catch(()  =>  {
                        console.log('kitob yaratishda xatolik')
                        reject();
                    })
                })
        }
        return{createBook}
    })
