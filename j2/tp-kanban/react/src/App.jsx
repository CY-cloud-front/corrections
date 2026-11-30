import { tasks } from './data/tasks'
import { TaskCard } from './components/TaskCard'
import styles from './App.module.css'

function App() {
  return (
    <>
      <h1>Kanban</h1>
      <div className={styles.cards}>
        <TaskCard task={tasks[0]} />
        <TaskCard task={tasks[3]} />
        <TaskCard task={tasks[5]} />
      </div>
    </>
  )
}

export default App
