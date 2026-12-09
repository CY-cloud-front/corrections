import { scoreLabels } from '../data/labels.js'
import './ScoreBar.css'

// Scores go up to 100: --value lets the CSS size the bar
export default function ScoreBar({ name, value }) {
  return (
    <div className="score-bar" style={{ '--value': value }}>
      <dt className="score-bar__label">{scoreLabels[name]}</dt>
      <dd className="score-bar__value">{value}</dd>
      <dd className="score-bar__track" aria-hidden="true">
        <span className="score-bar__fill"></span>
      </dd>
    </div>
  )
}
