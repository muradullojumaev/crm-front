<script setup>
import { ref, computed, onMounted } from "vue"
import { client } from "@/plugins/axios"

const users = ref([])
const isLoading = ref(false)
const showModal = ref(false)
const isSaving = ref(false)
const isEditing = ref(false)
const editingId = ref(null)

const searchName = ref("")
const searchEmail = ref("")
const searchPassword = ref("")
const searchDate = ref("")

const form = ref({
    fullName: "",
    email: "",
    password: ""
})

async function fetchUsers() {
    isLoading.value = true
    try {
        const response = await client.get("users")
        const data = response.data
        if (data.member) {
            users.value = data.member
        } else if (data["hydra:member"]) {
            users.value = data["hydra:member"]
        } else if (Array.isArray(data)) {
            users.value = data
        }
    } catch (error) {
        console.error("Foydalanuvchilarni yuklashda xatolik:", error)
    } finally {
        isLoading.value = false
    }
}

const filteredUsers = computed(() => {
    return users.value.filter((item) => {
        const first = item.givenname || ""
        const last = item.familyname || ""
        const fullName = (first + " " + last).trim().toLowerCase()
        const email = (item.email || "").toLowerCase()
        const createdAt = (item.createdAt || "").toLowerCase()

        const matchName = fullName.includes(searchName.value.trim().toLowerCase())
        const matchEmail = email.includes(searchEmail.value.trim().toLowerCase())
        const matchDate = createdAt.includes(searchDate.value.trim().toLowerCase())

        return matchName && matchEmail && matchDate
    })
})

function formatDate(dateStr) {
    if (dateStr) {
        return dateStr.slice(0, 10)
    }
    return "-"
}

function splitFullName(fullNameStr) {
    const parts = fullNameStr.trim().split(/\s+/)
    const givenname = parts[0] || ""
    const familyname = parts.slice(1).join(" ") || givenname
    return { givenname, familyname }
}

function openCreateModal() {
    isEditing.value = false
    editingId.value = null
    form.value = {
        fullName: "",
        email: "",
        password: ""
    }
    showModal.value = true
}

function openEditModal(user) {
    isEditing.value = true
    editingId.value = user.id ?? String(user['@id'] || '')
    const combinedName = [user.givenname, user.familyname].filter(Boolean).join(" ")
    form.value = {
        fullName: combinedName,
        email: user.email || "",
        password: ""
    }
    showModal.value = true
}

function closeModal() {
    showModal.value = false
    isEditing.value = false
    editingId.value = null
}

async function saveUser() {
    if (!form.value.fullName.trim()) {
        return alert("Ismni kiriting!")
    }
    if (!form.value.email.trim()) {
        return alert("Emailni kiriting!")
    }

    if (!isEditing.value) {
        if (!form.value.password) {
            return alert("Parolni kiriting!")
        }
        if (form.value.password.length < 6) {
            return alert("Parol kamida 6 ta belgidan iborat bo'lishi kerak!")
        }
    } else if (form.value.password && form.value.password.length < 6) {
        return alert("Yangi parol kamida 6 ta belgidan iborat bo'lishi kerak!")
    }

    isSaving.value = true
    const { givenname, familyname } = splitFullName(form.value.fullName)

    try {
        if (isEditing.value) {
            const payload = {
                email: form.value.email.trim(),
                givenname: givenname,
                familyname: familyname
            }
            if (form.value.password) {
                payload.password = form.value.password
            }

            await client.patch(`users/${String(editingId.value).split('/').pop()}`, payload, {
                headers: {
                    "Content-Type": "application/merge-patch+json"
                }
            })
        } else {
            const payload = {
                email: form.value.email.trim(),
                password: form.value.password,
                givenname: givenname,
                familyname: familyname,
                gender: "male",
                ismarried: false,
                age: 25,
                phone: "+998905212198"
            }
            await client.post("users/create", payload)
        }

        closeModal()
        await fetchUsers()
    } catch (err) {
        console.error("Saqlashda xatolik:", err.response?.data ?? err)
        alert("Ma'lumotni saqlashda xatolik yuz berdi!")
    } finally {
        isSaving.value = false
    }
}

