import { defineStore } from "pinia";
import { ref } from "vue";
import { client } from "@/plugins/axios.js";

export const useFetchCategories = defineStore('fetchCategories', () => {
    const categories = ref([]);
    const count = ref(0);

    function categoriesGet() {
        return new Promise((resolve, reject) => {
            client.get('category1s')
                .then((res) => {
                    console.log('Kategoriyalar olindi', res.data);
                    categories.value = res.data.member;
                    count.value = res.data.totalItems;
                    resolve();
                })
                .catch((err) => {
                    console.log('Kategoriyalar olishda xatolik', err);
                    reject(err);
                });
        });
    }

    return { categoriesGet, categories, count };
});