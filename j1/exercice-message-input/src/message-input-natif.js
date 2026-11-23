// Solution of the exercise, native version (no library).
// The Shadow DOM is created only once: never redo innerHTML
// on every keystroke, or the input would be recreated and lose focus.

const template = document.createElement('template')
template.innerHTML = `
  <style>
    :host { display: flex; flex-direction: column; gap: 4px; font: inherit; }
    .row { display: flex; gap: 8px; }
    input { flex: 1; font: inherit; padding: 6px 10px; }
    button { font: inherit; padding: 6px 14px; }
    .counter { color: #4A4F5C; }
    .counter.low { color: #B4410F; }
  </style>
  <div class="row">
    <input type="text" aria-label="Message">
    <button type="button">Envoyer</button>
  </div>
  <small class="counter"></small>
`

class MessageInputNatif extends HTMLElement {
  static observedAttributes = ['placeholder', 'max-length']

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.append(template.content.cloneNode(true))

    // References to the elements, looked up only once
    this.input = this.shadowRoot.querySelector('input')
    this.button = this.shadowRoot.querySelector('button')
    this.counter = this.shadowRoot.querySelector('.counter')

    // Internal state
    this.text = ''

    this.input.addEventListener('input', () => {
      this.text = this.input.value
      this.refresh()
    })
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.send()
    })
    this.button.addEventListener('click', () => this.send())
  }

  // Prop: the attribute is a string, convert it to a number
  get maxLength() {
    return Number(this.getAttribute('max-length')) || 500
  }

  attributeChangedCallback() {
    this.input.placeholder = this.getAttribute('placeholder') ?? ''
    this.input.maxLength = this.maxLength
    this.refresh()
  }

  connectedCallback() {
    this.refresh()
  }

  // Only update what depends on the state
  refresh() {
    const left = this.maxLength - this.text.length // derived state
    this.counter.textContent = `${left} caractères restants`
    this.counter.classList.toggle('low', left < 20)
    this.button.disabled = this.text.trim() === ''
  }

  send() {
    if (this.text.trim() === '') return
    this.dispatchEvent(new CustomEvent('message-send', {
      detail: { text: this.text },
      bubbles: true,
      composed: true,
    }))
    this.text = ''
    this.input.value = ''
    this.refresh()
  }
}

if (!customElements.get('message-input-natif')) {
  customElements.define('message-input-natif', MessageInputNatif)
}
