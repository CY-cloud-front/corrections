import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { fetchPokemon, formatNumber, NotFoundError } from '../api'
import { TeamButton } from '../components/TeamButton'
import styles from './PokemonPage.module.css'

export function PokemonPage() {
  // The :name part of the address
  const { name } = useParams()
  // The answer is stored with the name it belongs to
  const [result, setResult] = useState({ name: null, pokemon: null, error: null })

  // Runs again each time name changes
  useEffect(() => {
    let ignore = false
    fetchPokemon(name)
      .then((pokemon) => {
        if (!ignore) setResult({ name, pokemon, error: null })
      })
      .catch((error) => {
        if (!ignore) setResult({ name, pokemon: null, error })
      })
    // An older request must not overwrite the Pokémon we now show
    return () => {
      ignore = true
    }
  }, [name])

  // Derived, not stored: an answer for another name means the new one is loading
  const loading = result.name !== name
  const { pokemon, error } = result

  return (
    <>
      <Link to="/">← Retour à la liste</Link>
      {loading ? (
        <p role="status">Chargement…</p>
      ) : error ? (
        <p role="alert">
          {error instanceof NotFoundError
            ? "Ce Pokémon n'existe pas."
            : 'Impossible de charger ce Pokémon.'}
        </p>
      ) : (
        <article className={styles.pokemon}>
          <img src={pokemon.artwork} alt="" width="240" height="240" />
          <div>
            <span className={styles.number}>{formatNumber(pokemon.id)}</span>
            <h1 className={styles.name}>{pokemon.name}</h1>
            <ul className={styles.types}>
              {pokemon.types.map((type) => (
                <li key={type} className={styles.type}>
                  {type}
                </li>
              ))}
            </ul>
            <TeamButton pokemon={pokemon} />
            <dl className={styles.sizes}>
              <dt>Taille</dt>
              <dd>{pokemon.height.toLocaleString('fr-FR')} m</dd>
              <dt>Poids</dt>
              <dd>{pokemon.weight.toLocaleString('fr-FR')} kg</dd>
            </dl>
            <h2>Statistiques</h2>
            <dl className={styles.stats}>
              {pokemon.stats.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                  {/* The bar width is computed in CSS from --value */}
                  <span className={styles.bar} style={{ '--value': stat.value }} />
                </div>
              ))}
            </dl>
          </div>
        </article>
      )}
    </>
  )
}
