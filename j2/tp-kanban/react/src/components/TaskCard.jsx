import styles from './TaskCard.module.css'

export function TaskCard({ task }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{task.title}</h3>
      <div className={styles.meta}>
        <span className={styles.tag}>{task.tag}</span>
        <span>{task.assignee}</span>
      </div>
    </article>
  )
}
