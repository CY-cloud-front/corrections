import { Component, inject, input } from '@angular/core';
import { Pokemon, spriteUrl } from '../api';
import { TeamStore } from '../team-store';

@Component({
  selector: 'app-team-button',
  templateUrl: './team-button.html',
  styleUrl: './team-button.css',
})
export class TeamButton {
  readonly pokemon = input.required<Pokemon>();
  protected readonly teamStore = inject(TeamStore);

  protected add() {
    const { id, name } = this.pokemon();
    this.teamStore.add({ id, name, sprite: spriteUrl(id) });
  }
}
