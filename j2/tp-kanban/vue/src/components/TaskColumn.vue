<script setup>
import TaskCard from './TaskCard.vue'
import AddTaskForm from './AddTaskForm.vue'

defineProps({
  title: { type: String, required: true },
  tasks: { type: Array, required: true },
  withForm: { type: Boolean, default: false },
})

// The column only passes the events on to its parent
const emit = defineEmits(['add', 'move', 'remove', 'drop-task'])

// The browser only allows a drop where dragover is cancelled (@dragover.prevent)
function handleDrop(event) {
  emit('drop-task', Number(event.dataTransfer.getData('text/plain')))
}
</script>

<template>
  <section class="column" @dragover.prevent @drop.prevent="handleDrop">
    <header class="header">
      <h2 class="name">{{ title }}</h2>
      <span class="count">{{ tasks.length }}</span>
    </header>
    <AddTaskForm v-if="withForm" @add="emit('add', $event)" />
    <p v-if="tasks.length === 0" class="empty">Aucune tâche</p>
    <ul v-else class="list">
      <li v-for="task in tasks" :key="task.id">
        <TaskCard
          :task="task"
          @move="emit('move', task.id, $event)"
          @remove="emit('remove', task.id)"
        />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.column {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 16px;
  background: var(--column);
}

.header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.name {
  margin: 0;
  font-size: 1.1rem;
}

.count {
  font-weight: 600;
  color: var(--muted);
}

.list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.empty {
  margin: 0;
  font-style: italic;
  color: var(--muted);
}
</style>
