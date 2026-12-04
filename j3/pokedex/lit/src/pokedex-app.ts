import { LitElement, css, html } from 'lit';
import { Router } from '@lit-labs/router';
import { appUrl } from './app-url.ts';
import './pages/home-page.ts';
import './pages/pokemon-page.ts';
import './pages/not-found-page.ts';
import './pages/team-page.ts';
import { TeamController, teamSize, teamStore } from './team-store.ts';

// Set by the deployment workflow, missing with npm run dev
const commit = import.meta.env.VITE_COMMIT;

export class PokedexApp extends LitElement {
  // The Router also catches clicks on <a> to change page without reloading
  private router = new Router(
    this,
    [
      { path: appUrl('/'), render: () => html`<home-page></home-page>` },
      {
        path: appUrl('/pokemon/:name'),
        render: ({ name }) => html`<pokemon-page .name=${name}></pokemon-page>`,
      },
      { path: appUrl('/equipe'), render: () => html`<team-page></team-page>` },
    ],
    // Any other address
    { fallback: { render: () => html`<not-found-page></not-found-page>` } },
  );

  // Never read: the controller is only there to re-render when the team changes
  protected readonly team = new TeamController(this);

  render() {
    return html`
      <header class="header">
        <a class="brand" href=${appUrl('/')}>Pokédex</a>
        <a class="nav-link" href=${appUrl('/equipe')}
          >Mon équipe (${teamStore.team.length}/${teamSize})</a
        >
      </header>
      <!-- The page of the current route is shown here -->
      <main>${this.router.outlet()}</main>
      <footer class="footer">
        ${commit ? `Version ${commit.slice(0, 7)}` : 'Version de développement'}
      </footer>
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

    .nav-link {
      font-weight: 600;
      color: var(--accent);
      text-decoration: none;
    }

    .footer {
      margin-top: 3rem;
      font-size: 0.8rem;
      color: var(--muted);
    }
  `;
}

customElements.define('pokedex-app', PokedexApp);
