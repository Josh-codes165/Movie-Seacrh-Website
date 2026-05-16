import { createRouter, createWebHistory } from "vue-router";
import Home from "./Views/Home.vue";
import MovieDetails from "./Views/MovieDetails.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {path: "/", name: "Home", component: Home},
        {path: "/movie/:id", name: "MovieDetails", component: MovieDetails},
    ]
})

export default router;