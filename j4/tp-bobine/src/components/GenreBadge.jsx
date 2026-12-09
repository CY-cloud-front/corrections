import { genreLabels } from '../data/labels.js'
import './GenreBadge.css'

export default function GenreBadge({ genre }) {
  return (
    <span className="genre-badge" data-genre={genre}>
      {genreLabels[genre]}
    </span>
  )
}
