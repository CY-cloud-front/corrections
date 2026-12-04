import { Component, effect, inject, input, resource } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { fetchPokemon, formatNumber, lastId, NotFoundError } from '../../api';
import { TeamButton } from '../../team-button/team-button';

@Component({
  selector: 'app-pokemon-page',
  imports: [RouterLink, TeamButton],
  templateUrl: './pokemon-page.html',
  styleUrl: './pokemon-page.css',
})
export class PokemonPage {
  // Filled by the router from :name: a name, or a number for the previous and next links
  readonly name = input.required<string>();

  // params is tracked: the loader runs again each time name changes,
  // and the answer of an older request is ignored
  protected readonly pokemon = resource({
    params: () => this.name(),
    loader: ({ params }) => fetchPokemon(params),
  });

  protected readonly formatNumber = formatNumber;
  protected readonly lastId = lastId;

  private readonly title = inject(Title);

  // Runs again each time the loaded Pokémon changes
  private readonly updateTitle = effect(() => {
    const pokemon = this.pokemon.value();
    if (pokemon) this.title.setTitle(`${pokemon.frenchName} · Pokédex`);
  });

  protected isNotFound(error: unknown) {
    return error instanceof NotFoundError;
  }
}
