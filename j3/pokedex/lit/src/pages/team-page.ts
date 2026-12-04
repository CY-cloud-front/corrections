import { LitElement, css, html } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { TeamController, teamSize, teamStore } from '../team-store.ts';
import { appUrl } from '../app-url.ts';
import { pageStyles } from './shared-styles.ts';
import '../pokemon-card.ts';

export class TeamPage extends LitElement {
  // Never read: the controller is only there to re-render when the team changes
  protected readonly team = new TeamController(this);

  render() {
    const team = teamStore.team;
    return html`
      <h1>Mon équipe (${team.length}/${teamSize})</h1>
      ${
        team.length === 0
          ? html`<p>
              Votre équipe est vide. Ajoutez des Pokémon depuis leur page,
              <a href=${appUrl('/')}>à partir de la liste</a>.
            </p>`
          : html`
              <ul class="grid">
                ${repeat(
                  team,
                  (pokemon) => pokemon.id,
                  (pokemon) => html`
                    <li class="member">
                      <pokemon-card .pokemon=${pokemon}></pokemon-card>
                      <button
                        class="remove"
                        type="button"
                        @click=${() => teamStore.remove(pokemon.id)}
                      >
                        Retirer
                      </button>
                    </li>
                  `,
                )}
              </ul>
            `
      }
    `;
  }

  static styles = [
    pageStyles,
    css`
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
        gap: 0.75rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .member {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }

      .remove {
        font: inherit;
        padding: 0;
        border: none;
        font-size: 0.85rem;
        text-decoration: underline;
        color: var(--muted);
        background: none;
        cursor: pointer;
      }
    `,
  ];
}

customElements.define('team-page', TeamPage);
