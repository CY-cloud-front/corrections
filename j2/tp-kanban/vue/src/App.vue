<script setup>
import { tasks } from './data/tasks'
import TaskCard from './components/TaskCard.vue'
</script>

<template>
  <h1>Kanban</h1>
  <div class="cards">
    <TaskCard :task="tasks[0]" />
    <TaskCard :task="tasks[3]" />
    <TaskCard :task="tasks[5]" />
  </div>
</template>

<style scoped>
.cards {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 20rem;
}
</style>
