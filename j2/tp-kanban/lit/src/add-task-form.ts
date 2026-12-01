import { LitElement, css, html } from 'lit';

export class AddTaskForm extends LitElement {
  static properties = {
    title: { state: true },
  };

  declare title: string;

  constructor() {
    super();
    this.title = '';
  }

  handleAdd() {
    const trimmed = this.title.trim();
    if (!trimmed) return;
    // composed: true lets the event leave the shadow DOM of the column
    this.dispatchEvent(
      new CustomEvent<string>('add-task', { detail: trimmed, bubbles: true, composed: true }),
    );
    this.title = '';
  }

  render() {
    return html`
      <div class="form">
        <input
          class="input"
          aria-label="Nouvelle tâche"
          placeholder="Nouvelle tâche"
          .value=${this.title}
          @input=${(event: Event) => (this.title = (event.target as HTMLInputElement).value)}
        />
        <button class="button" type="button" @click=${this.handleAdd}>Ajouter</button>
      </div>
    `;
  }

  static styles = css`
    .form {
      display: flex;
      gap: 0.5rem;
    }

    .input,
    .button {
      font: inherit;
    }

    .input {
      flex: 1;
      min-width: 0;
      padding: 0.4rem 0.6rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface);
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
  `;
}

customElements.define('add-task-form', AddTaskForm);
