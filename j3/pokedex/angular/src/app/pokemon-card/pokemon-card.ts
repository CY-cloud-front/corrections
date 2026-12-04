import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatNumber, PokemonSummary } from '../api';

@Component({
  selector: 'app-pokemon-card',
  imports: [RouterLink],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css',
})
export class PokemonCard {
  readonly pokemon = input.required<PokemonSummary>();
  protected readonly formatNumber = formatNumber;
}
