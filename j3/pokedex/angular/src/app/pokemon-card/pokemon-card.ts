import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { formatNumber, PokemonSummary } from '../api';
import { TeamStore } from '../team-store';

@Component({
  selector: 'app-pokemon-card',
  imports: [RouterLink],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css',
})
export class PokemonCard {
  readonly pokemon = input.required<PokemonSummary>();
  protected readonly formatNumber = formatNumber;
  protected readonly teamStore = inject(TeamStore);
}
