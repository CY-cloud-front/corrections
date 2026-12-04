import { computed, effect, Injectable, signal } from '@angular/core';
import { PokemonSummary } from './api';

export const teamSize = 6;

const storageKey = 'pokedex-team';

// The saved team if there is one, an empty team otherwise
function loadTeam(): PokemonSummary[] {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  } catch {
    return [];
  }
}

// providedIn: 'root' makes one instance for the whole app: every component shares the team
@Injectable({ providedIn: 'root' })
export class TeamStore {
  // Private and writable inside, read-only outside
  private readonly members = signal<PokemonSummary[]>(loadTeam());
  readonly team = this.members.asReadonly();
  readonly isFull = computed(() => this.members().length >= teamSize);

  // Runs again each time the team changes
  private readonly saveTeam = effect(() => {
    localStorage.setItem(storageKey, JSON.stringify(this.members()));
  });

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
