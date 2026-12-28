<script setup>
import { useRouter } from "vue-router"
import { ref, onMounted, onUnmounted } from 'vue'

const router = useRouter()
const avatarUrl = ref(localStorage.getItem('user_avatar') || '')

const updateAvatar = () => {
    avatarUrl.value = localStorage.getItem('user_avatar') || ''
}

onMounted(() => {
    window.addEventListener('avatar-updated', updateAvatar)
})

onUnmounted(() => {
    window.removeEventListener('avatar-updated', updateAvatar)
})

function logout() {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/login")
}
</script>

<template>
    <div class="d-flex min-vh-100 bg-light">
        <!-- Birinchi rasmdagidek ixcham ikonka-menyu (Sidebar) -->
        <aside
            class="d-flex flex-column justify-content-between align-items-center bg-white border-end py-3"
            style="width: 72px; min-width: 72px;"
        >
            <!-- Yuqori qism: Logotip, Avatar va asosiy bo'limlar -->
            <div class="d-flex flex-column align-items-center gap-4 w-100">
                <router-link to="/" class="text-decoration-none fw-bold fs-5" style="color: #2185d0;">
                    Inc
                </router-link>

                <!-- Foydalanuvchi avatari -->
                <!-- Foydalanuvchi avatari -->
                <router-link v-if="avatarUrl" to="/settings" class="my-1">
                    <img
                        :src="avatarUrl"
                        alt="Avatar"
                        class="rounded-circle"
                        style="width: 40px; height: 40px; object-fit: cover;"
                    />
                </router-link>

                <nav class="d-flex flex-column align-items-center gap-3 w-100 mt-2">
                    <router-link
                        to="/"
                        class="btn btn-link text-secondary p-2 rounded"
                        active-class="text-primary bg-light"
                        title="Kompaniyalar"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="3" width="7" height="7"></rect>
                            <rect x="14" y="3" width="7" height="7"></rect>
                            <rect x="14" y="14" width="7" height="7"></rect>
                            <rect x="3" y="14" width="7" height="7"></rect>
                        </svg>
                    </router-link>

                    <!-- Ro'yxatdan o'tish / Foydalanuvchi qo'shish -->
                    <router-link
                        to="/register"
                        class="btn btn-link text-secondary p-2 rounded"
                        active-class="text-primary bg-light"
                        title="Foydalanuvchi qo'shish"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="8.5" cy="7" r="4"></circle>
                            <line x1="20" y1="8" x2="20" y2="14"></line>
                            <line x1="23" y1="11" x2="17" y2="11"></line>
                        </svg>
                    </router-link>

                    <!-- Mijozlar / Statistika -->
                    <router-link
                        to="/clients"
                        class="btn btn-link text-secondary p-2 rounded"
                        active-class="text-primary bg-light"
                        title="Mijozlar"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="20" x2="18" y2="10"></line>
                            <line x1="12" y1="20" x2="12" y2="4"></line>
                            <line x1="6" y1="20" x2="6" y2="14"></line>
                        </svg>
                    </router-link>

                    <!-- Foydalanuvchilar (/user-info) -->
                    <router-link
                        to="/user-info"
                        class="btn btn-link text-secondary p-2 rounded"
                        active-class="text-primary bg-light"
                        title="Foydalanuvchilar"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                    </router-link>
                </nav>
            </div>
            <!-- Pastki qism: Sozlamalar (/settings) va Chiqish -->
            <div class="d-flex flex-column align-items-center gap-3 w-100">
                <router-link
                    to="/settings"
                    class="btn btn-link text-secondary p-2 rounded"
                    active-class="text-primary bg-light"
                    title="Sozlamalar"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="3"></circle>
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                    </svg>
                </router-link>

                <button
                    type="button"
                    class="btn btn-link text-secondary p-2 rounded"
                    title="Chiqish"
                    @click="logout"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                </button>
            </div>
        </aside>

        <!-- O'ng tarafdagi asosiy sahifa kontenti -->
        <main class="flex-grow-1 overflow-auto">
            <router-view />
        </main>
    </div>
</template>