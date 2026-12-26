<script setup>
import FormInput from "@/components/tags/FormInput.vue";
import FormButton from "@/components/tags/FormButton.vue";
import {reactive, ref} from "vue";
import {useAuthorization} from "@/stores/authorization.js";
import {useRouter} from "vue-router";

const router = useRouter()
console.log(router)
let isLoading = ref(false);
let authorization = reactive({
    email: "",
    password: ""
})

function auth() {
    isLoading.value = true
    useAuthorization().userAuth(authorization)
        .then(() => {
            router.push("/");
        })
}
</script>

<template>
        <div class="row vh-100 justify-content-center align-items-center">
            <div class="col-12 col-sm-8 col-md-6 col-xl-4">
                <h1 class="text-center">Kirish</h1>
                <form @submit.prevent="auth">
                    <FormInput v-model="authorization.email" props-id="Email" label-name="Email" input-type="email" />
                    <FormInput v-model="authorization.password" props-id="Password" label-name="Parol" />

                    <div class="text-end">
                        <FormButton :loading="isLoading" text="Kirish" class="btn-primary" />
                    </div>
                </form>
            </div>
        </div>
    <p class="mt-3 text-center">
        Hisobingiz yo'qmi?
        <router-link to="/register">Ro'yxatdan o'tish</router-link>
    </p>
    <div class="mt-3 text-center">
        <span>Hisobingiz yo&apos;qmi? </span>
        <router-link to="/register" class="text-info text-decoration-none">
            Ro&apos;yxatdan o&apos;tish
        </router-link>
    </div>
</template>

<style scoped>

</style>