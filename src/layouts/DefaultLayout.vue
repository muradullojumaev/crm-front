<script setup>
import HeaderRow from '@/components/HeaderRow.vue';
import FooterRow from '@/components/FooterRow.vue';
</script>

<template>
    <div class="container-fluid flex-grow-1 my-4">
        <HeaderRow />

        <div class="row mt-3">
            <!-- Chap tomondagi CRM menyusi -->
            <div class="col-12 col-md-3 col-lg-2 mb-3">
                <div class="list-group">
                    <router-link to="/companies" class="list-group-item list-group-item-action" active-class="active">
                        Kompaniyalar
                    </router-link>
                    <router-link to="/clients" class="list-group-item list-group-item-action" active-class="active">
                        Mijozlar
                    </router-link>
                    <router-link to="/users" class="list-group-item list-group-item-action" active-class="active">
                        Foydalanuvchilar
                    </router-link>
                </div>
            </div>

            <!-- O'ng tomonda sahifalar almashadigan qism -->
            <div class="col-12 col-md-9 col-lg-10">
                <router-view />
            </div>
        </div>

        <FooterRow />
    </div>
</template>