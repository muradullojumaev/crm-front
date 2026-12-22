<script setup>
import { ref, onMounted } from 'vue';
import { client } from '@/plugins/axios.js';

const showModal = ref(false);
const isEditing = ref(false);
const editingId = ref(null);
const users = ref([]);
const search = ref('');

const form = ref({
    email: '',
    password: '',
    givenname: '',
    familyname: '',
    gender: 'male',
    ismarried: false
});

function fetchUsers() {
    let url = 'users';
    if (search.value.trim()) {
        url += '?email=' + encodeURIComponent(search.value.trim());
    }
    client.get(url).then((res) => {
        users.value = res.data.member ?? res.data['hydra:member'] ?? [];
    }).catch((err) => {
        console.error("Foydalanuvchilarni yuklashda xatolik:", err);
    });
}

onMounted(() => {
    fetchUsers();
});

function openCreateModal() {
    isEditing.value = false;
    editingId.value = null;
    form.value = {
        email: '',
        password: '',
        givenname: '',
        familyname: '',
        gender: 'male',
        ismarried: false
    };
    showModal.value = true;
}

function createUser() {
    if (!form.value.email) return alert('Emailni kiriting!');
    if (!form.value.password) return alert('Parolni kiriting!');
    if (!form.value.givenname) return alert('Ismni kiriting!');
    if (form.value.password.length < 6) {
        return alert("Parol kamida 6 ta belgidan iborat bo'lishi kerak!");
    }

    const payload = {
        email: form.value.email,
        password: form.value.password,
        givenname: form.value.givenname,
        familyname: form.value.familyname ? form.value.familyname : form.value.givenname,
        gender: form.value.gender,
        ismarried: Boolean(form.value.ismarried),
        age: 25,
        phone: '+998905212198'
    };

    client.post('users/create', payload).then(() => {
        closeModal();
        fetchUsers();
    }).catch((err) => {
        console.error("Yaratishda xatolik:", err.response?.data ?? err);
        alert("Foydalanuvchi yaratishda xatolik yuz berdi!");
    });
}

function editUser(user) {
    isEditing.value = true;
    editingId.value = user.id;
    form.value = {
        email: user.email,
        password: '',
        givenname: user.givenname ?? '',
        familyname: user.familyname ?? '',
        gender: user.gender ?? 'male',
        ismarried: Boolean(user.ismarried)
    };
    showModal.value = true;
}

function updateUser() {
    if (!form.value.email) {
        return alert('Emailni kiriting!');
    }

    const payload = {
        email: form.value.email,
        givenname: form.value.givenname,
        familyname: form.value.familyname,
        gender: form.value.gender,
        ismarried: Boolean(form.value.ismarried)
    };
    if (form.value.password) {
        payload.password = form.value.password;
    }

    client.patch('users/' + editingId.value, payload, {
        headers: { 'Content-Type': 'application/merge-patch+json' }
    }).then(() => {
        closeModal();
        fetchUsers();
    }).catch((err) => {
        console.error("Tahrirlashda xatolik:", err);
    });
}

function deleteUser(id) {
    if (confirm("Foydalanuvchini o'chirmoqchimisiz?")) {
        client.delete('users/' + id).then(() => {
            fetchUsers();
        }).catch((err) => {
            console.error("O'chirishda xatolik:", err);
        });
    }
}

function closeModal() {
    showModal.value = false;
    isEditing.value = false;
    editingId.value = null;
}
</script>

<template>
    <div class="container mt-4">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h3 class="mb-0">Foydalanuvchilar</h3>
            <button class="btn btn-primary" @click="openCreateModal">
                + Foydalanuvchi qo'shish
            </button>
        </div>

        <div class="mb-3">
            <input
                v-model="search"
                @input="fetchUsers"
                type="search"
                name="user_search_field"
                autocomplete="off"
                readonly
                onfocus="this.removeAttribute('readonly');"
                class="form-control"
                placeholder="Email bo'yicha qidirish..."
            />
        </div>

        <table class="table table-bordered table-striped">
            <thead>
            <tr>
                <th>ID</th>
                <th>Ism</th>
                <th>Email</th>
                <th>Amallar</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="user in users" :key="user.id">
                <td>{{ user.id }}</td>
                <td>{{ user.givenname }}</td>
                <td>{{ user.email }}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-2" @click="editUser(user)">
                        Tahrirlash
                    </button>
                    <button class="btn btn-danger btn-sm" @click="deleteUser(user.id)">
                        O'chirish
                    </button>
                </td>
            </tr>
            <tr v-if="users.length === 0">
                <td colspan="4" class="text-center">Ma'lumot topilmadi</td>
            </tr>
            </tbody>
        </table>

        <div v-if="showModal" class="modal d-block" style="background: rgba(0, 0, 0, 0.5);">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">
                            {{ isEditing ? "O'zgartirish (foydalanuvchi)" : "Foydalanuvchilar qo'shish" }}
                        </h5>
                        <button type="button" class="btn-close" @click="closeModal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Ism *</label>
                            <input v-model="form.givenname" type="text" class="form-control" placeholder="Ismni kiriting" />
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Familiya</label>
                            <input v-model="form.familyname" type="text" class="form-control" placeholder="Familiyani kiriting" />
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Jinsi</label>
                            <select v-model="form.gender" class="form-select">
                                <option value="male">Erkak (male)</option>
                                <option value="female">Ayol (female)</option>
                            </select>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Email *</label>
                            <input v-model="form.email" type="email" class="form-control" placeholder="Emailni kiriting" />
                        </div>

                        <div class="mb-3">
                            <label class="form-label">
                                Parol {{ isEditing ? "(O'zgartirish uchun kiriting)" : '*' }}
                            </label>
                            <input v-model="form.password" type="password" class="form-control" placeholder="Kamida 6 ta belgi" />
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn btn-secondary" @click="closeModal">Bekor qilish</button>
                        <button class="btn btn-primary" @click="isEditing ? updateUser() : createUser()">
                            Saqlash
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>