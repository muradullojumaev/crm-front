<script setup>
import { ref, onMounted } from 'vue';
import { useCompanyStore } from '@/stores/company/companyStore.js';

const companyStore = useCompanyStore();
const search = ref('');
const editingId = ref(null);
const showModal = ref(false);

const form = ref({
    Name: '',
    Phone: '',
    Adress: ''
});

onMounted(() => {
    companyStore.fetchCompanies();
});

function handleSearch() {
    companyStore.fetchCompanies(search.value);
}

function openCreateModal() {
    resetForm();
    showModal.value = true;
}

function saveCompany() {
    if (!form.value.Name) return alert('Kompaniya nomini kiriting!');

    if (editingId.value) {
        companyStore.updateCompany(editingId.value, form.value).then(() => {
            closeModal();
            companyStore.fetchCompanies(search.value);
        });
    } else {
        companyStore.createCompany(form.value).then(() => {
            closeModal();
            companyStore.fetchCompanies(search.value);
        });
    }
}

function startEdit(company) {
    editingId.value = company.id;
    form.value = {
        Name: company.Name ?? company.name ?? '',
        Phone: company.Phone ?? company.phone ?? '',
        Adress: company.Adress ?? company.adress ?? ''
    };
    showModal.value = true;
}

function removeCompany(id) {
    if (confirm("Rostdan ham o'chirmoqchimisiz?")) {
        companyStore.deleteCompany(id).then(() => {
            companyStore.fetchCompanies(search.value);
        });
    }
}

function resetForm() {
    editingId.value = null;
    form.value = { Name: '', Phone: '', Adress: '' };
}

function closeModal() {
    showModal.value = false;
    resetForm();
}
</script>

<template>
    <div class="container mt-4">
        <!-- Sarlavha va o'ng tomonda Qo'shish tugmasi -->
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h3 class="mb-0">Kompaniyalar</h3>
            <button @click="openCreateModal" class="btn btn-primary">
                + Kompaniya qo'shish
            </button>
        </div>

        <!-- Qidiruv -->
        <div class="mb-3">
            <input v-model="search" @input="handleSearch" type="text" class="form-control" placeholder="Kompaniya nomi bo'yicha qidirish...">
        </div>

        <!-- Jadval -->
        <table class="table table-bordered table-striped">
            <thead>
            <tr>
                <th>ID</th>
                <th>Nomi</th>
                <th>Telefon</th>
                <th>Manzil</th>
                <th>Amallar</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="item in companyStore.companies" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.Name ?? item.name }}</td>
                <td>{{ item.Phone ?? item.phone }}</td>
                <td>{{ item.Adress ?? item.adress }}</td>
                <td>
                    <button @click="startEdit(item)" class="btn btn-sm btn-warning me-2">Tahrirlash</button>
                    <button @click="removeCompany(item.id)" class="btn btn-sm btn-danger">O'chirish</button>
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
                            {{ editingId ? "Kompaniyani o'zgartirish" : "Kompaniya qo'shish" }}
                        </h5>
                        <button type="button" class="btn-close" @click="closeModal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Kompaniya nomi *</label>
                            <input v-model="form.Name" type="text" class="form-control" placeholder="Nomini kiriting">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Telefon</label>
                            <input v-model="form.Phone" type="text" class="form-control" placeholder="+998901234567">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Manzil</label>
                            <input v-model="form.Adress" type="text" class="form-control" placeholder="Manzilni kiriting">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button @click="closeModal" class="btn btn-secondary">Bekor qilish</button>
                        <button @click="saveCompany" class="btn btn-primary">Saqlash</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>