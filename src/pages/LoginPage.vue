<script setup>
import Forminput from "@/components/tags/Forminput.vue";
import FormButton from "@/components/tags/FormButton.vue";
import {reactive, ref} from "vue";
import axios from "axios";

let isLoading = ref(false);
let authorization = reactive({
    email: "",
    password: ""
})

function auth() {
    isLoading.value = true;
    axios.post( 'http://localhost:8505/api/users/auth', authorization)
        .then((response) => {
            console.log('token olindi')
            localStorage.setItem('token',response.data.token)
        })
        .catch((error) => {
            console.log(error)
        })

}
</script>

<template>
        <div class="row vh-100 justify-content-center align-items-center"></div>
        <div class="col-12 col-sm-8 col-md-6 col-xl-4"></div>
          <h1 class="text-center">Kirish</h1>
          <form @submit.prevent="auth"></form>
        <form>
            <form @submit.prevent="auth">
            <Forminput v-model="authorization.email" props-id="Email" label-name="Email" input-type="email"/>
            <Forminput v-model="authorization.password" props-id="pasword" label-name="Parol"/>

        <div class="text-end">
            <FormButton @click="auth()" :loading="isLoading" text="Kirish" class="btn-primary" />
        </div>
        </form>
        </form>
</template>

<style scoped>

</style>