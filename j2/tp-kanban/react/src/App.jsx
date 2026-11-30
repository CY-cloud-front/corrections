import { useEffect, useState } from 'react'
import { tags, tasks as initialTasks } from './data/tasks'
import { Column } from './components/Column'
import styles from './App.module.css'

const columns = [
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

function summary(total, done) {
  const tasksLabel = total > 1 ? 'tâches' : 'tâche'
  const doneLabel = done > 1 ? 'terminées' : 'terminée'
  return `${total} ${tasksLabel}, dont ${done} ${doneLabel}`
}

// filter already returns a new array, so sorting it leaves the tasks untouched
function tasksOfColumn(tasks, status) {
  return tasks
    .filter((task) => task.status === status)
    .sort((a, b) => a.title.localeCompare(b.title, 'fr'))
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState('')

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(tasks))
  }, [tasks])

  // Derived from the state on each render, never stored
  const visibleTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(search.toLowerCase()) && (tag === '' || task.tag === tag),
  )

  // fields holds the title, tag and assignee chosen in the form
  function addTask(fields) {
    const newTask = { id: Date.now(), ...fields, status: 'todo' }
    setTasks([...tasks, newTask])
  }

  function moveTask(id, direction) {
    const statuses = columns.map((column) => column.status)
    setTasks(
      tasks.map((task) => {
        if (task.id !== id) return task
        const next = statuses[statuses.indexOf(task.status) + direction]
        return { ...task, status: next }
      }),
    )
  }

  function setStatus(id, status) {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, status } : task)))
  }

  function removeTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  return (
    <>
      <h1>Kanban</h1>
      <p className={styles.summary}>
        {summary(tasks.length, tasks.filter((task) => task.status === 'done').length)}
      </p>
      <div className={styles.filters}>
        <input
          className={styles.field}
          type="search"
          aria-label="Rechercher une tâche"
          placeholder="Rechercher"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select
          className={styles.field}
          aria-label="Filtrer par étiquette"
          value={tag}
          onChange={(event) => setTag(event.target.value)}
        >
          <option value="">Toutes</option>
          {tags.map((tagName) => (
            <option key={tagName} value={tagName}>
              {tagName}
            </option>
          ))}
        </select>
        <button
          className={styles.reset}
          type="button"
          onClick={() => {
            setSearch('')
            setTag('')
          }}
        >
          Réinitialiser
        </button>
      </div>
      <div className={styles.board}>
        {columns.map((column) => (
          <Column
            key={column.status}
            title={column.title}
            tasks={tasksOfColumn(visibleTasks, column.status)}
            onAdd={column.status === 'todo' ? addTask : undefined}
            onMove={moveTask}
            onRemove={removeTask}
            onDropTask={(id) => setStatus(id, column.status)}
          />
        ))}
      </div>
    </>
  )
}

export default App
