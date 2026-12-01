import { LitElement, css, html, type PropertyValues } from 'lit';
import {
  tags,
  tasks as initialTasks,
  type MoveDetail,
  type NewTask,
  type Status,
  type Task,
} from './data/tasks.ts';
import './task-column.ts';

const columns: { status: Status; title: string }[] = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
];

const storageKey = 'kanban-tasks';

// Saved tasks if there are any, the starting tasks otherwise
function loadTasks(): Task[] {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : initialTasks;
  } catch {
    return initialTasks;
  }
}

function summary(total: number, done: number) {
  const tasksLabel = total > 1 ? 'tâches' : 'tâche';
  const doneLabel = done > 1 ? 'terminées' : 'terminée';
  return `${total} ${tasksLabel}, dont ${done} ${doneLabel}`;
}

// filter already returns a new array, so sorting it leaves the tasks untouched
function tasksOfColumn(tasks: Task[], status: Status) {
  return tasks
    .filter((task) => task.status === status)
    .sort((a, b) => a.title.localeCompare(b.title, 'fr'));
}

export class KanbanApp extends LitElement {
  // state: true makes the property reactive without exposing it as an attribute
  static properties = {
    tasks: { state: true },
    search: { state: true },
    tag: { state: true },
  };

  declare tasks: Task[];
  declare search: string;
  declare tag: string;

  constructor() {
    super();
    this.tasks = loadTasks();
    this.search = '';
    this.tag = '';
  }

  // fields holds the title, tag and assignee chosen in the form
  // Called after each render: save the tasks when they have changed
  updated(changed: PropertyValues<this>) {
    if (changed.has('tasks')) {
      localStorage.setItem(storageKey, JSON.stringify(this.tasks));
    }
  }

  resetFilters() {
    this.search = '';
    this.tag = '';
  }

  addTask(fields: NewTask) {
    const newTask: Task = { id: Date.now(), ...fields, status: 'todo' };
    // A new array: Lit only re-renders when the property gets a new value
    this.tasks = [...this.tasks, newTask];
  }

  moveTask({ id, direction }: MoveDetail) {
    const statuses = columns.map((column) => column.status);
    this.tasks = this.tasks.map((task) => {
      if (task.id !== id) return task;
      const next = statuses[statuses.indexOf(task.status) + direction];
      return { ...task, status: next };
    });
  }

  setStatus(id: number, status: Status) {
    this.tasks = this.tasks.map((task) => (task.id === id ? { ...task, status } : task));
  }

  removeTask(id: number) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }

  render() {
    // Derived from the state on each render, never stored
    const visibleTasks = this.tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(this.search.toLowerCase()) &&
        (this.tag === '' || task.tag === this.tag),
    );

    return html`
      <h1>Kanban</h1>
      <p class="summary">
        ${summary(this.tasks.length, this.tasks.filter((task) => task.status === 'done').length)}
      </p>
      <div class="filters">
        <input
          class="field"
          type="search"
          aria-label="Rechercher une tâche"
          placeholder="Rechercher"
          .value=${this.search}
          @input=${(event: Event) => (this.search = (event.target as HTMLInputElement).value)}
        />
        <select
          class="field"
          aria-label="Filtrer par étiquette"
          .value=${this.tag}
          @change=${(event: Event) => (this.tag = (event.target as HTMLSelectElement).value)}
        >
          <option value="">Toutes</option>
          ${tags.map((tagName) => html`<option value=${tagName}>${tagName}</option>`)}
        </select>
        <button class="reset" type="button" @click=${this.resetFilters}>Réinitialiser</button>
      </div>
      <div class="board">
        ${columns.map(
          (column) => html`
            <task-column
              heading=${column.title}
              .tasks=${tasksOfColumn(visibleTasks, column.status)}
              ?with-form=${column.status === 'todo'}
              @add-task=${(event: CustomEvent<NewTask>) => this.addTask(event.detail)}
              @move-task=${(event: CustomEvent<MoveDetail>) => this.moveTask(event.detail)}
              @remove-task=${(event: CustomEvent<number>) => this.removeTask(event.detail)}
              @drop-task=${(event: CustomEvent<number>) => this.setStatus(event.detail, column.status)}
            ></task-column>
          `,
        )}
      </div>
    `;
  }

  // Global styles stop at the shadow DOM, only CSS variables go through
  static styles = css`
    :host {
      display: block;
    }

    h1 {
      margin: 0 0 1.5rem;
    }

    .board {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1rem;
      align-items: start;
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .field {
      padding: 0.4rem 0.6rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      font: inherit;
      background: var(--surface);
    }

    .reset {
      padding: 0.4rem 0.8rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      font: inherit;
      background: var(--surface);
      cursor: pointer;
    }

    .summary {
      margin: -1rem 0 1.5rem;
      color: var(--muted);
    }
  `;
}

customElements.define('kanban-app', KanbanApp);
