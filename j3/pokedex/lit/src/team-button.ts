import { LitElement, css, html } from 'lit';
import { spriteUrl, type Pokemon } from './api.ts';
import { TeamController, teamStore } from './team-store.ts';

export class TeamButton extends LitElement {
  static properties = {
    pokemon: { attribute: false },
  };

  declare pokemon: Pokemon;

  // Never read: the controller is only there to re-render when the team changes
  protected readonly team = new TeamController(this);

  private add() {
    const { id, name } = this.pokemon;
    teamStore.add({ id, name, sprite: spriteUrl(id) });
  }

  render() {
    if (teamStore.has(this.pokemon.id)) {
      return html`
        <button class="button" type="button" @click=${() => teamStore.remove(this.pokemon.id)}>
          Retirer de l'équipe
        </button>
      `;
    }
    return html`
      <button class="button" type="button" ?disabled=${teamStore.isFull} @click=${this.add}>
        ${teamStore.isFull ? 'Équipe complète' : "Ajouter à l'équipe"}
      </button>
    `;
  }

  static styles = css`
    .button {
      font: inherit;
      margin-top: 1rem;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      color: #ffffff;
      background: var(--accent);
      cursor: pointer;
    }

    .button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;
}

customElements.define('team-button', TeamButton);
