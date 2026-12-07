import {createRouter, createWebHistory} from "vue-router";
import {defineAsyncComponent, defineComponent} from "vue";

const routes = [
    {
        path: '/',
        component: () => import('@/pages/HomePage.vue'),
        meta: {
            layout: defineAsyncComponent(()  => import('@/Layouts/DefaultLayout.vue'))
        }
    },
    {
        path: '/book-info',
        component: ()   =>  import('@/pages/BookInfoPage.vue'),
        meta: {
            layout: defineAsyncComponent(()  => import('@/Layouts/DefaultLayout.vue'))
        }
    },
    {
        path: '/login',
        component: ()       => import('@/pages/LoginPage.vue'),
        meta: {
            layout: defineAsyncComponent(()  => import('@/Layouts/DefaultLayout.vue'))
        }
    }
]

export default createRouter(   {
    history: createWebHistory(),
    routes
})



