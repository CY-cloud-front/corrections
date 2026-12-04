<script setup>
import PokemonCard from '../components/PokemonCard.vue'
import { teamSize, useTeamStore } from '../stores/team'

const teamStore = useTeamStore()
</script>

<template>
  <h1>Mon équipe ({{ teamStore.team.length }}/{{ teamSize }})</h1>
  <p v-if="teamStore.team.length === 0">
    Votre équipe est vide. Ajoutez des Pokémon depuis leur page,
    <RouterLink to="/">à partir de la liste</RouterLink>.
  </p>
  <ul v-else class="grid">
    <li v-for="pokemon in teamStore.team" :key="pokemon.id" class="member">
      <PokemonCard :pokemon="pokemon" />
      <button class="remove" type="button" @click="teamStore.remove(pokemon.id)">Retirer</button>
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

.member {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.remove {
  padding: 0;
  border: none;
  font-size: 0.85rem;
  text-decoration: underline;
  color: var(--muted);
  background: none;
  cursor: pointer;
}
</style>
