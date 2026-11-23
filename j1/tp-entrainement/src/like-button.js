// Exercise 1 · like-button, native.
// A "♡ 127" button that counts likes and notifies the page.

const tpl = document.createElement('template')
tpl.innerHTML = `
  <style>
    button {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 16px;
      border: 1.5px solid #DDD7CB;
      border-radius: 999px;
      background: #fff;
      font: inherit;
      color: #1B1D23;
      cursor: pointer;
    }
    .heart { color: #D6336C; }
  </style>
  <button type="button">
    <span class="heart">♡</span>
    <span class="count"></span>
  </button>
`

class LikeButton extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.append(tpl.content.cloneNode(true))
    this.liked = false
    this.shadowRoot.querySelector('button').addEventListener('click', () => this.toggle())
  }

  connectedCallback() {
    // getAttribute returns a string: without Number(), 127 + 1 would give "1271".
    this.count = Number(this.getAttribute('count')) || 0
    this.render()
  }

  toggle() {
    this.liked = !this.liked
    this.count += this.liked ? 1 : -1
    this.render()
    this.dispatchEvent(new CustomEvent('like', {
      detail: { count: this.count, liked: this.liked },
      bubbles: true, // so a parent (or document) receives it
      composed: true, // to get out of Shadow DOMs (exercises 2 and 5)
    }))
  }

  render() {
    this.shadowRoot.querySelector('.heart').textContent = this.liked ? '♥' : '♡'
    this.shadowRoot.querySelector('.count').textContent = this.count
  }
}

customElements.define('like-button', LikeButton)