onMounted(() => {
    fetchUsers()
})
async function deleteUser(user) {
    const fullName = `${user.givenname || ''} ${user.familyname || ''}`.trim() || user.email
    if (!confirm(`"${fullName}" foydalanuvchisini o'chirishni tasdiqlaysizmi?`)) return

    const userId = user.id ?? String(user['@id'] || '').split('/').pop()
    if (!userId) {
        alert("Foydalanuvchi ID si topilmadi!")
        return
    }

    try {
        await client.delete(`users/${userId}`)
        await fetchUsers()
    } catch (err) {
        console.error("O'chirishda xatolik:", err.response?.data || err)
        alert("Foydalanuvchini o'chirishda xatolik yuz berdi!")
    }
}
</script>
<template>
    <div class="container-fluid py-4 px-4 bg-light min-vh-100">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h4 class="fw-semibold mb-0">Foydalanuvchilar: Hammasi</h4>
            <button
                type="button"
                class="btn text-white px-4"
                style="background-color: #2185d0;"
                @click="openCreateModal"
            >
                Foydalanuvchi qo&apos;shish
            </button>
        </div>

        <div class="card border-0 shadow-sm p-3" style="border-radius: 12px;">
            <div class="table-responsive">
                <table class="table align-middle mb-0">
                    <thead>
                    <tr class="border-bottom-0">
                        <th style="width: 24%;">
                            <input
                                v-model="searchName"
                                type="search"
                                autocomplete="off"
                                class="form-control form-control-sm bg-light border-0 py-2"
                                placeholder="Foydalanuvchini qidirish"
                            />
                        </th>
                        <th style="width: 24%;">
                            <input
                                v-model="searchEmail"
                                type="search"
                                autocomplete="off"
                                class="form-control form-control-sm bg-light border-0 py-2"
                                placeholder="Email bo'yicha qidirish"
                            />
                        </th>
                        <th style="width: 18%;">
                            <input
                                v-model="searchPassword"
                                type="search"
                                autocomplete="off"
                                class="form-control form-control-sm bg-light border-0 py-2"
                                placeholder="Parol bo'yicha qidirish"
                            />
                        </th>
                        <th style="width: 18%;">
                            <input
                                v-model="searchDate"
                                type="search"
                                autocomplete="off"
                                class="form-control form-control-sm bg-light border-0 py-2"
                                placeholder="Yaratilgan sanani qidirish"
                            />
                        </th>
                        <th style="width: 16%;"></th>
                    </tr>
                    <tr class="text-secondary small">
                        <th class="fw-semibold py-3">Foydalanuvchilar</th>
                        <th class="fw-semibold py-3">Email</th>
                        <th class="fw-semibold py-3">Parol</th>
                        <th class="fw-semibold py-3">Yaratilgan sana</th>
                        <th class="fw-semibold py-3 text-end">Amallar</th>
                    </tr>
                    </thead>

                    <tbody>
                    <tr v-if="isLoading">
                        <td colspan="5" class="text-center py-4 text-muted">Yuklanmoqda...</td>
                    </tr>
                    <tr v-else-if="filteredUsers.length === 0">
                        <td colspan="5" class="text-center py-4 text-muted">Ma&apos;lumot topilmadi</td>
                    </tr>
                    <tr v-for="user in filteredUsers" :key="user.id">
                        <td>{{ user.givenname }} {{ user.familyname }}</td>
                        <td>{{ user.email }}</td>
                        <td>••••••••</td>
                        <td>{{ formatDate(user.createdAt) }}</td>
                        <td class="text-end">
                            <!-- Tahrirlash (ko'k qalamcha) -->
                            <button
                                type="button"
                                class="btn btn-link text-primary p-1 me-2 border-0"
                                title="O'zgartirish"
                                @click="openEditModal(user)"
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
                                @click="deleteUser(user)"
                            >
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                                    <path d="M2.5 1a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1H3v9a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V4h.5a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1zm3 4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5M8 5a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7A.5.5 0 0 1 8 5m3 .5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 1 0"/>
                                </svg>
                            </button>
                        </td>

                    </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <div
            v-if="showModal"
            class="modal d-block"
            style="background: rgba(0, 0, 0, 0.35); z-index: 1055;"
            @click.self="closeModal"
        >
            <div class="modal-dialog modal-dialog-centered" style="max-width: 420px;">
                <div class="modal-content border-0 shadow-lg p-4" style="border-radius: 10px;">
                    <h5 class="text-center fw-semibold mb-4">
                        {{ isEditing ? "O'zgartirish" : "Foydalanuvchi qo'shish" }}
                    </h5>

                    <div class="mb-3">
                        <label class="form-label small text-secondary mb-1">Ism*</label>
                        <input
                            v-model="form.fullName"
                            type="text"
                            class="form-control"
                        />
                    </div>

                    <div class="mb-3">
                        <label class="form-label small text-secondary mb-1">Email*</label>
                        <input
                            v-model="form.email"
                            type="email"
                            class="form-control"
                        />
                    </div>

                    <div class="mb-4">
                        <label class="form-label small text-secondary mb-1">Parol*</label>
                        <input
                            v-model="form.password"
                            type="password"
                            class="form-control"
                        />
                    </div>

                    <div class="text-center">
                        <button
                            type="button"
                            class="btn text-white px-5"
                            style="background-color: #2185d0;"
                            :disabled="isSaving"
                            @click="saveUser"
                        >
                            {{ isSaving ? "Saqlanmoqda..." : (isEditing ? "Saqlash" : "Qo'shish") }}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>