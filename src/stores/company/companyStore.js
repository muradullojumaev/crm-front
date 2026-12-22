import { defineStore } from "pinia";
import { client } from "@/plugins/axios.js";
import { ref } from "vue";

export const useCompanyStore = defineStore('companyStore', () => {
    const companies = ref([]);

    // 1. Barcha kompaniyalarni olish (va qidirish)
    function fetchCompanies(search = '') {
        let url = 'companies';
        if (search.trim()) {
            url += '?Name=' + encodeURIComponent(search.trim());
        }
        return client.get(url).then((res) => {
            companies.value = res.data.member ?? res.data['hydra:member'] ?? [];
        });
    }

    // 2. Yangi kompaniya qo'shish
    function createCompany(data) {
        const companyName = data.Name ? data.Name : data.name;
        const companyPhone = data.Phone ? data.Phone : (data.phone ? data.phone : '');
        const companyAdress = data.Adress ? data.Adress : (data.adress ? data.adress : '');

        const payload = {
            Name: companyName,
            Phone: companyPhone,
            Adress: companyAdress
        };
        return client.post('companies', payload);
    }
    // 3. Kompaniyani tahrirlash
    function updateCompany(id, data) {
        const companyName = data.Name ? data.Name : data.name;
        const companyPhone = data.Phone ? data.Phone : (data.phone ? data.phone : '');
        const companyAdress = data.Adress ? data.Adress : (data.adress ? data.adress : '');

        const payload = {
            Name: companyName,
            Phone: companyPhone,
            Adress: companyAdress
        };
        return client.patch('companies/' + id, payload);
    }
    // 4. Kompaniyani o'chirish
    function deleteCompany(id) {
        return client.delete('companies/' + id);
    }

    return { companies, fetchCompanies, createCompany, updateCompany, deleteCompany };
});