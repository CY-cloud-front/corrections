import { LitElement, css, html } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import type { Task } from './data/tasks.ts';
import './task-card.ts';

export class TaskColumn extends LitElement {
  // Not "title": every HTML element already has a title attribute, shown as a tooltip
  static properties = {
    heading: { type: String },
    tasks: { attribute: false },
  };

  declare heading: string;
  declare tasks: Task[];

  constructor() {
    super();
    this.heading = '';
    this.tasks = [];
  }

  render() {
    return html`
      <section class="column">
        <header class="header">
          <h2 class="name">${this.heading}</h2>
          <span class="count">${this.tasks.length}</span>
        </header>
        <ul class="list">
          ${repeat(
            this.tasks,
            // The key: Lit follows each card by its id when the list changes
            (task) => task.id,
            (task) => html`<li><task-card .task=${task}></task-card></li>`,
          )}
        </ul>
      </section>
    `;
  }

  static styles = css`
    .column {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      padding: 1rem;
      border-radius: 16px;
      background: var(--column);
    }

    .header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
    }

    .name {
      margin: 0;
      font-size: 1.1rem;
    }

    .count {
      font-weight: 600;
      color: var(--muted);
    }

    .list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `;
}

customElements.define('task-column', TaskColumn);
