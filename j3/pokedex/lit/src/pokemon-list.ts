import { LitElement, css, html } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import { Task } from '@lit/task';
import { fetchPokemonList } from './api.ts';
import './pokemon-card.ts';

export class PokemonList extends LitElement {
  // A Task runs the function when the element is connected, then re-renders at each status
  private pokemons = new Task(this, {
    task: () => fetchPokemonList(),
    args: () => [],
  });

  render() {
    return this.pokemons.render({
      pending: () => html`<p role="status">Chargement…</p>`,
      error: () => html`<p role="alert">Impossible de charger les Pokémon.</p>`,
      complete: (pokemons) => html`
        <ul class="grid">
          ${repeat(
            pokemons,
            (pokemon) => pokemon.id,
            (pokemon) => html`<li><pokemon-card .pokemon=${pokemon}></pokemon-card></li>`,
          )}
        </ul>
      `,
    });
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
  `;
}

customElements.define('pokemon-list', PokemonList);
