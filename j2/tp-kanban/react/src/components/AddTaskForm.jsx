import { useRef, useState } from 'react'
import { people, tags } from '../data/tasks'
import styles from './AddTaskForm.module.css'

export function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [tag, setTag] = useState('')
  const [assignee, setAssignee] = useState('')
  const titleInput = useRef(null)

  const trimmed = title.trim()

  // A form is submitted by the button and by the Enter key
  function handleSubmit(event) {
    event.preventDefault()
    if (!trimmed) return
    onAdd({ title: trimmed, tag, assignee })
    setTitle('')
    setTag('')
    setAssignee('')
    titleInput.current.focus()
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={titleInput}
        className={`${styles.field} ${styles.title}`}
        aria-label="Nouvelle tâche"
        placeholder="Nouvelle tâche"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <select
        className={styles.field}
        aria-label="Étiquette"
        value={tag}
        onChange={(event) => setTag(event.target.value)}
      >
        <option value="">Sans étiquette</option>
        {tags.map((tagName) => (
          <option key={tagName} value={tagName}>
            {tagName}
          </option>
        ))}
      </select>
      <select
        className={styles.field}
        aria-label="Personne assignée"
        value={assignee}
        onChange={(event) => setAssignee(event.target.value)}
      >
        <option value="">Non assignée</option>
        {people.map((person) => (
          <option key={person} value={person}>
            {person}
          </option>
        ))}
      </select>
      <button className={styles.button} type="submit" disabled={!trimmed}>
        Ajouter
      </button>
    </form>
  )
}
