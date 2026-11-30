<script setup>
defineProps({
  task: { type: Object, required: true },
})
</script>

<template>
  <article class="card">
    <h3 class="title">{{ task.title }}</h3>
    <div class="meta">
      <span v-if="task.tag" class="tag">{{ task.tag }}</span>
      <span v-if="task.assignee">{{ task.assignee }}</span>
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
</style>
