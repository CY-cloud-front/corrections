import { computed, Injectable, signal } from '@angular/core';
import { PokemonSummary } from './api';

export const teamSize = 6;

// providedIn: 'root' makes one instance for the whole app: every component shares the team
@Injectable({ providedIn: 'root' })
export class TeamStore {
  // Private and writable inside, read-only outside
  private readonly members = signal<PokemonSummary[]>([]);
  readonly team = this.members.asReadonly();
  readonly isFull = computed(() => this.members().length >= teamSize);

  has(id: number) {
    return this.members().some((member) => member.id === id);
  }

  add(pokemon: PokemonSummary) {
    if (this.isFull() || this.has(pokemon.id)) return;
    this.members.update((team) => [...team, pokemon]);
  }

  remove(id: number) {
    this.members.update((team) => team.filter((member) => member.id !== id));
  }
}
