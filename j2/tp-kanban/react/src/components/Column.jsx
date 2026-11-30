import { TaskCard } from './TaskCard'
import { AddTaskForm } from './AddTaskForm'
import styles from './Column.module.css'

// onAdd is only passed to the column that shows the form
export function Column({ title, tasks, onAdd }) {
  return (
    <section className={styles.column}>
      <header className={styles.header}>
        <h2 className={styles.name}>{title}</h2>
        <span className={styles.count}>{tasks.length}</span>
      </header>
      {onAdd && <AddTaskForm onAdd={onAdd} />}
      <ul className={styles.list}>
        {tasks.map((task) => (
          <li key={task.id}>
            <TaskCard task={task} />
          </li>
        ))}
      </ul>
    </section>
  )
}
