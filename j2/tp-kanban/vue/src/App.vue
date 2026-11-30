<script setup>
import { computed, ref, watch } from 'vue'
import { tags, tasks as initialTasks } from './data/tasks'
import TaskColumn from './components/TaskColumn.vue'

const statuses = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
]

const storageKey = 'kanban-tasks'

// Saved tasks if there are any, the starting tasks otherwise
function loadTasks() {
  try {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : initialTasks
  } catch {
    return initialTasks
  }
}

const tasks = ref(loadTasks())
const search = ref('')
const tag = ref('')

// deep: true so that a push into the array is saved too
watch(tasks, (value) => localStorage.setItem(storageKey, JSON.stringify(value)), { deep: true })

function resetFilters() {
  search.value = ''
  tag.value = ''
}

// Derived from the state, never stored
const visibleTasks = computed(() =>
  tasks.value.filter(
    (task) =>
      task.title.toLowerCase().includes(search.value.toLowerCase()) &&
      (tag.value === '' || task.tag === tag.value),
  ),
)

// Each column gets only the tasks of its status
const columns = computed(() =>
  statuses.map((column) => ({
    ...column,
    // filter already returns a new array, so sorting it leaves the tasks untouched
    tasks: visibleTasks.value
      .filter((task) => task.status === column.status)
      .sort((a, b) => a.title.localeCompare(b.title, 'fr')),
  })),
)

const summary = computed(() => {
  const total = tasks.value.length
  const done = tasks.value.filter((task) => task.status === 'done').length
  return `${total} ${total > 1 ? 'tâches' : 'tâche'}, dont ${done} ${done > 1 ? 'terminées' : 'terminée'}`
})

// fields holds the title, tag and assignee chosen in the form
function addTask(fields) {
  tasks.value.push({ id: Date.now(), ...fields, status: 'todo' })
}

function moveTask(id, direction) {
  const order = statuses.map((column) => column.status)
  tasks.value = tasks.value.map((task) => {
    if (task.id !== id) return task
    const next = order[order.indexOf(task.status) + direction]
    return { ...task, status: next }
  })
}

function setStatus(id, status) {
  tasks.value = tasks.value.map((task) => (task.id === id ? { ...task, status } : task))
}

function removeTask(id) {
  tasks.value = tasks.value.filter((task) => task.id !== id)
}
</script>

<template>
  <h1>Kanban</h1>
  <p class="summary">{{ summary }}</p>
  <div class="filters">
    <input
      v-model="search"
      class="field"
      type="search"
      aria-label="Rechercher une tâche"
      placeholder="Rechercher"
    />
    <select v-model="tag" class="field" aria-label="Filtrer par étiquette">
      <option value="">Toutes</option>
      <option v-for="tagName in tags" :key="tagName" :value="tagName">{{ tagName }}</option>
    </select>
    <button class="reset" type="button" @click="resetFilters">Réinitialiser</button>
  </div>
  <div class="board">
    <TaskColumn
      v-for="column in columns"
      :key="column.status"
      :title="column.title"
      :tasks="column.tasks"
      :with-form="column.status === 'todo'"
      @add="addTask"
      @move="moveTask"
      @remove="removeTask"
      @drop-task="(id) => setStatus(id, column.status)"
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

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.field {
  padding: 0.4rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
}

.summary {
  margin: -1rem 0 1.5rem;
  color: var(--muted);
}

.reset {
  padding: 0.4rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  cursor: pointer;
}
</style>
