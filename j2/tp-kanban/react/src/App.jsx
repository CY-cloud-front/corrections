import { tasks } from './data/tasks'
import { Column } from './components/Column'
import styles from './App.module.css'

const columns = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
]

function App() {
  return (
    <>
      <h1>Kanban</h1>
      <div className={styles.board}>
        {columns.map((column) => (
          <Column
            key={column.status}
            title={column.title}
            tasks={tasks.filter((task) => task.status === column.status)}
          />
        ))}
      </div>
    </>
  )
}

export default App
