<script setup>
import { computed, ref } from 'vue'
import { tasks as initialTasks } from './data/tasks'
import TaskColumn from './components/TaskColumn.vue'

const statuses = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
]

const tasks = ref(initialTasks)

// Each column gets only the tasks of its status
const columns = computed(() =>
  statuses.map((column) => ({
    ...column,
    tasks: tasks.value.filter((task) => task.status === column.status),
  })),
)

function addTask(title) {
  tasks.value.push({ id: Date.now(), title, tag: '', assignee: '', status: 'todo' })
}

function moveTask(id, direction) {
  const order = statuses.map((column) => column.status)
  tasks.value = tasks.value.map((task) => {
    if (task.id !== id) return task
    const next = order[order.indexOf(task.status) + direction]
    return { ...task, status: next }
  })
}
</script>

<template>
  <h1>Kanban</h1>
  <div class="board">
    <TaskColumn
      v-for="column in columns"
      :key="column.status"
      :title="column.title"
      :tasks="column.tasks"
      :with-form="column.status === 'todo'"
      @add="addTask"
      @move="moveTask"
    />
  </div>
</template>

<style scoped>
.board {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}
</style>
