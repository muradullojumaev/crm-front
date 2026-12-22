<script setup xmlns="http://www.w3.org/1999/html">
import {useRouter} from "vue-router";
import {useI18n} from "vue-i18n";

const router = useRouter()
const i18n = useI18n()
function logout() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = '/login';
}
</script>

<template>
    <div class="row">
        <div class="col px-0">
            <nav class="navbar bg-dark border-bottom border-body navbar-expand-md" data-bs-theme="dark">
                <div class="container-fluid">
                    <button
                        class="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>

                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <li class="nav-item">
                               <a
                                   href="#"
                                   @click.prevent="logout()"
                                   class="naw-link"
                               >
                                   {{ $t('logout') }}
                               </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    </div>
</template>