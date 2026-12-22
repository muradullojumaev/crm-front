<script setup>
import { storeToRefs } from "pinia";
import { useFetchCategories } from "@/category/getCategories.js";

const categoryStore = useFetchCategories();
const { categories } = storeToRefs(categoryStore);

categoryStore.categoriesGet();
</script>

<template>
    <div class="col-12 col-md-3 col-lg-2 mb-3">
        <div class="list-group">
            <router-link
                v-for="category in categories"
                :key="category.id"
                href="#"
                class="list-group-item list-group-item-action"
                :to="'/by-category/' + category.id"
            >
                {{ category.name }}
            </router-link>
        </div>
    </div>
</template>