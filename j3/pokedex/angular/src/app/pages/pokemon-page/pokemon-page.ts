import { Component, input, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { fetchPokemon, formatNumber, NotFoundError } from '../../api';
import { TeamButton } from '../../team-button/team-button';

@Component({
  selector: 'app-pokemon-page',
  imports: [RouterLink, TeamButton],
  templateUrl: './pokemon-page.html',
  styleUrl: './pokemon-page.css',
})
export class PokemonPage {
  // Filled by the router from :name
  readonly name = input.required<string>();

  // params is tracked: the loader runs again each time name changes,
  // and the answer of an older request is ignored
  protected readonly pokemon = resource({
    params: () => this.name(),
    loader: ({ params }) => fetchPokemon(params),
  });

  protected readonly formatNumber = formatNumber;

  protected isNotFound(error: unknown) {
    return error instanceof NotFoundError;
  }
}
