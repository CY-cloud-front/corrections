import { formatNumber } from '../api'
import styles from './PokemonCard.module.css'

export function PokemonCard({ pokemon }) {
  return (
    <article className={styles.card}>
      <img className={styles.sprite} src={pokemon.sprite} alt="" width="96" height="96" />
      <span className={styles.number}>{formatNumber(pokemon.id)}</span>
      <h2 className={styles.name}>{pokemon.name}</h2>
    </article>
  )
}
