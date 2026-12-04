<script setup>
import { teamSize, useTeamStore } from './stores/team'

const teamStore = useTeamStore()

// Set by the deployment workflow, missing with npm run dev
const commit = import.meta.env.VITE_COMMIT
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
  <footer class="footer">
    {{ commit ? `Version ${commit.slice(0, 7)}` : 'Version de développement' }}
  </footer>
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
.footer {
  margin-top: 3rem;
  font-size: 0.8rem;
  color: var(--muted);
}
</style>
