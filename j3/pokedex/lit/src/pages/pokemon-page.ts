import { LitElement, css, html, nothing } from 'lit';
import { Task } from '@lit/task';
import { fetchPokemon, formatNumber, lastId, NotFoundError } from '../api.ts';
import { appUrl } from '../app-url.ts';
import { pageStyles } from './shared-styles.ts';
import '../team-button.ts';

export class PokemonPage extends LitElement {
  // A name, or a number for the previous and next links
  static properties = {
    name: { type: String },
  };

  declare name: string;

  // The task runs again each time args changes; only the latest answer is shown
  private pokemon = new Task(this, {
    task: async ([name]) => {
      const pokemon = await fetchPokemon(name);
      document.title = `${pokemon.frenchName} · Pokédex`;
      return pokemon;
    },
    args: () => [this.name],
  });

  private initialTitle = document.title;

  // Back to the title of index.html when leaving the page
  disconnectedCallback() {
    super.disconnectedCallback();
    document.title = this.initialTitle;
  }

  render() {
    return html`
      <a href=${appUrl('/')}>← Retour à la liste</a>
      ${this.pokemon.render({
        pending: () => html`<p role="status">Chargement…</p>`,
        error: (error) =>
          html`<p role="alert">
            ${
              error instanceof NotFoundError
                ? "Ce Pokémon n'existe pas."
                : 'Impossible de charger ce Pokémon.'
            }
          </p>`,
        complete: (pokemon) => html`
          <article class="pokemon">
            <img src=${pokemon.artwork} alt="" width="240" height="240" />
            <div>
              <span class="number">${formatNumber(pokemon.id)}</span>
              <h1 class="name">${pokemon.frenchName}</h1>
              <p class="description">${pokemon.description}</p>
              <ul class="types">
                ${pokemon.types.map((type) => html`<li class="type">${type}</li>`)}
              </ul>
              <team-button .pokemon=${pokemon}></team-button>
              <dl class="sizes">
                <dt>Taille</dt>
                <dd>${pokemon.height.toLocaleString('fr-FR')} m</dd>
                <dt>Poids</dt>
                <dd>${pokemon.weight.toLocaleString('fr-FR')} kg</dd>
              </dl>
              <h2>Statistiques</h2>
              <dl class="stats">
                ${pokemon.stats.map(
                  (stat) => html`
                    <div class="stat">
                      <dt>${stat.label}</dt>
                      <dd>${stat.value}</dd>
                      <!-- The bar width is computed in CSS from --value -->
                      <span class="bar" style="--value: ${stat.value}"></span>
                    </div>
                  `,
                )}
              </dl>
            </div>
          </article>
          <nav class="neighbors" aria-label="Pokémon voisins">
            ${
              pokemon.id > 1
                ? html`<a href=${appUrl(`/pokemon/${pokemon.id - 1}`)}
                    >← ${formatNumber(pokemon.id - 1)}</a
                  >`
                : nothing
            }
            ${
              pokemon.id < lastId
                ? html`<a class="next" href=${appUrl(`/pokemon/${pokemon.id + 1}`)}>
                    ${formatNumber(pokemon.id + 1)} →
                  </a>`
                : nothing
            }
          </nav>
        `,
      })}
    `;
  }

  static styles = [
    pageStyles,
    css`
      .pokemon {
        display: flex;
        flex-wrap: wrap;
        gap: 2rem;
        margin-top: 1rem;
      }

      .number {
        color: var(--muted);
      }

      .name {
        margin: 0 0 0.5rem;
        text-transform: capitalize;
      }

      .types {
        display: flex;
        gap: 0.5rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .type {
        padding: 0.1rem 0.6rem;
        border-radius: 999px;
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--surface);
        background: var(--accent);
      }

      .sizes {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 0.25rem 1rem;
      }

      .sizes dt,
      .stat dt {
        color: var(--muted);
      }

      .sizes dd,
      .stat dd {
        margin: 0;
      }

      .stats {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        width: 24rem;
        max-width: 100%;
      }

      .stat {
        display: grid;
        grid-template-columns: 7rem 2.5rem 1fr;
        align-items: center;
      }

      /* 255 is the highest base stat */
      .bar {
        width: calc(var(--value) / 255 * 100%);
        height: 0.5rem;
        border-radius: 999px;
        background: var(--accent);
      }

      .description {
        max-width: 32rem;
      }

      .neighbors {
        display: flex;
        max-width: 48rem;
        margin-top: 2rem;
      }

      .next {
        margin-left: auto;
      }
    `,
  ];
}

customElements.define('pokemon-page', PokemonPage);
