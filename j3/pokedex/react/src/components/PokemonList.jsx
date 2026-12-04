import { useEffect, useState } from 'react'
import { fetchPokemonList } from '../api'
import { PokemonCard } from './PokemonCard'
import styles from './PokemonList.module.css'

export function PokemonList() {
  const [pokemons, setPokemons] = useState([])
  // 'loading', 'error' or 'success'
  const [status, setStatus] = useState('loading')
  // Changing it runs the effect again
  const [attempt, setAttempt] = useState(0)
  const [search, setSearch] = useState('')

  // Runs after the first render, then each time attempt changes
  useEffect(() => {
    let ignore = false
    fetchPokemonList()
      .then((list) => {
        if (ignore) return
        setPokemons(list)
        setStatus('success')
      })
      .catch(() => {
        if (!ignore) setStatus('error')
      })
    // Called if the component is removed before the answer arrives
    return () => {
      ignore = true
    }
  }, [attempt])

  function retry() {
    setStatus('loading')
    setAttempt(attempt + 1)
  }

  if (status === 'loading') return <p role="status">Chargement…</p>
  if (status === 'error') {
    return (
      <p role="alert">
        Impossible de charger les Pokémon.
        <button className={styles.retry} type="button" onClick={retry}>
          Réessayer
        </button>
      </p>
    )
  }

  // Derived from the state on each render, never stored
  const visiblePokemons = pokemons.filter((pokemon) =>
    pokemon.name.includes(search.trim().toLowerCase()),
  )

  return (
    <>
      <input
        className={styles.search}
        type="search"
        aria-label="Rechercher un Pokémon"
        placeholder="Rechercher un Pokémon"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      {visiblePokemons.length === 0 ? (
        <p>Aucun Pokémon ne correspond à cette recherche.</p>
      ) : (
        <ul className={styles.grid}>
          {visiblePokemons.map((pokemon) => (
            <li key={pokemon.id}>
              <PokemonCard pokemon={pokemon} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
