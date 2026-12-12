import {createRouter, createWebHistory} from "vue-router";
import {defineAsyncComponent} from "vue";

const ifAuthorized = (to,from)  => {
    if (localStorage.getItem ('token') !==null) {
        return true;
    } else {
        return '/login';
    }
}

const ifNotAuthorized = (to,from)  => {
    if (localStorage.getItem('token') == null) {
        return true;
    } else {
        return '/login';
    }
}
const routes  = [
    {
        path: '/',
        component: ()  => import('@/pages/HomePage.vue'),
        meta: {
            layout: defineAsyncComponent(()  =>  import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/book-info',
        component: ()   => import('@/pages/BookInfoPage.vue'),
        meta: {
            layout: defineAsyncComponent(()   => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/login',
        component: ()   => import('@/pages/LoginPage.vue'),
        meta: {
            layout: defineAsyncComponent(()   => import('@/layouts/BlankLayout.vue'))
        },
        beforeEnter: ifNotAuthorized
    },
    {
        path: '/category-edit',
        component: ()   => import('@/pages/EditCategoryPage.vue'),
        meta: {
            layout: defineAsyncComponent(()   =>  import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/create-book',
        component: ()    => import('@/pages/CreateBookPage.vue'),
        meta: {
            layout: defineAsyncComponent(  ()  => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    ]
    const router = createRouter({
        history: createWebHistory(),
        routes
    })

export default router
