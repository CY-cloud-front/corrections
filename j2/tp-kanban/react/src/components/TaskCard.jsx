import styles from './TaskCard.module.css'

// onMove receives -1 for the previous column, 1 for the next one
export function TaskCard({ task, onMove }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{task.title}</h3>
      <div className={styles.meta}>
        {task.tag && <span className={styles.tag}>{task.tag}</span>}
        {task.assignee && <span>{task.assignee}</span>}
      </div>
      <div className={styles.actions}>
        {task.status !== 'todo' && (
          <button
            className={styles.move}
            type="button"
            aria-label="Déplacer vers la colonne précédente"
            onClick={() => onMove(-1)}
          >
            ←
          </button>
        )}
        {task.status !== 'done' && (
          <button
            className={`${styles.move} ${styles.next}`}
            type="button"
            aria-label="Déplacer vers la colonne suivante"
            onClick={() => onMove(1)}
          >
            →
          </button>
        )}
      </div>
    </article>
  )
}
