import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import PokemonPage from './pages/PokemonPage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'

export const router = createRouter({
  // Real addresses (/pokemon/pikachu), without # in the url
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage },
    // props: true passes :name to the page as a prop
    { path: '/pokemon/:name', component: PokemonPage, props: true },
    // Any other address
    { path: '/:pathMatch(.*)*', component: NotFoundPage },
  ],
})
