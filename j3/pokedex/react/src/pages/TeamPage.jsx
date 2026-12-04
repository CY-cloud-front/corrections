import { Link } from 'react-router'
import { PokemonCard } from '../components/PokemonCard'
import { teamSize, useTeamStore } from '../stores/team'
import styles from './TeamPage.module.css'

export function TeamPage() {
  const team = useTeamStore((state) => state.team)
  const remove = useTeamStore((state) => state.remove)

  return (
    <>
      <h1>
        Mon équipe ({team.length}/{teamSize})
      </h1>
      {team.length === 0 ? (
        <p>
          Votre équipe est vide. Ajoutez des Pokémon depuis leur page,{' '}
          <Link to="/">à partir de la liste</Link>.
        </p>
      ) : (
        <ul className={styles.grid}>
          {team.map((pokemon) => (
            <li key={pokemon.id} className={styles.member}>
              <PokemonCard pokemon={pokemon} />
              <button className={styles.remove} type="button" onClick={() => remove(pokemon.id)}>
                Retirer
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
