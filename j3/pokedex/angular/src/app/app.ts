import { Component } from '@angular/core';
import { PokemonList } from './pokemon-list/pokemon-list';

@Component({
  selector: 'app-root',
  imports: [PokemonList],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
