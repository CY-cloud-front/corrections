import type { ReactiveController, ReactiveControllerHost } from 'lit';
import type { PokemonSummary } from './api.ts';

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

// Lit has no store: a plain object that sends a "change" event is enough
class TeamStore extends EventTarget {
  team: PokemonSummary[] = loadTeam();

  get isFull() {
    return this.team.length >= teamSize;
  }

  has(id: number) {
    return this.team.some((member) => member.id === id);
  }

  add(pokemon: PokemonSummary) {
    if (this.isFull || this.has(pokemon.id)) return;
    this.team = [...this.team, pokemon];
    this.save();
  }

  remove(id: number) {
    this.team = this.team.filter((member) => member.id !== id);
    this.save();
  }

  // Saves the team, then tells the components to re-render
  private save() {
    localStorage.setItem(storageKey, JSON.stringify(this.team));
    this.dispatchEvent(new Event('change'));
  }
}

// One instance for the whole app: every component imports the same one
export const teamStore = new TeamStore();

// A reactive controller re-renders its component each time the team changes
export class TeamController implements ReactiveController {
  private host: ReactiveControllerHost;

  constructor(host: ReactiveControllerHost) {
    this.host = host;
    host.addController(this);
  }

  private onChange = () => this.host.requestUpdate();

  hostConnected() {
    teamStore.addEventListener('change', this.onChange);
  }

  hostDisconnected() {
    teamStore.removeEventListener('change', this.onChange);
  }
}
