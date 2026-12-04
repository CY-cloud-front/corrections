import { environment } from '../environments/environment';

export type PokemonSummary = {
  id: number;
  name: string;
  sprite: string;
};

export type Pokemon = {
  id: number;
  name: string;
  frenchName: string;
  description: string;
  artwork: string;
  types: string[];
  height: number;
  weight: number;
  stats: { label: string; value: number }[];
};

// The id is the last number of the url: https://pokeapi.co/api/v2/pokemon/25/
function idFromUrl(url: string) {
  return Number(url.split('/').at(-2));
}

export function spriteUrl(id: number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

// The app only lists the first generation
export const lastId = 151;

// #25 → #025, like in the games
export function formatNumber(id: number) {
  return `#${String(id).padStart(3, '0')}`;
}

export async function fetchPokemonList(): Promise<PokemonSummary[]> {
  const response = await fetch(`${environment.apiUrl}/pokemon?limit=${lastId}`);
  // fetch only fails on network errors: a 404 or a 500 must be checked by hand
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: { results: { name: string; url: string }[] } = await response.json();
  return data.results.map((pokemon) => {
    const id = idFromUrl(pokemon.url);
    return { id, name: pokemon.name, sprite: spriteUrl(id) };
  });
}

// names and flavor_text_entries have one entry per language
type LanguageEntry = { language: { name: string }; name: string; flavor_text: string };

// Thrown when the API answers 404, to show a different message
export class NotFoundError extends Error {}

const typeLabels: Record<string, string> = {
  normal: 'Normal',
  fire: 'Feu',
  water: 'Eau',
  grass: 'Plante',
  electric: 'Électrik',
  ice: 'Glace',
  fighting: 'Combat',
  poison: 'Poison',
  ground: 'Sol',
  flying: 'Vol',
  psychic: 'Psy',
  bug: 'Insecte',
  rock: 'Roche',
  ghost: 'Spectre',
  dragon: 'Dragon',
  dark: 'Ténèbres',
  steel: 'Acier',
  fairy: 'Fée',
};

const statLabels: Record<string, string> = {
  hp: 'PV',
  attack: 'Attaque',
  defense: 'Défense',
  'special-attack': 'Attaque spé.',
  'special-defense': 'Défense spé.',
  speed: 'Vitesse',
};

export async function fetchPokemon(name: string): Promise<Pokemon> {
  // Two requests at the same time: the Pokémon, and its species for the French texts
  const [response, speciesResponse] = await Promise.all([
    fetch(`${environment.apiUrl}/pokemon/${name}`),
    fetch(`${environment.apiUrl}/pokemon-species/${name}`),
  ]);
  if (response.status === 404) throw new NotFoundError(name);
  if (!response.ok || !speciesResponse.ok) throw new Error(`HTTP ${response.status}`);
  const species = await speciesResponse.json();
  const data = await response.json();
  // Only keep what the page shows, in the units we display
  return {
    id: data.id,
    name: data.name,
    frenchName: species.names.find((entry: LanguageEntry) => entry.language.name === 'fr').name,
    // The texts come from the games, with line breaks to remove
    description: species.flavor_text_entries
      .find((entry: LanguageEntry) => entry.language.name === 'fr')
      .flavor_text.replace(/\s+/g, ' '),
    artwork: data.sprites.other['official-artwork'].front_default,
    types: data.types.map(
      (entry: { type: { name: string } }) => typeLabels[entry.type.name] ?? entry.type.name,
    ),
    height: data.height / 10, // decimetres → metres
    weight: data.weight / 10, // hectograms → kilograms
    stats: data.stats.map((entry: { stat: { name: string }; base_stat: number }) => ({
      label: statLabels[entry.stat.name] ?? entry.stat.name,
      value: entry.base_stat,
    })),
  };
}
