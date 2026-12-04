import { Component } from '@angular/core';
import { PokemonList } from '../../pokemon-list/pokemon-list';

@Component({
  selector: 'app-home-page',
  imports: [PokemonList],
  template: `
    <h1>Les 151 premiers Pokémon</h1>
    <app-pokemon-list />
  `,
})
export class HomePage {}
