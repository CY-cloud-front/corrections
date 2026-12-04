import { LitElement, css, html } from 'lit';
import { Router } from '@lit-labs/router';
import './pages/home-page.ts';
import './pages/pokemon-page.ts';
import './pages/not-found-page.ts';

export class PokedexApp extends LitElement {
  // The Router also catches clicks on <a> to change page without reloading
  private router = new Router(
    this,
    [
      { path: '/', render: () => html`<home-page></home-page>` },
      {
        path: '/pokemon/:name',
        render: ({ name }) => html`<pokemon-page .name=${name}></pokemon-page>`,
      },
    ],
    // Any other address
    { fallback: { render: () => html`<not-found-page></not-found-page>` } },
  );

  render() {
    return html`
      <header class="header">
        <a class="brand" href="/">Pokédex</a>
      </header>
      <!-- The page of the current route is shown here -->
      <main>${this.router.outlet()}</main>
    `;
  }

  // Global styles stop at the shadow DOM, only CSS variables go through
  static styles = css`
    :host {
      display: block;
    }

    .header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border);
    }

    .brand {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--accent);
      text-decoration: none;
    }
  `;
}

customElements.define('pokedex-app', PokedexApp);
