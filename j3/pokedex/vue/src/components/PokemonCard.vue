<script setup>
import { formatNumber } from '../api'
import { useTeamStore } from '../stores/team'

defineProps({
  pokemon: { type: Object, required: true },
})

const teamStore = useTeamStore()
</script>

<template>
  <RouterLink class="card" :to="`/pokemon/${pokemon.name}`">
    <img class="sprite" :src="pokemon.sprite" alt="" width="96" height="96" />
    <span class="number">{{ formatNumber(pokemon.id) }}</span>
    <h2 class="name">{{ pokemon.name }}</h2>
    <span v-if="teamStore.has(pokemon.id)" class="badge">Dans l'équipe</span>
  </RouterLink>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  color: inherit;
  text-decoration: none;
  background: var(--surface);
}

.card:hover {
  border-color: var(--accent);
}

.sprite {
  image-rendering: pixelated;
}

.number {
  font-size: 0.8rem;
  color: var(--muted);
}

.name {
  margin: 0;
  font-size: 1rem;
  text-transform: capitalize;
}
.badge {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--accent);
}
</style>
