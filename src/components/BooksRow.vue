<script setup>

</script>

<template>
    <div class="col-12 col-md-9 col-lg-10">
        <div class="row">
            <div v-for="n in 12" :key="n" class="col-6 col-sm-4 col-md-4 col-lg-2 mb-3">
                <div class="card">
                    <img src="/img/original.webp" class="card-img-top" alt="O'tkan kunlar">
                    <div class="card-body">
                        <h5 class="card-title">O'tkan kunlar</h5>
                        <p class="card-text">Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod i</p>
                        <a href="book.html" class="btn btn-primary">O'qish</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>