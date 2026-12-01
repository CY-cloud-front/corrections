import { LitElement, css, html } from 'lit';
import { tasks as initialTasks, type MoveDetail, type Status, type Task } from './data/tasks.ts';
import './task-column.ts';

const columns: { status: Status; title: string }[] = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
];

const tags = ['Design', 'Front', 'Back', 'Bug'];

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
    this.tasks = initialTasks;
    this.search = '';
    this.tag = '';
  }

  addTask(title: string) {
    const newTask: Task = { id: Date.now(), title, tag: '', assignee: '', status: 'todo' };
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

  render() {
    // Derived from the state on each render, never stored
    const visibleTasks = this.tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(this.search.toLowerCase()) &&
        (this.tag === '' || task.tag === this.tag),
    );

    return html`
      <h1>Kanban</h1>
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
      </div>
      <div class="board">
        ${columns.map(
          (column) => html`
            <task-column
              heading=${column.title}
              .tasks=${visibleTasks.filter((task) => task.status === column.status)}
              ?with-form=${column.status === 'todo'}
              @add-task=${(event: CustomEvent<string>) => this.addTask(event.detail)}
              @move-task=${(event: CustomEvent<MoveDetail>) => this.moveTask(event.detail)}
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
  `;
}

customElements.define('kanban-app', KanbanApp);
