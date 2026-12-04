<script setup>
import { computed, onMounted, ref } from 'vue'
import { fetchPokemonList } from '../api'
import PokemonCard from './PokemonCard.vue'

const pokemons = ref([])
// 'loading', 'error' or 'success'
const status = ref('loading')

const search = ref('')

// Recomputed only when pokemons or search change
const visiblePokemons = computed(() =>
  pokemons.value.filter((pokemon) => pokemon.name.includes(search.value.trim().toLowerCase())),
)

// Called on mount, and again by the Réessayer button
async function load() {
  status.value = 'loading'
  try {
    pokemons.value = await fetchPokemonList()
    status.value = 'success'
  } catch {
    status.value = 'error'
  }
}

onMounted(load)
</script>

<template>
  <p v-if="status === 'loading'" role="status">Chargement…</p>
  <p v-else-if="status === 'error'" role="alert">
    Impossible de charger les Pokémon.
    <button class="retry" type="button" @click="load">Réessayer</button>
  </p>
  <template v-else>
    <input
      v-model="search"
      class="search"
      type="search"
      aria-label="Rechercher un Pokémon"
      placeholder="Rechercher un Pokémon"
    />
    <p v-if="visiblePokemons.length === 0">Aucun Pokémon ne correspond à cette recherche.</p>
    <ul v-else class="grid">
      <li v-for="pokemon in visiblePokemons" :key="pokemon.id">
        <PokemonCard :pokemon="pokemon" />
      </li>
    </ul>
  </template>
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

.search {
  width: 20rem;
  max-width: 100%;
  margin-bottom: 1rem;
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font: inherit;
  background: var(--surface);
}

.retry {
  margin-left: 0.5rem;
  padding: 0.3rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font: inherit;
  background: var(--surface);
  cursor: pointer;
}
</style>
