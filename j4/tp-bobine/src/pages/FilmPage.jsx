import { formatDuration, imageUrl } from '../data/format.js'
import GenreBadge from '../components/GenreBadge.jsx'
import ScoreBar from '../components/ScoreBar.jsx'
import './FilmPage.css'

export default function FilmPage({ film, previous, next, selected, selectionFull, onAdd, onRemove }) {
  return (
    <article className="film-page" data-genre={film.genres[0]}>
      <figure className="film-page__figure">
        <img
          className="film-page__image"
          src={imageUrl(film.id, 480)}
          srcSet={`${imageUrl(film.id, 240)} 240w, ${imageUrl(film.id, 480)} 480w`}
          sizes="(min-width: 40rem) 20rem, 15rem"
          alt={`Affiche du film ${film.title}`}
          width="480"
          height="720"
        />
      </figure>

      <div className="film-page__info">
        <p className="film-page__year">{film.year}</p>
        <h1 className="film-page__title">{film.title}</h1>
        <p className="film-page__director">Un film de {film.director}</p>
        <p className="film-page__genres">
          {film.genres.map((genre) => (
            <GenreBadge key={genre} genre={genre} />
          ))}
        </p>
        <p className="film-page__synopsis" lang="en">
          {film.synopsis}
        </p>

        <dl className="film-page__facts">
          <div>
            <dt>Sortie</dt>
            <dd>{film.year}</dd>
          </div>
          <div>
            <dt>Durée</dt>
            <dd>{formatDuration(film.duration)}</dd>
          </div>
        </dl>

        {selected ? (
          <button type="button" className="button button--secondary" onClick={onRemove}>
            Retirer de ma sélection
          </button>
        ) : (
          <button type="button" className="button" onClick={onAdd} disabled={selectionFull}>
            {selectionFull ? 'Sélection complète' : 'Ajouter à ma sélection'}
          </button>
        )}
      </div>

      <section className="film-page__scores">
        <h2 className="film-page__subtitle">La note des critiques</h2>
        <dl className="scores">
          {Object.entries(film.scores).map(([name, value]) => (
            <ScoreBar key={name} name={name} value={value} />
          ))}
        </dl>
      </section>

      <nav className="film-page__nav" aria-label="Films voisins">
        {previous && (
          <a className="film-page__nav-link film-page__nav-link--previous" href={`#/film/${previous.id}`}>
            ← {previous.title}
          </a>
        )}
        {next && (
          <a className="film-page__nav-link film-page__nav-link--next" href={`#/film/${next.id}`}>
            {next.title} →
          </a>
        )}
      </nav>
    </article>
  )
}
