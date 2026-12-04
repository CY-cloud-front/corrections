import { LitElement, html } from 'lit';
import { pageStyles } from './shared-styles.ts';

export class NotFoundPage extends LitElement {
  render() {
    return html`
      <h1>Page introuvable</h1>
      <p>Cette adresse ne correspond à aucune page. <a href="/">Retour à la liste</a></p>
    `;
  }

  static styles = pageStyles;
}

customElements.define('not-found-page', NotFoundPage);
