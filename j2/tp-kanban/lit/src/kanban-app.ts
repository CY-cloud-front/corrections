import { LitElement, css, html } from 'lit';
import { tasks } from './data/tasks.ts';

console.log(tasks);

export class KanbanApp extends LitElement {
  render() {
    return html`<h1>Kanban</h1>`;
  }

  // Global styles stop at the shadow DOM, only CSS variables go through
  static styles = css`
    :host {
      display: block;
    }

    h1 {
      margin: 0 0 1.5rem;
    }
  `;
}

customElements.define('kanban-app', KanbanApp);
