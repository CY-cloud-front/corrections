<script setup>
import { teamSize, useTeamStore } from './stores/team'

const teamStore = useTeamStore()
</script>

<template>
  <header class="header">
    <RouterLink class="brand" to="/">Pokédex</RouterLink>
    <!-- RouterLink adds the router-link-active class when its route is the current one -->
    <RouterLink class="nav-link" to="/equipe">
      Mon équipe ({{ teamStore.team.length }}/{{ teamSize }})
    </RouterLink>
  </header>
  <main>
    <!-- The page of the current route is shown here -->
    <RouterView />
  </main>
</template>

<style scoped>
.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}

.brand {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--accent);
  text-decoration: none;
}

.nav-link {
  font-weight: 600;
  text-decoration: none;
}

.nav-link.router-link-active {
  text-decoration: underline;
}
</style>
