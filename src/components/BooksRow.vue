<script setup>
import {useFetchBooks} from "@/stores/book/getBooks.js";
import {computed, watch} from "vue";
import {useRoute} from "vue-router";

const books = computed(() => useFetchBooks().state.books)
const host = import.meta.env.VITE_API_DOMEN
const route = useRoute();

watch (
           () => route.params.id,
               (value) => {
               if (value === undefined) {
                   useFetchBooks().booksGet()
               } else {
                   useFetchBooks().booksGet('/by-category?categoryId=' + route.params.id)
               }
           },
               {
                   immediate: true
               }
)
</script>
<template>
    <div class="row">
        <div
            v-for="book in books"
            :key="book.id"
            class="col-12 col-sm-6 col-lg-4  col-xl-3 mb-3"
        >
            <div class="card">
                <img
                    :src="'http://localhost:8505' + book.image.contentUrl"
                    class="card-image-top mh"
                    alt="Kitob rasmi"
                >
                <div class="card-body">
                    <h5 class="card-title">{{book.name}}</h5>
                    <p class="card-text">{{book.description}}</p>
                    <router-link to="'/book-info' + book.id" class="btn-primary">O'qish</router-link>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped>
.card-image-top {
    max-width: 100%;
    max-height: 300px;
}
</style>