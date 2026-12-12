import {defineStore} from "pinia";
import {client} from "@/plugins/axios.js";


export const useDeleteCategory     = defineStore(
    'deleteCategory',  ()  => {
        function categoryDelete(id)   {
            return new Promise((resolve, reject)  => {
                client.delete('categories/' + id)
                    .then((res)  => {
                        console.log('kategoriya o\'chirildi')
                        resolve();
                    })
                    .catch(()  => {
                            console.log('kategoriyani o\'chirishda xatolik')
                            reject();
                    })
                })
        }
          return{categoryDelete}
})

