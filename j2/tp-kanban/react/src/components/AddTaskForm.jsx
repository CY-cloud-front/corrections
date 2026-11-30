import { useState } from 'react'
import styles from './AddTaskForm.module.css'

export function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('')

  function handleAdd() {
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setTitle('')
  }

  return (
    <div className={styles.form}>
      <input
        className={styles.input}
        aria-label="Nouvelle tâche"
        placeholder="Nouvelle tâche"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button className={styles.button} type="button" onClick={handleAdd}>
        Ajouter
      </button>
    </div>
  )
}
