<script setup>
import { ref, onMounted } from 'vue';
import { useClientStore } from '@/stores/client/clientStore.js';
import { useCompanyStore } from '@/stores/company/companyStore.js';

const clientStore = useClientStore();
const companyStore = useCompanyStore();

const search = ref('');
const editingId = ref(null);
const showModal = ref(false);

const form = ref({
    fullName: '',
    phone: '',
    email: '',
    companyId: ''
});

onMounted(() => {
    clientStore.fetchClients();
    companyStore.fetchCompanies();
});

function handleSearch() {
    clientStore.fetchClients(search.value);
}

function openCreateModal() {
    resetForm();
    showModal.value = true;
}

function saveClient() {
    if (!form.value.fullName) return alert('Mijoz ismini kiriting!');
    if (!form.value.companyId) return alert('Kompaniyani tanlang!');

    if (editingId.value) {
        clientStore.updateClient(editingId.value, form.value).then(() => {
            closeModal();
            clientStore.fetchClients(search.value);
        });
    } else {
        clientStore.createClient(form.value).then(() => {
            closeModal();
            clientStore.fetchClients(search.value);
        });
    }
}

function startEdit(item) {
    editingId.value = item.id;
    const comp = item.Company ?? item.company;
    let extractedId = '';
    if (typeof comp === 'string') {
        extractedId = Number(comp.split('/').pop());
    } else if (comp && comp.id) {
        extractedId = comp.id;
    }

    form.value = {
        fullName: item.fullname ?? item.fullName ?? '',
        phone: item.phone ?? '',
        email: item.email ?? '',
        companyId: extractedId
    };
    showModal.value = true;
}

function getCompanyName(item) {
    const comp = item.Company ?? item.company;
    if (!comp) return '-';
    if (typeof comp === 'object') {
        return comp.Name ?? comp.name ?? '-';
    }
    if (typeof comp === 'string') {
        const id = Number(comp.split('/').pop());
        const found = companyStore.companies.find(c => c.id === id);
        return found ? (found.Name ?? found.name) : comp;
    }
    return '-';
}

function removeClient(id) {
    if (confirm("Rostdan ham o'chirmoqchimisiz?")) {
        clientStore.deleteClient(id).then(() => {
            clientStore.fetchClients(search.value);
        });
    }
}

function resetForm() {
    editingId.value = null;
    form.value = { fullName: '', phone: '', email: '', companyId: '' };
}

function closeModal() {
    showModal.value = false;
    resetForm();
}
</script>

<template>
    <div class="container mt-4">
        <!-- Sarlavha va Qo'shish tugmasi -->
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h3 class="mb-0">Mijozlar</h3>
            <button @click="openCreateModal" class="btn btn-primary">
                + Mijoz qo'shish
            </button>
        </div>

        <!-- Qidiruv -->
        <div class="mb-3">
            <input v-model="search" @input="handleSearch" type="text" class="form-control" placeholder="Mijoz ismi bo'yicha qidirish...">
        </div>

        <!-- Jadval -->
        <table class="table table-bordered table-striped">
            <thead>
            <tr>
                <th>ID</th>
                <th>F.I.Sh</th>
                <th>Telefon</th>
                <th>Email</th>
                <th>Kompaniya</th>
                <th>Amallar</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="item in clientStore.clients" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.fullname ?? item.fullName }}</td>
                <td>{{ item.phone }}</td>
                <td>{{ item.email }}</td>
                <td>
                    <span class="badge bg-info text-dark">{{ getCompanyName(item) }}</span>
                </td>
                <td>
                    <button @click="startEdit(item)" class="btn btn-sm btn-warning me-2">Tahrirlash</button>
                    <button @click="removeClient(item.id)" class="btn btn-sm btn-danger">O'chirish</button>
                </td>
            </tr>
            </tbody>
        </table>

        <!-- Figma'dagidek Modal oyna -->
        <div v-if="showModal" class="modal d-block" style="background: rgba(0,0,0,0.5);">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            {{ editingId ? "Mijozni o'zgartirish" : "Mijoz qo'shish" }}
                        </h5>
                        <button type="button" class="btn-close" @click="closeModal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">F.I.Sh *</label>
                            <input v-model="form.fullName" type="text" class="form-control" placeholder="Mijoz ismini kiriting">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Telefon</label>
                            <input v-model="form.phone" type="text" class="form-control" placeholder="+998901234567">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Email</label>
                            <input v-model="form.email" type="email" class="form-control" placeholder="email@example.com">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Kompaniya *</label>
                            <select v-model="form.companyId" class="form-select">
                                <option value="">Kompaniya tanlang</option>
                                <option v-for="comp in companyStore.companies" :key="comp.id" :value="comp.id">
                                    {{ comp.Name ?? comp.name }}
                                </option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button @click="closeModal" class="btn btn-secondary">Bekor qilish</button>
                        <button @click="saveClient" class="btn btn-primary">Saqlash</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>