import { Link, NavLink, Route, Routes } from 'react-router'
import { HomePage } from './pages/HomePage'
import { PokemonPage } from './pages/PokemonPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { TeamPage } from './pages/TeamPage'
import { teamSize, useTeamStore } from './stores/team'
import styles from './App.module.css'

// Set by the deployment workflow, missing with npm run dev
const commit = import.meta.env.VITE_COMMIT

function App() {
  const teamCount = useTeamStore((state) => state.team.length)

  return (
    <>
      <header className={styles.header}>
        <Link className={styles.brand} to="/">
          Pokédex
        </Link>
        {/* NavLink adds the "active" class when its route is the current one */}
        <NavLink className={styles.navLink} to="/equipe">
          Mon équipe ({teamCount}/{teamSize})
        </NavLink>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pokemon/:name" element={<PokemonPage />} />
          <Route path="/equipe" element={<TeamPage />} />
          {/* Any other address */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className={styles.footer}>
        {commit ? `Version ${commit.slice(0, 7)}` : 'Version de développement'}
      </footer>
    </>
  )
}

export default App
