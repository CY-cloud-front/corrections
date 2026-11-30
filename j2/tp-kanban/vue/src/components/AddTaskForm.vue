<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const title = ref('')

function handleAdd() {
  const trimmed = title.value.trim()
  if (!trimmed) return
  emit('add', trimmed)
  title.value = ''
}
</script>

<template>
  <div class="form">
    <input v-model="title" class="input" aria-label="Nouvelle tâche" placeholder="Nouvelle tâche" />
    <button class="button" type="button" @click="handleAdd">Ajouter</button>
  </div>
</template>

<style scoped>
.form {
  display: flex;
  gap: 0.5rem;
}

.input {
  flex: 1;
  min-width: 0;
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
}

.button {
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  color: #ffffff;
  background: var(--accent);
  cursor: pointer;
}
</style>
