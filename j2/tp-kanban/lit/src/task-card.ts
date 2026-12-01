import { LitElement, css, html, nothing } from 'lit';
import type { MoveDetail, Task } from './data/tasks.ts';

export class TaskCard extends LitElement {
  // An object can't be written in an HTML attribute: it is passed with .task=${…}
  static properties = {
    task: { attribute: false },
  };

  declare task: Task;

  // The card doesn't change its status: it asks the app, which owns the tasks
  move(direction: -1 | 1) {
    this.dispatchEvent(
      new CustomEvent<MoveDetail>('move-task', {
        detail: { id: this.task.id, direction },
        bubbles: true,
        composed: true,
      }),
    );
  }

  remove() {
    this.dispatchEvent(
      new CustomEvent<number>('remove-task', { detail: this.task.id, bubbles: true, composed: true }),
    );
  }

  // The id travels with the drag, the column reads it on drop
  handleDragStart(event: DragEvent) {
    event.dataTransfer?.setData('text/plain', String(this.task.id));
  }

  render() {
    return html`
      <article class="card" draggable="true" @dragstart=${this.handleDragStart}>
        <h3 class="title">${this.task.title}</h3>
        <div class="meta">
          ${this.task.tag
            ? html`<span class="tag ${this.task.tag.toLowerCase()}">${this.task.tag}</span>`
            : nothing}
          <span class=${this.task.assignee ? '' : 'unassigned'}>
            ${this.task.assignee || 'Non assignée'}
          </span>
        </div>
        <div class="actions">
          ${this.task.status !== 'todo'
            ? html`
                <button
                  class="move prev"
                  type="button"
                  aria-label="Déplacer vers la colonne précédente"
                  @click=${() => this.move(-1)}
                >
                  ←
                </button>
              `
            : nothing}
          <button class="remove" type="button" @click=${this.remove}>Supprimer</button>
          ${this.task.status !== 'done'
            ? html`
                <button
                  class="move next"
                  type="button"
                  aria-label="Déplacer vers la colonne suivante"
                  @click=${() => this.move(1)}
                >
                  →
                </button>
              `
            : nothing}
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
      cursor: grab;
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

    .actions {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
    }

    .prev {
      grid-column: 1;
      justify-self: start;
    }

    .remove {
      grid-column: 2;
      padding: 0;
      border: none;
      font: inherit;
      font-size: 0.8rem;
      text-decoration: underline;
      color: var(--muted);
      background: none;
      cursor: pointer;
    }

    .move {
      padding: 0.1rem 0.5rem;
      border: 1px solid var(--border);
      border-radius: 6px;
      font: inherit;
      background: var(--bg);
      cursor: pointer;
    }

    .next {
      grid-column: 3;
      justify-self: end;
    }

    .design {
      color: #1f3f8f;
      background: #e3eafb;
    }

    .front {
      color: #245a2e;
      background: #e5f1e4;
    }

    .back {
      color: #704b80;
      background: #f0e4f4;
    }

    .bug {
      color: #8a310b;
      background: #fbe6dd;
    }

    .unassigned {
      font-style: italic;
    }
  `;
}

customElements.define('task-card', TaskCard);
