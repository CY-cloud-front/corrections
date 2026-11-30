import { useState } from 'react'
import { tasks as initialTasks } from './data/tasks'
import { Column } from './components/Column'
import styles from './App.module.css'

const columns = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
]

function App() {
  const [tasks, setTasks] = useState(initialTasks)

  function addTask(title) {
    const newTask = { id: Date.now(), title, tag: '', assignee: '', status: 'todo' }
    setTasks([...tasks, newTask])
  }

  return (
    <>
      <h1>Kanban</h1>
      <div className={styles.board}>
        {columns.map((column) => (
          <Column
            key={column.status}
            title={column.title}
            tasks={tasks.filter((task) => task.status === column.status)}
            onAdd={column.status === 'todo' ? addTask : undefined}
          />
        ))}
      </div>
    </>
  )
}

export default App
