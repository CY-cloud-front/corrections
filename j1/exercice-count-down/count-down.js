// Solution of the count-down exercise (day 1, afternoon)
const tpl = document.createElement('template')
tpl.innerHTML = `
  <style>
    :host { color: var(--countdown-color, #1B1D23); font-weight: 700; }
  </style>
  <slot></slot> <span></span>`

class CountDown extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.append(tpl.content.cloneNode(true))
  }

  connectedCallback() {
    // getAttribute returns a string: convert it to a number
    this.n = Number(this.getAttribute('from')) || 10
    this.render()
    this.timer = setInterval(() => this.step(), 1000)
  }

  disconnectedCallback() {
    clearInterval(this.timer)
  }

  step() {
    this.n--
    this.render()
    if (this.n > 0) return
    clearInterval(this.timer)
    this.dispatchEvent(new CustomEvent('done', { bubbles: true, composed: true }))
  }

  render() {
    this.shadowRoot.querySelector('span').textContent = this.n
  }
}

customElements.define('count-down', CountDown)
