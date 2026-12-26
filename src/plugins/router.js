import { createRouter, createWebHistory } from 'vue-router';
import { defineAsyncComponent } from 'vue';

const ifAuthorized = (to, from) => {
    if (localStorage.getItem('token') !== null) {
        return true;
    } else {
        return '/login';
    }
};

const ifNotAuthorized = (to, from) => {
    if (localStorage.getItem('token') === null) {
        return true;
    } else {
        return '/';
    }
};

const routes = [
    {
        path: '/',
        redirect: '/companies'
    },
    {
        path: '/companies',
        component: () => import('@/pages/CompaniesPage.vue'),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/clients',
        component: () => import('@/pages/ClientsPage.vue'),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/users',
        component: () => import('@/pages/UsersPage.vue'),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/login',
        component: () => import('@/pages/LoginPage.vue'),
        meta: {
            layout: defineAsyncComponent(()   => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifNotAuthorized
    },

   {
        path: '/register',
        component: ()      => import('@/pages/RegisterPage.vue'),
        meta: {
            layout: defineAsyncComponent( ()  => import('@/layouts/DefaultLayout.vue'))
       },
       beforeEnter: ifNotAuthorized
   },
    {
        path: '/user-info',
        component: () => import('@/pages/UserInfoPage.vue'),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    },
    {
        path: '/settings',
        component: () => import('@/pages/SettingsPage.vue'),
        meta: {
            layout: defineAsyncComponent(() => import('@/layouts/DefaultLayout.vue'))
        },
        beforeEnter: ifAuthorized
    }
];
export default createRouter({
    history: createWebHistory(),
    routes
});