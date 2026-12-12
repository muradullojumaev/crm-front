<script setup>
import {computed, ref} from "vue";
import FormInput from "@/components/tags/FormInput.vue";
import FormButton from "@/components/tags/FormButton.vue";
import {useFetchCategories} from "@/category/getCategories.js";
import {useChangeCategory} from "@/category/changeCategory.js";
import {useDeleteCategory} from "@/category/deleteCategory.js";

const categories = computed(  () => useFetchCategories().categories);
let isChange = ref (false)
let id = ref()
let name = ref('')

function select(category) {
    isChange.value = true
    id.value = category.id
    name.value = category.name
}
function change() {
useChangeCategory().categoryChange(id.value, {name: name.value})
       .then(()  => {
        useFetchCategories().categoriesGet()
        isChange.value = false
    })
}
function remove(id) {
    useDeleteCategory().categoryDelete(id)
        .then(() => {
            useFetchCategories().categoriesGet()
        })
}
</script>

<template>
     <div style="min-height: 70vh">
         <div v-if="isChange" class="row">
             <div class="col-12 col-md-6">
                 <FormInput props-id="category" label-name="Kategoriya nomi"/>
                 <FormButton text="O'zgartirish" class="btn-success"/>
             </div>
         </div>
         <table v-else class="table-border">
             <thead>
             <tr>
                 <th>Id</th>
                 <th>Kategoriya nomi</th>
                 <th>O'zgartirish</th>
                 <th>O'chirish</th>
             </tr>
             <tbody>
             </tbody>
             </thead>
             <tr v-for="category in categories" :key="category.id">
                 <th>{{category.id}}</th>
                 <td>{{ category.name }}</td>
                 <td><span @click="select(category)" class="cursor text-success">O'zgartirish</span></td>
                 <td><span @click="remove(category.id)" class="cursor text-denger">O'chirish</span></td>
             </tr>
         </table>
     </div>
</template>

<style scoped>

</style>