// Solution of the exercise, Lit version.
// In JavaScript: static properties (no decorators),
// and default values in the constructor (no class fields).

import { LitElement, html, css } from 'lit'

class MessageInputLit extends LitElement {
  static properties = {
    placeholder: { type: String },
    maxLength: { type: Number, attribute: 'max-length' },
    text: { state: true },
  }

  static styles = css`
    :host { display: flex; flex-direction: column; gap: 4px; font: inherit; }
    .row { display: flex; gap: 8px; }
    input { flex: 1; font: inherit; padding: 6px 10px; }
    button { font: inherit; padding: 6px 14px; }
    .counter { color: #4A4F5C; }
    .counter.low { color: #B4410F; }
  `

  constructor() {
    super()
    this.placeholder = ''
    this.maxLength = 500
    this.text = ''
  }

  render() {
    const left = this.maxLength - this.text.length // derived state
    return html`
      <div class="row">
        <input
          type="text"
          aria-label="Message"
          .value=${this.text}
          placeholder=${this.placeholder}
          maxlength=${this.maxLength}
          @input=${(e) => (this.text = e.target.value)}
          @keydown=${(e) => e.key === 'Enter' && this.send()}
        >
        <button type="button" ?disabled=${this.text.trim() === ''} @click=${this.send}>
          Envoyer
        </button>
      </div>
      <small class="counter ${left < 20 ? 'low' : ''}">${left} caractères restants</small>
    `
  }

  send() {
    if (this.text.trim() === '') return
    this.dispatchEvent(new CustomEvent('message-send', {
      detail: { text: this.text },
      bubbles: true,
      composed: true,
    }))
    this.text = ''
  }
}

if (!customElements.get('message-input-lit')) {
  customElements.define('message-input-lit', MessageInputLit)
}
