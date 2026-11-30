<script setup>
import { ref, useTemplateRef } from 'vue'
import { people, tags } from '../data/tasks'

const emit = defineEmits(['add'])

const title = ref('')
const tag = ref('')
const assignee = ref('')
const titleInput = useTemplateRef('titleInput')

// A form is submitted by the button and by the Enter key
function handleSubmit() {
  const trimmed = title.value.trim()
  if (!trimmed) return
  emit('add', { title: trimmed, tag: tag.value, assignee: assignee.value })
  title.value = ''
  tag.value = ''
  assignee.value = ''
  titleInput.value.focus()
}
</script>

<template>
  <form class="form" @submit.prevent="handleSubmit">
    <input
      ref="titleInput"
      v-model="title"
      class="field title"
      aria-label="Nouvelle tâche"
      placeholder="Nouvelle tâche"
    />
    <select v-model="tag" class="field" aria-label="Étiquette">
      <option value="">Sans étiquette</option>
      <option v-for="tagName in tags" :key="tagName" :value="tagName">{{ tagName }}</option>
    </select>
    <select v-model="assignee" class="field" aria-label="Personne assignée">
      <option value="">Non assignée</option>
      <option v-for="person in people" :key="person" :value="person">{{ person }}</option>
    </select>
    <button class="button" type="submit" :disabled="!title.trim()">Ajouter</button>
  </form>
</template>

<style scoped>
.form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.field {
  min-width: 0;
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
}

.title,
.button {
  grid-column: 1 / -1;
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

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
