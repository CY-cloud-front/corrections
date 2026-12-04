import { Component, input } from '@angular/core';
import { formatNumber, PokemonSummary } from '../api';

@Component({
  selector: 'app-pokemon-card',
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css',
})
export class PokemonCard {
  readonly pokemon = input.required<PokemonSummary>();
  protected readonly formatNumber = formatNumber;
}
