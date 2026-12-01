import { LitElement, css, html } from 'lit';
import { tasks, type Status } from './data/tasks.ts';
import './task-column.ts';

const columns: { status: Status; title: string }[] = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
];

export class KanbanApp extends LitElement {
  render() {
    return html`
      <h1>Kanban</h1>
      <div class="board">
        ${columns.map(
          (column) => html`
            <task-column
              heading=${column.title}
              .tasks=${tasks.filter((task) => task.status === column.status)}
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
