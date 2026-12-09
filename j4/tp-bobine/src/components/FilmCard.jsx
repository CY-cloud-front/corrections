import { imageUrl } from '../data/format.js'
import GenreBadge from './GenreBadge.jsx'
import styles from './FilmCard.module.css'

export default function FilmCard({ film, children }) {
  return (
    <article className={styles.card} data-genre={film.genres[0]}>
      <img
        className={styles.image}
        src={imageUrl(film.id, 240)}
        alt=""
        width="240"
        height="360"
        loading="lazy"
      />
      <div className={styles.body}>
        <p className={styles.year}>{film.year}</p>
        <h2 className={styles.title}>
          <a className={styles.link} href={`#/film/${film.id}`}>
            {film.title}
          </a>
        </h2>
        <p className={styles.genres}>
          {film.genres.map((genre) => (
            <GenreBadge key={genre} genre={genre} />
          ))}
        </p>
        {children}
      </div>
    </article>
  )
}
