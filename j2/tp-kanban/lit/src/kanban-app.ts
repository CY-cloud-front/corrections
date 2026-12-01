import { LitElement, css, html } from 'lit';
import { tasks } from './data/tasks.ts';
import './task-card.ts';

export class KanbanApp extends LitElement {
  render() {
    return html`
      <h1>Kanban</h1>
      <div class="cards">
        <task-card .task=${tasks[0]}></task-card>
        <task-card .task=${tasks[3]}></task-card>
        <task-card .task=${tasks[5]}></task-card>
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

    .cards {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      max-width: 20rem;
    }
  `;
}

customElements.define('kanban-app', KanbanApp);
