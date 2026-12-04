import { Link } from 'react-router'
import { formatNumber } from '../api'
import styles from './PokemonCard.module.css'

export function PokemonCard({ pokemon }) {
  return (
    <Link className={styles.card} to={`/pokemon/${pokemon.name}`}>
      <img className={styles.sprite} src={pokemon.sprite} alt="" width="96" height="96" />
      <span className={styles.number}>{formatNumber(pokemon.id)}</span>
      <h2 className={styles.name}>{pokemon.name}</h2>
    </Link>
  )
}
