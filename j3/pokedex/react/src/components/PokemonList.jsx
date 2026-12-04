import { useEffect, useState } from 'react'
import { fetchPokemonList } from '../api'
import { PokemonCard } from './PokemonCard'
import styles from './PokemonList.module.css'

export function PokemonList() {
  const [pokemons, setPokemons] = useState([])
  // 'loading', 'error' or 'success'
  const [status, setStatus] = useState('loading')

  // Runs once, after the first render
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
  }, [])

  if (status === 'loading') return <p role="status">Chargement…</p>
  if (status === 'error') return <p role="alert">Impossible de charger les Pokémon.</p>

  return (
    <ul className={styles.grid}>
      {pokemons.map((pokemon) => (
        <li key={pokemon.id}>
          <PokemonCard pokemon={pokemon} />
        </li>
      ))}
    </ul>
  )
}
