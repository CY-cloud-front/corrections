import { LitElement, css, html } from 'lit';
import { tasks as initialTasks, type Status, type Task } from './data/tasks.ts';
import './task-column.ts';

const columns: { status: Status; title: string }[] = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
];

export class KanbanApp extends LitElement {
  // state: true makes the property reactive without exposing it as an attribute
  static properties = {
    tasks: { state: true },
  };

  declare tasks: Task[];

  constructor() {
    super();
    this.tasks = initialTasks;
  }

  addTask(title: string) {
    const newTask: Task = { id: Date.now(), title, tag: '', assignee: '', status: 'todo' };
    // A new array: Lit only re-renders when the property gets a new value
    this.tasks = [...this.tasks, newTask];
  }

  render() {
    return html`
      <h1>Kanban</h1>
      <div class="board">
        ${columns.map(
          (column) => html`
            <task-column
              heading=${column.title}
              .tasks=${this.tasks.filter((task) => task.status === column.status)}
              ?with-form=${column.status === 'todo'}
              @add-task=${(event: CustomEvent<string>) => this.addTask(event.detail)}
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
  `;
}

customElements.define('kanban-app', KanbanApp);
