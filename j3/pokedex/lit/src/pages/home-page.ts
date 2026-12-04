import { LitElement, html } from 'lit';
import { pageStyles } from './shared-styles.ts';
import '../pokemon-list.ts';

export class HomePage extends LitElement {
  render() {
    return html`
      <h1>Les 151 premiers Pokémon</h1>
      <pokemon-list></pokemon-list>
    `;
  }

  static styles = pageStyles;
}

customElements.define('home-page', HomePage);
