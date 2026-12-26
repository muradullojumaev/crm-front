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
                <td class="text-center">
                    <!-- Tahrirlash (ko'k qalamcha) -->
                    <button
                        type="button"
                        class="btn btn-link text-primary p-1 me-2 border-0"
                        title="Tahrirlash"
                        @click="editUser(user)"
                    >
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M12.854.146a.5.5 0 0 0-.707 0L10.5 1.793 14.207 5.5l1.647-1.646a.5.5 0 0 0 0-.708zm.646 6.061L9.793 2.5 3.293 9H3.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.207zm-7.468 7.468A.5.5 0 0 1 6 13.5V13h-.5a.5.5 0 0 1-.5-.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.5-.5V10h-.5a.5.5 0 0 1-.175-.032l-.179.178a.5.5 0 0 0-.11.168l-2 5a.5.5 0 0 0 .65.65l5-2a.5.5 0 0 0 .168-.11z"/>
                        </svg>
                    </button>

                    <!-- O'chirish (qizil axlat qutisi) -->
                    <button
                        type="button"
                        class="btn btn-link text-danger p-1 border-0"
                        title="O'chirish"
                        @click="deleteUser(user.id)"
                    >
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"/>
                        </svg>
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