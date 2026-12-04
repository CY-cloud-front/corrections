import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const teamSize = 6

// One store for the whole app: any component can read the team or change it
export const useTeamStore = defineStore('team', () => {
  const team = ref([])
  const isFull = computed(() => team.value.length >= teamSize)

  function has(id) {
    return team.value.some((member) => member.id === id)
  }

  function add(pokemon) {
    if (isFull.value || has(pokemon.id)) return
    // Vue tracks changes inside the array: push is enough
    team.value.push(pokemon)
  }

  function remove(id) {
    team.value = team.value.filter((member) => member.id !== id)
  }

  return { team, isFull, has, add, remove }
})
