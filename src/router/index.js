import { createRouter, createWebHistory } from "vue-router";
import HomePage from '../pages/HomePage.vue';
import ContactPage from '../pages/ContactPage.vue';
import AboutPage from "../pages/AboutPage.vue";

const routes = [
    {path: '/home',component: HomePage},
    {path: '/about',component: AboutPage},
    {path: '/contact',component: ContactPage},
]

const router = createRouter({
    history: createWebHistory(),
    routes
});
export default router;