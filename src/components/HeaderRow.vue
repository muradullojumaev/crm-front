<script setup>


import {useRouter} from "vue-router";

const router = useRouter()
function logOut() {
    localStorage.removeItem('token');
    router.push('/login');
}
</script>

<template>
    <div class="row">
        <div class="col px-0">
        <div class="container-fluid">
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item dropdown">
                        <a
                            class="nav-link dropdown-toggle"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Kitob
                        </a>
                        <ul class="dropdown-menu">
                            <li>
                                <router-link to="/create-book" class="dropdown-item">
                                    Yaratish
                                </router-link>
                            </li>
                        </ul>
                    </li>
                      <li class="nav-item dropdown">
                        <a
                            class="nav-link dropdown-toggle"
                            href="#"
                            role="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Kategoriya
                        </a>
                      </li>
                        <ul class="dropdown-menu">
                            <li>
                                <router-link to="/category-edit" class="dropdown-item">
                                    O'zgartirish & O'chirish
                                </router-link>
                            </li>
                        </ul>
                    <li class="new-item">
                        <router-link @click="logOut()" class="naw-link" to="/login">Chiqish</router-link>
                    </li>
                </ul>
            <router-link class="navbar-brand" to="/">Kitoblar</router-link>
            <router-link @click="logOut()" class="nav-link" to="/login">Chiqish</router-link>
            <ul class="navbar-nav me-auto">
                <li class="nav-item">
                    <router-link class="nav-link" to="/login">Login</router-link>
                </li>
            </ul>
        </div>
        </div>
    </div>
        </div>
</template>