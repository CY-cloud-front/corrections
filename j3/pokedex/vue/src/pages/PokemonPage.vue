<script setup>
import { onUnmounted, ref, watch } from 'vue'
import { fetchPokemon, formatNumber, lastId, NotFoundError } from '../api'
import TeamButton from '../components/TeamButton.vue'

// A name, or a number for the previous and next links
const props = defineProps({
  name: { type: String, required: true },
})

const pokemon = ref(null)
const error = ref(null)

// immediate: also runs at the start, then each time name changes
watch(
  () => props.name,
  async (name, _oldName, onCleanup) => {
    let ignore = false
    // An older request must not overwrite the Pokémon we now show
    onCleanup(() => {
      ignore = true
    })
    pokemon.value = null
    error.value = null
    try {
      const data = await fetchPokemon(name)
      if (ignore) return
      pokemon.value = data
      document.title = `${data.frenchName} · Pokédex`
    } catch (err) {
      if (!ignore) error.value = err
    }
  },
  { immediate: true },
)

// Back to the title of index.html when leaving the page
const initialTitle = document.title
onUnmounted(() => {
  document.title = initialTitle
})
</script>

<template>
  <RouterLink to="/">← Retour à la liste</RouterLink>
  <p v-if="error" role="alert">
    {{
      error instanceof NotFoundError
        ? "Ce Pokémon n'existe pas."
        : 'Impossible de charger ce Pokémon.'
    }}
  </p>
  <p v-else-if="!pokemon" role="status">Chargement…</p>
  <article v-else class="pokemon">
    <img :src="pokemon.artwork" alt="" width="240" height="240" />
    <div>
      <span class="number">{{ formatNumber(pokemon.id) }}</span>
      <h1 class="name">{{ pokemon.frenchName }}</h1>
      <p class="description">{{ pokemon.description }}</p>
      <ul class="types">
        <li v-for="type in pokemon.types" :key="type" class="type">{{ type }}</li>
      </ul>
      <TeamButton :pokemon="pokemon" />
      <dl class="sizes">
        <dt>Taille</dt>
        <dd>{{ pokemon.height.toLocaleString('fr-FR') }} m</dd>
        <dt>Poids</dt>
        <dd>{{ pokemon.weight.toLocaleString('fr-FR') }} kg</dd>
      </dl>
      <h2>Statistiques</h2>
      <dl class="stats">
        <div v-for="stat in pokemon.stats" :key="stat.label" class="stat">
          <dt>{{ stat.label }}</dt>
          <dd>{{ stat.value }}</dd>
          <!-- The bar width is computed in CSS from --value -->
          <span class="bar" :style="{ '--value': stat.value }"></span>
        </div>
      </dl>
    </div>
  </article>
  <nav v-if="pokemon" class="neighbors" aria-label="Pokémon voisins">
    <RouterLink v-if="pokemon.id > 1" :to="`/pokemon/${pokemon.id - 1}`">
      ← {{ formatNumber(pokemon.id - 1) }}
    </RouterLink>
    <RouterLink v-if="pokemon.id < lastId" class="next" :to="`/pokemon/${pokemon.id + 1}`">
      {{ formatNumber(pokemon.id + 1) }} →
    </RouterLink>
  </nav>
</template>

<style scoped>
.pokemon {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin-top: 1rem;
}

.number {
  color: var(--muted);
}

.name {
  margin: 0 0 0.5rem;
  text-transform: capitalize;
}

.types {
  display: flex;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.type {
  padding: 0.1rem 0.6rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--surface);
  background: var(--accent);
}

.sizes {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.25rem 1rem;
}

.sizes dt,
.stat dt {
  color: var(--muted);
}

.sizes dd,
.stat dd {
  margin: 0;
}

.stats {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  width: 24rem;
  max-width: 100%;
}

.stat {
  display: grid;
  grid-template-columns: 7rem 2.5rem 1fr;
  align-items: center;
}

/* 255 is the highest base stat */
.bar {
  width: calc(var(--value) / 255 * 100%);
  height: 0.5rem;
  border-radius: 999px;
  background: var(--accent);
}
.description {
  max-width: 32rem;
}

.neighbors {
  display: flex;
  max-width: 48rem;
  margin-top: 2rem;
}

.next {
  margin-left: auto;
}
</style>
