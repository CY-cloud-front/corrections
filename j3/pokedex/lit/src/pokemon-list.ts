import { LitElement, css, html } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { Task } from '@lit/task';
import { fetchPokemonList, type PokemonSummary } from './api.ts';
import './pokemon-card.ts';

export class PokemonList extends LitElement {
  static properties = {
    search: { state: true },
  };

  declare search: string;

  constructor() {
    super();
    this.search = '';
  }

  // A Task runs the function when the element is connected, then re-renders at each status
  private pokemons = new Task(this, {
    task: () => fetchPokemonList(),
    args: () => [],
  });

  render() {
    return this.pokemons.render({
      pending: () => html`<p role="status">Chargement…</p>`,
      error: () => html`
        <p role="alert">
          Impossible de charger les Pokémon.
          <!-- run() starts the task again -->
          <button class="retry" type="button" @click=${() => this.pokemons.run()}>Réessayer</button>
        </p>
      `,
      complete: (pokemons) => this.renderList(pokemons),
    });
  }

  private renderList(pokemons: PokemonSummary[]) {
    // Derived from the state on each render, never stored
    const visiblePokemons = pokemons.filter((pokemon) =>
      pokemon.name.includes(this.search.trim().toLowerCase()),
    );
    return html`
      <input
        class="search"
        type="search"
        aria-label="Rechercher un Pokémon"
        placeholder="Rechercher un Pokémon"
        .value=${this.search}
        @input=${(event: Event) => (this.search = (event.target as HTMLInputElement).value)}
      />
      ${
        visiblePokemons.length === 0
          ? html`<p>Aucun Pokémon ne correspond à cette recherche.</p>`
          : html`
              <ul class="grid">
                ${repeat(
                  visiblePokemons,
                  (pokemon) => pokemon.id,
                  (pokemon) => html`<li><pokemon-card .pokemon=${pokemon}></pokemon-card></li>`,
                )}
              </ul>
            `
      }
    `;
  }

  static styles = css`
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
      gap: 0.75rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .search {
      width: 20rem;
      max-width: 100%;
      margin-bottom: 1rem;
      padding: 0.4rem 0.6rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      font: inherit;
      background: var(--surface);
    }

    .retry {
      margin-left: 0.5rem;
      padding: 0.3rem 0.8rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      font: inherit;
      background: var(--surface);
      cursor: pointer;
    }
  `;
}

customElements.define('pokemon-list', PokemonList);
