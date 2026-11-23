// Exercise 3 · track-item, with Lit.
// In JavaScript: static properties (no decorators),
// and default values in the constructor (no class fields).

import { LitElement, html, css } from 'lit'
import { formatDuration } from './format.js'

class TrackItem extends LitElement {
  static properties = {
    trackId: { type: Number, attribute: 'track-id' },
    artist: { type: String },
    duration: { type: Number },
    // reflect: the tag becomes <track-item playing>, which CSS can target.
    playing: { type: Boolean, reflect: true },
  }

  static styles = css`
    :host {
      display: block;
      border-top: 1px solid #F0ECE4;
      cursor: pointer;
    }
    :host([playing]) { background: var(--track-playing-bg, #FBEFE6); }
    :host([playing]) .title { color: #B4410F; }
    .row {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 14px 18px;
    }
    .text { flex: 1; display: flex; flex-direction: column; }
    .title { font-weight: 600; }
    .artist { font-size: 0.85em; color: #6B7080; }
    .duration { color: #6B7080; font-variant-numeric: tabular-nums; }
  `

  constructor() {
    super()
    this.trackId = 0
    this.artist = ''
    this.duration = 0
    this.playing = false
  }

  render() {
    return html`
      <div class="row" @click=${this.play}>
        <span class="text">
          <span class="title"><slot></slot></span>
          <span class="artist">${this.artist}</span>
        </span>
        <span class="duration">${formatDuration(this.duration)}</span>
      </div>
    `
  }

  play() {
    // The track does not highlight itself: the playlist decides.
    this.dispatchEvent(new CustomEvent('track-play', {
      detail: { id: this.trackId },
      bubbles: true,
      composed: true,
    }))
  }
}

customElements.define('track-item', TrackItem)
