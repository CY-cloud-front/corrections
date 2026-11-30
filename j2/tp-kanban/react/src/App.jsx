import { useState } from 'react'
import { tasks as initialTasks } from './data/tasks'
import { Column } from './components/Column'
import styles from './App.module.css'

const columns = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
]

const tags = ['Design', 'Front', 'Back', 'Bug']

function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [search, setSearch] = useState('')
  const [tag, setTag] = useState('')

  // Derived from the state on each render, never stored
  const visibleTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(search.toLowerCase()) && (tag === '' || task.tag === tag),
  )

  function addTask(title) {
    const newTask = { id: Date.now(), title, tag: '', assignee: '', status: 'todo' }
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

  return (
    <>
      <h1>Kanban</h1>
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
      </div>
      <div className={styles.board}>
        {columns.map((column) => (
          <Column
            key={column.status}
            title={column.title}
            tasks={visibleTasks.filter((task) => task.status === column.status)}
            onAdd={column.status === 'todo' ? addTask : undefined}
            onMove={moveTask}
          />
        ))}
      </div>
    </>
  )
}

export default App
