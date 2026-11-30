import { TaskCard } from './TaskCard'
import { AddTaskForm } from './AddTaskForm'
import styles from './Column.module.css'

// onAdd is only passed to the column that shows the form
export function Column({ title, tasks, onAdd, onMove, onRemove, onDropTask }) {
  // The browser only allows a drop where dragover is cancelled
  function handleDrop(event) {
    event.preventDefault()
    onDropTask(Number(event.dataTransfer.getData('text/plain')))
  }

  return (
    <section
      className={styles.column}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
    >
      <header className={styles.header}>
        <h2 className={styles.name}>{title}</h2>
        <span className={styles.count}>{tasks.length}</span>
      </header>
      {onAdd && <AddTaskForm onAdd={onAdd} />}
      {tasks.length === 0 ? (
        <p className={styles.empty}>Aucune tâche</p>
      ) : (
        <ul className={styles.list}>
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskCard
                task={task}
                onMove={(direction) => onMove(task.id, direction)}
                onRemove={() => onRemove(task.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
