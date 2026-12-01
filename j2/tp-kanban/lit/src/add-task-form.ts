import { LitElement, css, html } from 'lit';
import { createRef, ref } from 'lit/directives/ref.js';
import { people, tags, type NewTask } from './data/tasks.ts';

export class AddTaskForm extends LitElement {
  static properties = {
    title: { state: true },
    tag: { state: true },
    assignee: { state: true },
  };

  declare title: string;
  declare tag: string;
  declare assignee: string;

  private titleInput = createRef<HTMLInputElement>();

  constructor() {
    super();
    this.title = '';
    this.tag = '';
    this.assignee = '';
  }

  // A form is submitted by the button and by the Enter key
  handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const trimmed = this.title.trim();
    if (!trimmed) return;
    // composed: true lets the event leave the shadow DOM of the column
    this.dispatchEvent(
      new CustomEvent<NewTask>('add-task', {
        detail: { title: trimmed, tag: this.tag, assignee: this.assignee },
        bubbles: true,
        composed: true,
      }),
    );
    this.title = '';
    this.tag = '';
    this.assignee = '';
    this.titleInput.value?.focus();
  }

  render() {
    return html`
      <form class="form" @submit=${this.handleSubmit}>
        <input
          ${ref(this.titleInput)}
          class="field title"
          aria-label="Nouvelle tâche"
          placeholder="Nouvelle tâche"
          .value=${this.title}
          @input=${(event: Event) => (this.title = (event.target as HTMLInputElement).value)}
        />
        <select
          class="field"
          aria-label="Étiquette"
          .value=${this.tag}
          @change=${(event: Event) => (this.tag = (event.target as HTMLSelectElement).value)}
        >
          <option value="">Sans étiquette</option>
          ${tags.map((tagName) => html`<option value=${tagName}>${tagName}</option>`)}
        </select>
        <select
          class="field"
          aria-label="Personne assignée"
          .value=${this.assignee}
          @change=${(event: Event) => (this.assignee = (event.target as HTMLSelectElement).value)}
        >
          <option value="">Non assignée</option>
          ${people.map((person) => html`<option value=${person}>${person}</option>`)}
        </select>
        <button class="button" type="submit" ?disabled=${!this.title.trim()}>Ajouter</button>
      </form>
    `;
  }

  static styles = css`
    .form {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.5rem;
    }

    .field,
    .button {
      font: inherit;
    }

    .field {
      min-width: 0;
      padding: 0.4rem 0.6rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface);
    }

    .title,
    .button {
      grid-column: 1 / -1;
    }

    .button {
      padding: 0.4rem 0.8rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      color: #ffffff;
      background: var(--accent);
      cursor: pointer;
    }

    .button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;
}

customElements.define('add-task-form', AddTaskForm);
