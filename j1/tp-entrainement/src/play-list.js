// Exercise 4 · play-list, with Lit.
// One track-item per track, a summary on top, and only one track playing.

import { LitElement, html, css } from 'lit'
import './track-item.js'

class PlayList extends LitElement {
  static properties = {
    tracks: { type: Array },
    // A property (not a state): in exercise 5, music-app sets it.
    currentId: { type: Number, attribute: 'current-id' },
  }

  static styles = css`
    :host { display: block; }
    .summary { margin: 0 0 10px; padding: 0 18px; color: #6B7080; }
    .empty { padding: 24px 18px; color: #6B7080; }
  `

  constructor() {
    super()
    this.tracks = []
    this.currentId = null
  }

  render() {
    if (this.tracks.length === 0) {
      return html`<p class="empty">Playlist vide</p>`
    }
    // Derived state: computed on every render, never stored.
    const total = this.tracks.reduce((sum, t) => sum + t.duration, 0)
    const minutes = Math.round(total / 60)
    const count = this.tracks.length
    return html`
      <p class="summary">${count} morceau${count > 1 ? 'x' : ''} · ${minutes} min</p>
      <div @track-play=${this.onTrackPlay}>
        ${this.tracks.map((t) => html`
          <track-item
            track-id=${t.id}
            artist=${t.artist}
            duration=${t.duration}
            ?playing=${t.id === this.currentId}
          >${t.title}</track-item>
        `)}
      </div>
    `
  }

  onTrackPlay(e) {
    // Exercise 4: the playlist picks the current track.
    // The event keeps bubbling up: in exercise 5, music-app receives it too.
    this.currentId = e.detail.id
  }
}

customElements.define('play-list', PlayList)
