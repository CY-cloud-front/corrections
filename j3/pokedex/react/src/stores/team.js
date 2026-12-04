import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const teamSize = 6

// One store for the whole app: any component can read the team or change it.
// persist saves it in localStorage and reads it back when the page loads
export const useTeamStore = create(
  persist(
    (set) => ({
      team: [],
      add: (pokemon) =>
        set((state) => {
          const full = state.team.length >= teamSize
          const inTeam = state.team.some((member) => member.id === pokemon.id)
          // Returning the same state changes nothing
          return full || inTeam ? state : { team: [...state.team, pokemon] }
        }),
      remove: (id) => set((state) => ({ team: state.team.filter((member) => member.id !== id) })),
    }),
    { name: 'pokedex-team' },
  ),
)
