<script setup lang="ts">
import CategoriesCol from "@/components/CategoriesCol.vue";
import FooterRow from "@/components/FooterRow.vue";
import HeaderRow from "@/components/HeaderRow.vue";
</script>

<template>
    <div class="container-fluid flex-grow-1 my-4">
        <HeaderRow />

        <div class="row mt-3">
            <!-- Chap tomondagi kategoriyalar komponenti -->
            <CategoriesCol />

            <!-- O'ng tomonda sahifalar almashadigan qism -->
            <div class="col-12 col-md-9 col-lg-10">
                <router-view />
            </div>
        </div>

        <FooterRow />
    </div>
</template>

<style scoped>

</style>