<script setup>
defineProps({
  task: { type: Object, required: true },
})

// move receives -1 for the previous column, 1 for the next one
const emit = defineEmits(['move', 'remove'])
</script>

<template>
  <article
    class="card"
    draggable="true"
    @dragstart="$event.dataTransfer.setData('text/plain', String(task.id))"
  >
    <h3 class="title">{{ task.title }}</h3>
    <div class="meta">
      <span v-if="task.tag" :class="['tag', task.tag.toLowerCase()]">{{ task.tag }}</span>
      <span :class="{ unassigned: !task.assignee }">{{ task.assignee || 'Non assignée' }}</span>
    </div>
    <div class="actions">
      <button
        v-if="task.status !== 'todo'"
        class="move prev"
        type="button"
        aria-label="Déplacer vers la colonne précédente"
        @click="emit('move', -1)"
      >
        ←
      </button>
      <button class="remove" type="button" @click="emit('remove')">Supprimer</button>
      <button
        v-if="task.status !== 'done'"
        class="move next"
        type="button"
        aria-label="Déplacer vers la colonne suivante"
        @click="emit('move', 1)"
      >
        →
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
  cursor: grab;
}

.title {
  margin: 0;
  font-size: 1rem;
}

.meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.tag {
  padding: 0.1rem 0.6rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #1f3f8f;
  background: #e3eafb;
}

.actions {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
}

.prev {
  grid-column: 1;
  justify-self: start;
}

.remove {
  grid-column: 2;
  padding: 0;
  border: none;
  font-size: 0.8rem;
  text-decoration: underline;
  color: var(--muted);
  background: none;
  cursor: pointer;
}

.move {
  padding: 0.1rem 0.5rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--bg);
  cursor: pointer;
}

.next {
  grid-column: 3;
  justify-self: end;
}

.design {
  color: #1f3f8f;
  background: #e3eafb;
}

.front {
  color: #245a2e;
  background: #e5f1e4;
}

.back {
  color: #704b80;
  background: #f0e4f4;
}

.bug {
  color: #8a310b;
  background: #fbe6dd;
}

.unassigned {
  font-style: italic;
}
</style>
