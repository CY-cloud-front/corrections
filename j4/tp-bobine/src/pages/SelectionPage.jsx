import FilmCard from '../components/FilmCard.jsx'
import './SelectionPage.css'

export default function SelectionPage({ films, size, onRemove }) {
  return (
    <section className="selection-page">
      <h1 className="selection-page__title">
        Ma sélection ({films.length}/{size})
      </h1>
      {films.length === 0 ? (
        <p className="selection-page__empty">
          Votre sélection est vide. <a href="#/">Choisissez des films dans le catalogue.</a>
        </p>
      ) : (
        <ul className="selection-grid">
          {films.map((film) => (
            <li key={film.id}>
              <FilmCard film={film}>
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => onRemove(film.id)}
                >
                  Retirer
                </button>
              </FilmCard>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
