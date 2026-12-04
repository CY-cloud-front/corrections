<template>
  <header class="header">
    <RouterLink class="brand" to="/">Pokédex</RouterLink>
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
</style>
