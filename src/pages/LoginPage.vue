<script setup lang="ts" xmlns="http://www.w3.org/1999/html">

</script>

<template>
        <div class="row vh-100 justify-content-center align-items-center"></div>
        <div class="col-12 col-sm-8 col-md-6 col-xl-4"></div>
          <h1 class="text-center">Kirish</h1>
        <form>
        <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input type="email" class="form-control" id="email">
        </div>
        <div class="mb-3">
            <label for="Password" class="form-label">Parol</label>
            <input type="text" class="form-control" id="password">
        </div>
        <div class="text-end">
            <button type="button" class="btn btn-primary" style="min-width: 25%"></button>
              <span>Kirish</span>
              <span class="spinner-border spinner-border-sm text-light"></span>
        </div>
        </form>
</template>

<style scoped>

</style>