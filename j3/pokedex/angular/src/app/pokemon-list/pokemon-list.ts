import { Component, resource } from '@angular/core';
import { fetchPokemonList } from '../api';
import { PokemonCard } from '../pokemon-card/pokemon-card';

@Component({
  selector: 'app-pokemon-list',
  imports: [PokemonCard],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css',
})
export class PokemonList {
  // A resource runs the loader and exposes value(), isLoading() and error() as signals
  protected readonly pokemons = resource({ loader: () => fetchPokemonList() });
}
