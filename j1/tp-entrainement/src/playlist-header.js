// Exercise 2 · playlist-header, native.
// Cover, "PLAYLIST", name and author. Whatever is placed between the tags
// (the like-button from exercise 1) shows next to the author.

const tpl = document.createElement('template')
tpl.innerHTML = `
  <style>
    :host { display: flex; gap: 32px; align-items: flex-end; }
    .cover {
      width: 150px;
      height: 150px;
      flex: none;
      border-radius: 16px;
      overflow: hidden;
      /* The gradient shows when there is no cover */
      background: linear-gradient(135deg, #F2A65A, #B4410F 60%, #3D1F6E);
    }
    img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .kicker {
      margin: 0;
      font-size: 0.85em;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #6B7080;
    }
    h1 { margin: 6px 0 10px; font-size: 3em; line-height: 1; }
    .meta { display: flex; align-items: center; gap: 20px; color: #4A4F5C; }
  </style>
  <div class="cover"><img alt=""></div>
  <div>
    <p class="kicker">Playlist</p>
    <h1></h1>
    <div class="meta">
      <span>Par <span class="author"></span></span>
      <slot></slot>
    </div>
  </div>
`

class PlaylistHeader extends HTMLElement {
  static observedAttributes = ['name', 'author', 'cover']

  constructor() {
    super()
    // The Shadow DOM is built only once.
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.append(tpl.content.cloneNode(true))
  }

  // Called on load for each attribute already present, then on every change:
  // only the matching element is updated.
  attributeChangedCallback(name, oldValue, value) {
    const root = this.shadowRoot
    if (name === 'name') {
      // textContent: a name like <img src=x onerror=alert(1)> shows as plain text.
      root.querySelector('h1').textContent = value ?? ''
    }
    if (name === 'author') {
      root.querySelector('.author').textContent = value ?? ''
    }
    if (name === 'cover') {
      const img = root.querySelector('img')
      img.hidden = !value
      if (value) img.src = value
      else img.removeAttribute('src')
    }
  }

  connectedCallback() {
    // Without a cover attribute, attributeChangedCallback is never called for it.
    if (!this.hasAttribute('cover')) this.shadowRoot.querySelector('img').hidden = true
  }
}

customElements.define('playlist-header', PlaylistHeader)
