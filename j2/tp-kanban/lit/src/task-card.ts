import { LitElement, css, html, nothing } from 'lit';
import type { Task } from './data/tasks.ts';

export class TaskCard extends LitElement {
  // An object can't be written in an HTML attribute: it is passed with .task=${…}
  static properties = {
    task: { attribute: false },
  };

  declare task: Task;

  render() {
    return html`
      <article class="card">
        <h3 class="title">${this.task.title}</h3>
        <div class="meta">
          ${this.task.tag ? html`<span class="tag">${this.task.tag}</span>` : nothing}
          ${this.task.assignee ? html`<span>${this.task.assignee}</span>` : nothing}
        </div>
      </article>
    `;
  }

  static styles = css`
    .card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 0.75rem 1rem;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface);
    }

    .title {
      margin: 0;
      font-size: 1rem;
    }

    .meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      font-size: 0.875rem;
      color: var(--muted);
    }

    .tag {
      padding: 0.1rem 0.6rem;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
      color: #1f3f8f;
      background: #e3eafb;
    }
  `;
}

customElements.define('task-card', TaskCard);
