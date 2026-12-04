import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import PokemonPage from './pages/PokemonPage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'
import TeamPage from './pages/TeamPage.vue'

export const router = createRouter({
  // Real addresses (/pokemon/pikachu), without # in the url.
  // BASE_URL is "/" in dev and "/<repository>/" on GitHub Pages (vite build --base)
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomePage },
    // props: true passes :name to the page as a prop
    { path: '/pokemon/:name', component: PokemonPage, props: true },
    { path: '/equipe', component: TeamPage },
    // Any other address
    { path: '/:pathMatch(.*)*', component: NotFoundPage },
  ],
})
