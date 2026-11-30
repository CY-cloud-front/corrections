import { TaskCard } from './TaskCard'
import styles from './Column.module.css'

export function Column({ title, tasks }) {
  return (
    <section className={styles.column}>
      <header className={styles.header}>
        <h2 className={styles.name}>{title}</h2>
        <span className={styles.count}>{tasks.length}</span>
      </header>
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
