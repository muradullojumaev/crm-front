<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import axios from "axios"

const router = useRouter()

const fullName = ref("")
const email = ref("")
const password = ref("")
const age = ref("")
const imageFile = ref(null)
const isLoading = ref(false)

function handleFileUpload(event) {
    imageFile.value = event.target.files[0]
}

async function register() {
    if (fullName.value === "") {
        alert("Ismni kiriting")
        return
    }
    if (email.value === "") {
        alert("Emailni kiriting")
        return
    }
    if (password.value === "") {
        alert("Parolni kiriting")
        return
    }

    isLoading.value = true
    try {
        const nameParts = fullName.value.trim().split(" ")
        const firstName = nameParts[0]
        const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : firstName

        const formData = new FormData()
        formData.append("email", email.value)
        formData.append("password", password.value)
        formData.append("givenname", firstName)
        formData.append("familyname", lastName)
        formData.append("gender", "male")
        if (age.value !== "" && age.value !== null) {
            formData.append("age", age.value)
        }
        formData.append("phone", "+998900000000")
        formData.append("ismarried", false)

        if (imageFile.value) {
            formData.append("avatar", imageFile.value)
        }

        const resUser = await axios.post(
            "http://localhost:8000/api/users/create",
            formData
        )

        alert("Muvaffaqiyatli royxatdan otdingiz")
        router.push("/login")
    } catch (error) {
        console.log(error)
        alert("Xatolik yuz berdi")
    } finally {
        isLoading.value = false
    }
}
</script>

<template>
    <div class="d-flex justify-content-center align-items-center min-vh-100 bg-light">
        <div class="card p-4 shadow-sm border-0" style="width: 100%; max-width: 460px; border-radius: 12px;">
            <h2 class="text-center mb-4 fw-normal">Ro&apos;yxatdan o&apos;tish</h2>

            <form @submit.prevent="register">
                <div class="mb-3">
                    <label class="form-label text-secondary">To&apos;liq Ism*</label>
                    <input
                        v-model="fullName"
                        type="text"
                        class="form-control"
                        required
                    />
                </div>

                <div class="mb-3">
                    <label class="form-label text-secondary">Email*</label>
                    <input
                        v-model="email"
                        type="email"
                        class="form-control"
                        required
                    />
                </div>

                <div class="mb-3">
                    <label class="form-label text-secondary">Parol yarating*</label>
                    <input
                        v-model="password"
                        type="password"
                        class="form-control"
                        required
                    />
                </div>

                <div class="mb-3">
                    <label class="form-label text-secondary">Yosh</label>
                    <input
                        v-model="age"
                        type="number"
                        class="form-control"
                        min="1"
                        max="120"
                    />
                </div>

                <div class="mb-4">
                    <label class="form-label text-secondary d-block">Rasm yuklang</label>
                    <input
                        type="file"
                        class="form-control"
                        accept="image/*"
                        @change="handleFileUpload"
                    />
                </div>
                <div class="d-flex justify-content-between align-items-center mt-3">
                    <div class="small text-muted" style="max-width: 210px;">
                        Agar hisobingiz bo&apos;lsa, quyidagi sahifaga o&apos;ting:
                        <router-link to="/login" class="text-decoration-none text-info fw-semibold">
                            Login
                        </router-link>
                    </div>

                    <button
                        type="submit"
                        class="btn text-white px-4 py-2"
                        style="background-color: #46b8da;"
                        :disabled="isLoading"
                    >
                        <span v-if="isLoading">Yuklanmoqda...</span>
                        <span v-else>Ro&apos;yxatdan o&apos;tish</span>
                    </button>
                </div>
            </form>
        </div>
    </div>
</template>