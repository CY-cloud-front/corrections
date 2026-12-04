import { Component, computed, resource, signal } from '@angular/core';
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
  protected readonly search = signal('');

  // Derived from the signals, never stored
  protected readonly visiblePokemons = computed(() =>
    (this.pokemons.value() ?? []).filter((pokemon) =>
      pokemon.name.includes(this.search().trim().toLowerCase()),
    ),
  );

  protected updateSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }
}
