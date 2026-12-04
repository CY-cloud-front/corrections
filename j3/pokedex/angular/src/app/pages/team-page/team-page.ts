import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PokemonCard } from '../../pokemon-card/pokemon-card';
import { TeamStore, teamSize } from '../../team-store';

@Component({
  selector: 'app-team-page',
  imports: [PokemonCard, RouterLink],
  templateUrl: './team-page.html',
  styleUrl: './team-page.css',
})
export class TeamPage {
  protected readonly teamStore = inject(TeamStore);
  protected readonly teamSize = teamSize;
}
