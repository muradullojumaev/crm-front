import { defineStore } from "pinia";
import { client } from "@/plugins/axios.js";
import { ref } from "vue";

export const useClientStore = defineStore('clientStore', () => {
    const clients = ref([]);

    // 1. Barcha mijozlarni olish (va qidirish)
    function fetchClients(search = '') {
        let url = 'clients';
        if (search.trim()) {
            url += '?fullName=' + encodeURIComponent(search.trim());
        }
        return client.get(url).then((res) => {
            clients.value = res.data.member ? res.data.member : (res.data['hydra:member'] ? res.data['hydra:member'] : []);
        });
    }

    // 2. Yangi mijoz qo'shish
    function createClient(data) {
        const clientName = data.fullName ? data.fullName : (data.fullname ? data.fullname : data.name);
        const companyIri = data.companyId ? '/api/companies/' + data.companyId : null;
        const payload = {
            fullname: clientName,
            phone: data.phone,
            email: data.email,
            Company: companyIri
        };
        return client.post('clients', payload);
    }

    // 3. Mijozni tahrirlash
    function updateClient(id, data) {
        const clientName = data.fullName ? data.fullName : (data.fullname ? data.fullname : data.name);
        const companyIri = data.companyId ? '/api/companies/' + data.companyId : null;
        const payload = {
            fullName: clientName,
            phone: data.phone,
            email: data.email,
            Company: companyIri
        };
        return client.patch('clients/' + id, payload);
    }
    // 4. Mijozni o'chirish
    function deleteClient(id) {
        return client.delete('clients/' + id);
    }

    return { clients, fetchClients, createClient, updateClient, deleteClient };
});