import { environment } from '../environments/environment';

export type PokemonSummary = {
  id: number;
  name: string;
  sprite: string;
};

// The id is the last number of the url: https://pokeapi.co/api/v2/pokemon/25/
function idFromUrl(url: string) {
  return Number(url.split('/').at(-2));
}

export function spriteUrl(id: number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

// #25 → #025, like in the games
export function formatNumber(id: number) {
  return `#${String(id).padStart(3, '0')}`;
}

export async function fetchPokemonList(): Promise<PokemonSummary[]> {
  const response = await fetch(`${environment.apiUrl}/pokemon?limit=151`);
  // fetch only fails on network errors: a 404 or a 500 must be checked by hand
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: { results: { name: string; url: string }[] } = await response.json();
  return data.results.map((pokemon) => {
    const id = idFromUrl(pokemon.url);
    return { id, name: pokemon.name, sprite: spriteUrl(id) };
  });
}
