import { Link, Route, Routes } from 'react-router'
import { HomePage } from './pages/HomePage'
import { PokemonPage } from './pages/PokemonPage'
import { NotFoundPage } from './pages/NotFoundPage'
import styles from './App.module.css'

function App() {
  return (
    <>
      <header className={styles.header}>
        <Link className={styles.brand} to="/">
          Pokédex
        </Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pokemon/:name" element={<PokemonPage />} />
          {/* Any other address */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}

export default App
