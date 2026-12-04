import { create } from 'zustand'

export const teamSize = 6

// One store for the whole app: any component can read the team or change it
export const useTeamStore = create((set) => ({
  team: [],
  add: (pokemon) =>
    set((state) => {
      const full = state.team.length >= teamSize
      const inTeam = state.team.some((member) => member.id === pokemon.id)
      // Returning the same state changes nothing
      return full || inTeam ? state : { team: [...state.team, pokemon] }
    }),
  remove: (id) => set((state) => ({ team: state.team.filter((member) => member.id !== id) })),
}))
