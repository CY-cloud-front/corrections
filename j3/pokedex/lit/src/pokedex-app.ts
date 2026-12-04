import { LitElement, css, html } from 'lit';

// Variables starting with VITE_ are read from .env at build time
console.log(import.meta.env.VITE_API_URL);

export class PokedexApp extends LitElement {
  render() {
    return html`<h1>Pokédex</h1>`;
  }

  // Global styles stop at the shadow DOM, only CSS variables go through
  static styles = css`
    :host {
      display: block;
    }

    h1 {
      margin: 0 0 1.5rem;
    }
  `;
}

customElements.define('pokedex-app', PokedexApp);
