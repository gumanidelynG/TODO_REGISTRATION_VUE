// import { createRouter, createWebHistory } from "vue-router";
// import HomePage from '../pages/HomePage.vue';
// import ContactPage from '../pages/ContactPage.vue';
// import AboutPage from "../pages/AboutPage.vue";

// const routes = [
//     {path: '/home',component: HomePage},
//     {path: '/about',component: AboutPage},
//     {path: '/contact',component: ContactPage},
// ]

// const router = createRouter({
//     history: createWebHistory(),
//     routes
// });
// export default router;

import { createRouter, createWebHistory } from 'vue-router';

import Home from '../components/Home.vue';
import Register from '../components/Register.vue';
import TodoSearch from '../components/TodoSearch.vue'
// import UserSearch from '../components/UserSearch.vue';
import Posts from '../components/Posts.vue';
import NotFound from '../components/NotFound.vue';

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/register', name: 'Register', component: Register },
     { path: '/todo-search', name: 'TodoSearch', component: TodoSearch },
    // { path: '/user-search', name: 'UserSearch', component: UserSearch },
    { path: '/posts', name: 'Posts', component: Posts },
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
];

export default createRouter({
    history: createWebHistory(),
    routes
});