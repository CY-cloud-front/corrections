const apiUrl = import.meta.env.VITE_API_URL

// The id is the last number of the url: https://pokeapi.co/api/v2/pokemon/25/
function idFromUrl(url) {
  return Number(url.split('/').at(-2))
}

export function spriteUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
}

// #25 → #025, like in the games
export function formatNumber(id) {
  return `#${String(id).padStart(3, '0')}`
}

export async function fetchPokemonList() {
  const response = await fetch(`${apiUrl}/pokemon?limit=151`)
  // fetch only fails on network errors: a 404 or a 500 must be checked by hand
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const data = await response.json()
  return data.results.map((pokemon) => {
    const id = idFromUrl(pokemon.url)
    return { id, name: pokemon.name, sprite: spriteUrl(id) }
  })
}
