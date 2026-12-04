import { LitElement, css, html } from 'lit';
import { formatNumber, type PokemonSummary } from './api.ts';
import { appUrl } from './app-url.ts';

export class PokemonCard extends LitElement {
  static properties = {
    pokemon: { attribute: false },
  };

  declare pokemon: PokemonSummary;

  render() {
    return html`
      <a class="card" href=${appUrl(`/pokemon/${this.pokemon.name}`)}>
        <img class="sprite" src=${this.pokemon.sprite} alt="" width="96" height="96" />
        <span class="number">${formatNumber(this.pokemon.id)}</span>
        <h2 class="name">${this.pokemon.name}</h2>
      </a>
    `;
  }

  static styles = css`
    .card {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 12px;
      color: inherit;
      text-decoration: none;
      background: var(--surface);
    }

    .card:hover {
      border-color: var(--accent);
    }

    .sprite {
      image-rendering: pixelated;
    }

    .number {
      font-size: 0.8rem;
      color: var(--muted);
    }

    .name {
      margin: 0;
      font-size: 1rem;
      text-transform: capitalize;
    }
  `;
}

customElements.define('pokemon-card', PokemonCard);
