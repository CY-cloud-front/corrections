<script setup>
import { spriteUrl } from '../api'
import { useTeamStore } from '../stores/team'

const props = defineProps({
  pokemon: { type: Object, required: true },
})

const teamStore = useTeamStore()

function add() {
  const { id, name } = props.pokemon
  teamStore.add({ id, name, sprite: spriteUrl(id) })
}
</script>

<template>
  <button
    v-if="teamStore.has(pokemon.id)"
    class="button"
    type="button"
    @click="teamStore.remove(pokemon.id)"
  >
    Retirer de l'équipe
  </button>
  <button v-else class="button" type="button" :disabled="teamStore.isFull" @click="add">
    {{ teamStore.isFull ? 'Équipe complète' : "Ajouter à l'équipe" }}
  </button>
</template>

<style scoped>
.button {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  color: #ffffff;
  background: var(--accent);
  cursor: pointer;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
