import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

export const teamSize = 6

const storageKey = 'pokedex-team'

// The saved team if there is one, an empty team otherwise
function loadTeam() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? []
  } catch {
    return []
  }
}

// One store for the whole app: any component can read the team or change it
export const useTeamStore = defineStore('team', () => {
  const team = ref(loadTeam())
  // deep: also runs when push changes the array without replacing it
  watch(team, (value) => localStorage.setItem(storageKey, JSON.stringify(value)), { deep: true })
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
