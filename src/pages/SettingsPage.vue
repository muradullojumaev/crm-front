<script setup>
import { ref, onMounted } from "vue"
import {client} from '@/plugins/axios'

const userId = ref(null)
const fullName = ref("")
const email = ref("")
const password = ref("")
const language = ref("uz")
const avatarUrl = ref(localStorage.getItem('user_avatar') || '')
const isSaving = ref(false)

const handleAvatarUpload = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
        avatarUrl.value = e.target.result
        localStorage.setItem('user_avatar', e.target.result)
        window.dispatchEvent(new Event('avatar-updated'))
    }
    reader.readAsDataURL(file)
}
async function loadProfile() {
    try {
        const response = await client.get("users")
        const data = response.data
        let list = new Array()
        if (data.member) {
            list = data.member
        } else if (data["hydra:member"]) {
            list = data["hydra:member"]
        } else if (Array.isArray(data)) {
            list = data
        }

        if (list.length > 0) {
            const currentUser = list[0]
            userId.value = currentUser.id
            let first = ""
            if (currentUser.givenname) {
                first = currentUser.givenname
            }
            let last = ""
            if (currentUser.familyname) {
                last = currentUser.familyname
            }
            fullName.value = (first + " " + last).trim()
            if (currentUser.email) {
                email.value = currentUser.email
            }
        }
    } catch (error) {
        console.log(error)
    }
}

function handleAvatarChange(event) {
    const file = event.target.files[0]
    if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
            avatarUrl.value = e.target.result
            localStorage.setItem('user_avatar', e.target.result)
            window.dispatchEvent(new Event('avatar-updated'))
        }
        reader.readAsDataURL(file)
    }
}

function removeAvatar() {
    avatarUrl.value = ''
    localStorage.removeItem('user_avatar')
    window.dispatchEvent(new Event('avatar-updated'))
}

async function saveChanges() {
    if (fullName.value === "") {
        alert("To'liq ismni kiriting")
        return
    }
    if (email.value === "") {
        alert("Emailni kiriting")
        return
    }

    isSaving.value = true
    try {
        const parts = fullName.value.trim().split(" ")
        const firstName = parts[0]
        let lastName = firstName
        if (parts.length > 1) {
            lastName = parts.slice(1).join(" ")
        }

        const payload = {
            givenname: firstName,
            familyname: lastName,
            email: email.value
        }

        if (password.value !== "") {
            payload.password = password.value
        }

        if (userId.value) {
            await client.patch("users/" + userId.value, payload, {
                headers: {
                    "Content-Type": "application/merge-patch+json"
                }
            })
        }

        alert("O'zgarishlar muvaffaqiyatli saqlandi!")
    } catch (error) {
        console.log(error)
        alert("Saqlashda xatolik yuz berdi")
    } finally {
        isSaving.value = false
    }
}

onMounted(() => {
    loadProfile()
})
</script>

<template>
    <div class="container-fluid py-4 px-4 bg-light min-vh-100">
        <div class="d-flex justify-content-between align-items-start mb-4">
            <div>
                <h4 class="fw-semibold mb-1">Profil va Shaxsiy ma&apos;lumotlar</h4>
                <p class="text-muted small mb-0">
                    Identifikatsiya ma&apos;lumotlaringiz, aloqa ma&apos;lumotlaringiz va avataringizni boshqaring.
                </p>
            </div>

            <button
                type="button"
                class="btn text-white px-4 py-2"
                style="background-color: #2185d0;"
                :disabled="isSaving"
                @click="saveChanges"
            >
                <span v-if="isSaving">Saqlanmoqda...</span>
                <span v-else>O&apos;zgarishlarni saqlash</span>
            </button>
        </div>

        <div class="d-flex align-items-center gap-3 mb-4 pb-4 border-bottom">
            <img
                :src="avatarUrl || '/img/male_boy_person_people_avatar_icon_159358.png'"
                alt="Avatar"
                width="64"
                height="64"
                class="rounded-circle object-fit-cover"
            />
            <div>
                <div class="d-flex align-items-center gap-2 mb-1">
                    <h5 class="mb-0 fw-semibold">{{ fullName }}</h5>
                    <span class="badge bg-primary-subtle text-primary fw-normal px-2 py-1">Administrator</span>
                </div>
                <div class="text-muted small mb-2">{{ email }}</div>

                <div class="d-flex gap-2">
                    <label class="btn btn-sm btn-outline-secondary bg-white mb-0" style="cursor: pointer;">
                        <span>Avatar yuklang</span>
                        <input type="file" accept="image/*" class="d-none" @change="handleAvatarChange" />
                    </label>
                    <button
                        type="button"
                        class="btn btn-sm btn-outline-danger bg-white"
                        @click="removeAvatar"
                    >
                        O&apos;chirish
                    </button>
                </div>
            </div>
        </div>

        <div class="row g-4">
            <div class="col-md-8">
                <div class="card border-0 shadow-sm p-4" style="border-radius: 12px;">
                    <h6 class="fw-semibold mb-1">Ma&apos;lumotlarni o&apos;zgartirish</h6>
                    <p class="text-muted small mb-4">
                        Ma&apos;lumotlaringizni o&apos;zgartirgach profilingizga qaytadan kiring
                    </p>

                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label text-secondary small">To&apos;liq ism*</label>
                            <input v-model="fullName" type="text" class="form-control bg-light border-0 py-2" />
                        </div>

                        <div class="col-md-6">
                            <label class="form-label text-secondary small">Email*</label>
                            <input v-model="email" type="email" class="form-control bg-light border-0 py-2" />
                        </div>

                        <div class="col-md-6">
                            <label class="form-label text-secondary small">Parol*</label>
                            <input v-model="password" type="password" class="form-control bg-light border-0 py-2" />
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-4">
                <div class="card border-0 shadow-sm p-4" style="border-radius: 12px;">
                    <h6 class="fw-semibold mb-1">Til va Region</h6>
                    <p class="text-muted small mb-4">Interfeys tilini tanlang</p>

                    <label class="form-label text-secondary small">Interfeys Tili</label>
                    <select v-model="language" class="form-select bg-light border-0 py-2">
                        <option value="uz">O&apos;zbekcha (Uzbek)</option>
                        <option value="ru">Русский (Russian)</option>
                        <option value="en">English</option>
                    </select>
                </div>
            </div>
        </div>
    </div>
</template>