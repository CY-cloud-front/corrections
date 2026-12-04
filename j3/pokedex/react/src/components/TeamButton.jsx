import { spriteUrl } from '../api'
import { teamSize, useTeamStore } from '../stores/team'
import styles from './TeamButton.module.css'

export function TeamButton({ pokemon }) {
  // Each selector re-renders the component only when its value changes
  const team = useTeamStore((state) => state.team)
  const add = useTeamStore((state) => state.add)
  const remove = useTeamStore((state) => state.remove)

  const inTeam = team.some((member) => member.id === pokemon.id)

  if (inTeam) {
    return (
      <button className={styles.button} type="button" onClick={() => remove(pokemon.id)}>
        Retirer de l'équipe
      </button>
    )
  }

  const full = team.length >= teamSize
  return (
    <button
      className={styles.button}
      type="button"
      disabled={full}
      onClick={() => add({ id: pokemon.id, name: pokemon.name, sprite: spriteUrl(pokemon.id) })}
    >
      {full ? 'Équipe complète' : "Ajouter à l'équipe"}
    </button>
  )
}
