import { LitElement, css, html, nothing } from 'lit';
import { repeat } from 'lit/directives/repeat.js';
import type { Task } from './data/tasks.ts';
import './task-card.ts';
import './add-task-form.ts';

export class TaskColumn extends LitElement {
  // Not "title": every HTML element already has a title attribute, shown as a tooltip
  static properties = {
    heading: { type: String },
    tasks: { attribute: false },
    // Only the "À faire" column shows the form
    withForm: { type: Boolean, attribute: 'with-form' },
  };

  declare heading: string;
  declare tasks: Task[];
  declare withForm: boolean;

  constructor() {
    super();
    this.heading = '';
    this.tasks = [];
    this.withForm = false;
  }

  // The browser only allows a drop where dragover is cancelled
  handleDrop(event: DragEvent) {
    event.preventDefault();
    const id = Number(event.dataTransfer?.getData('text/plain'));
    // The app listens on this column and knows its status
    this.dispatchEvent(new CustomEvent<number>('drop-task', { detail: id }));
  }

  render() {
    return html`
      <section
        class="column"
        @dragover=${(event: DragEvent) => event.preventDefault()}
        @drop=${this.handleDrop}
      >
        <header class="header">
          <h2 class="name">${this.heading}</h2>
          <span class="count">${this.tasks.length}</span>
        </header>
        ${this.withForm ? html`<add-task-form></add-task-form>` : nothing}
        ${this.tasks.length === 0
          ? html`<p class="empty">Aucune tâche</p>`
          : html`
              <ul class="list">
                ${repeat(
                  this.tasks,
                  // The key: Lit follows each card by its id when the list changes
                  (task) => task.id,
                  (task) => html`<li><task-card .task=${task}></task-card></li>`,
                )}
              </ul>
            `}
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

    .empty {
      margin: 0;
      font-style: italic;
      color: var(--muted);
    }
  `;
}

customElements.define('task-column', TaskColumn);
