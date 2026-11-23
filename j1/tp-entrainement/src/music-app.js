// Exercise 5 · music-app, with Lit.
// The full app: it owns the data and passes it down to its children.

import { LitElement, html, css } from 'lit'
import './like-button.js'
import './playlist-header.js'
import './play-list.js'
import { formatDuration } from './format.js'

const TRACKS = [
  { id: 1, title: 'Bohemian Rhapsody', artist: 'Queen', duration: 354 },
  { id: 2, title: 'Billie Jean', artist: 'Michael Jackson', duration: 294 },
  { id: 3, title: 'Get Lucky', artist: 'Daft Punk', duration: 369 },
]

class MusicApp extends LitElement {
  static properties = {
    tracks: { state: true },
    currentId: { state: true },
    elapsed: { state: true },
  }

  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      max-width: 1100px;
      margin: 0 auto;
      background: #fff;
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(0, 0, 0, .08);
    }
    main { padding: 40px 48px; display: flex; flex-direction: column; gap: 40px; }
    footer {
      display: flex;
      align-items: center;
      gap: 24px;
      padding: 28px 48px;
      background: #1B1D23;
      color: #F6F4EF;
    }
    .label { font-size: 0.8em; letter-spacing: 2px; text-transform: uppercase; color: #BFC3CE; }
    .title { font-weight: 700; }
    .time { margin-left: auto; color: #F2A65A; font-weight: 700; font-variant-numeric: tabular-nums; }
  `

  constructor() {
    super()
    this.tracks = TRACKS
    this.currentId = null
    this.elapsed = 0
  }

  connectedCallback() {
    super.connectedCallback() // required: Lit sets up rendering here
    this.timer = setInterval(() => {
      if (this.currentId !== null) this.elapsed++
    }, 1000)
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    clearInterval(this.timer) // otherwise the timer keeps running for nothing
  }

  render() {
    const current = this.tracks.find((t) => t.id === this.currentId)
    return html`
      <main>
        <playlist-header name="Soirée code" author="Ada">
          <like-button count="128"></like-button>
        </playlist-header>
        <play-list
          .tracks=${this.tracks}
          .currentId=${this.currentId}
          @track-play=${this.onTrackPlay}
        ></play-list>
      </main>
      <footer>
        <span class="label">En cours</span>
        <span class="title">${current ? current.title : 'Rien pour l’instant'}</span>
        <span class="time">${current ? formatDuration(this.elapsed) : ''}</span>
      </footer>
    `
  }

  onTrackPlay(e) {
    // music-app decides: new track, timer back to 0.
    if (e.detail.id !== this.currentId) this.elapsed = 0
    this.currentId = e.detail.id
  }
}

customElements.define('music-app', MusicApp)
