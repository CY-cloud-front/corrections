import { useState } from 'react'
import FilmCard from '../components/FilmCard.jsx'
import './ListPage.css'

export default function ListPage({ films }) {
  const [search, setSearch] = useState('')
  const visible = films.filter((film) =>
    film.title.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <section className="list-page">
      <div className="list-page__head">
        <h1 className="list-page__title">Les {films.length} films du studio Ghibli</h1>
        <label className="search">
          <span className="search__label">Rechercher</span>
          <input
            className="search__input"
            type="search"
            placeholder="Totoro"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      </div>
      {visible.length === 0 ? (
        <p className="list-page__empty">Aucun film ne correspond à « {search} ».</p>
      ) : (
        <ul className="film-grid">
          {visible.map((film) => (
            <li key={film.id}>
              <FilmCard film={film} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
