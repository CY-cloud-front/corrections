<script setup>
import { onMounted, ref } from 'vue'
import { fetchPokemonList } from '../api'
import PokemonCard from './PokemonCard.vue'

const pokemons = ref([])
// 'loading', 'error' or 'success'
const status = ref('loading')

onMounted(async () => {
  try {
    pokemons.value = await fetchPokemonList()
    status.value = 'success'
  } catch {
    status.value = 'error'
  }
})
</script>

<template>
  <p v-if="status === 'loading'" role="status">Chargement…</p>
  <p v-else-if="status === 'error'" role="alert">Impossible de charger les Pokémon.</p>
  <ul v-else class="grid">
    <li v-for="pokemon in pokemons" :key="pokemon.id">
      <PokemonCard :pokemon="pokemon" />
    </li>
  </ul>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
