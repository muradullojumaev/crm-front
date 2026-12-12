<script setup>
import FormInput from "@/components/tags/FormInput.vue";
import FormButton from "@/components/tags/FormButton.vue";
import {reactive, ref, computed, onMounted} from "vue";
import {useFetchCategories} from "@/category/getCategories.js";
import {useAddFile} from "@/stores/mediaObject/addFile.js";
import {useCreateBook} from "@/stores/book/createBook.js";
import router from "@/plugins/router.js"

const categories = computed(()   => useFetchCategories().categories);
let book = reactive({
        name: '',
        description: '',
        text: '',
        category: '',
        image: ''
})
let file = ref()
function selectImage(event) {
   file.value = event.target.files[0];
}
function create() {
    useAddFile().addFile(file.value)
        .then((res)  => {
            book.image = res.data['@id'];

            useCreateBook().createBook(book)
                .then(()  => {
                    router.push("/");
                })
            })
}
let isloading = ref(false)

onMounted(() => {
    useFetchCategories().categoriesGet();
    })
</script>

<template>
      <div class="row-mb-3">
          <div class="col-12 mb-6">
              <h3 class="text-center mb-3">Kitob yaratish</h3>
              <FormInput v-model="book.name" props-id="name" label-name="Kitob nomi"/>
              <FormInput v-model="book.description" props-id="description" label-name="Kitob tarifi"/>
              <textarea v-model="book.text" class="form-control mb-3" rows="10" placeholder="Kitob matni"></textarea>
              <select v-model="book.category" class="form-select mb-3">
                  <option value="" disabled>Kategoriyalarni tanlang</option>
                  <option
                      v-for="category in categories"
                      :key="category.id"
                      :value="category['@id']"
                  >
                      {{category.name}}
                  </option>
              </select>
              <input @change="selectImage($event)" class="form-control mb-3" type="file"/>
              <div class="text-end">
                  <FormButton @click="create" :loading="isloading" text="Yaratish" class="btn-success"/>
              </div>
          </div>
      </div>
</template>

<style scoped>

</style>