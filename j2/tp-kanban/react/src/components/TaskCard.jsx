import styles from './TaskCard.module.css'

export function TaskCard({ task }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{task.title}</h3>
      <div className={styles.meta}>
        {task.tag && <span className={styles.tag}>{task.tag}</span>}
        {task.assignee && <span>{task.assignee}</span>}
      </div>
    </article>
  )
}
