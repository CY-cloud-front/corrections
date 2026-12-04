import { LitElement, css, html } from 'lit';
import './pokemon-list.ts';

export class PokedexApp extends LitElement {
  render() {
    return html`
      <h1>Pokédex</h1>
      <pokemon-list></pokemon-list>
    `;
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
