import { Link } from 'react-router'
import { formatNumber } from '../api'
import { useTeamStore } from '../stores/team'
import styles from './PokemonCard.module.css'

export function PokemonCard({ pokemon }) {
  // A boolean: the card re-renders only when it changes
  const inTeam = useTeamStore((state) => state.team.some((member) => member.id === pokemon.id))

  return (
    <Link className={styles.card} to={`/pokemon/${pokemon.name}`}>
      <img className={styles.sprite} src={pokemon.sprite} alt="" width="96" height="96" />
      <span className={styles.number}>{formatNumber(pokemon.id)}</span>
      <h2 className={styles.name}>{pokemon.name}</h2>
      {inTeam && <span className={styles.badge}>Dans l'équipe</span>}
    </Link>
  )
}
