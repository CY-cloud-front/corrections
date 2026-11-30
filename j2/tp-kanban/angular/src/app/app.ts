import { Component, computed, effect, signal } from '@angular/core';
import { NewTask, Status, Task, tags, tasks as initialTasks } from './data/tasks';
import { TaskColumn } from './task-column/task-column';

const statuses: { status: Status; title: string }[] = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
];

const storageKey = 'kanban-tasks';

// Saved tasks if there are any, the starting tasks otherwise
function loadTasks(): Task[] {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : initialTasks;
  } catch {
    return initialTasks;
  }
}

@Component({
  imports: [TaskColumn],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly tags = tags;

  protected readonly tasks = signal<Task[]>(loadTasks());
  protected readonly search = signal('');
  protected readonly tag = signal('');

  // Runs again each time the tasks change
  private readonly saveTasks = effect(() => {
    localStorage.setItem(storageKey, JSON.stringify(this.tasks()));
  });

  // Derived from the signals, never stored
  protected readonly visibleTasks = computed(() =>
    this.tasks().filter(
      (task) =>
        task.title.toLowerCase().includes(this.search().toLowerCase()) &&
        (this.tag() === '' || task.tag === this.tag()),
    ),
  );

  // Each column gets only the tasks of its status
  protected readonly columns = computed(() =>
    statuses.map((column) => ({
      ...column,
      // filter already returns a new array, so sorting it leaves the tasks untouched
      tasks: this.visibleTasks()
        .filter((task) => task.status === column.status)
        .sort((a, b) => a.title.localeCompare(b.title, 'fr')),
    })),
  );

  protected readonly summary = computed(() => {
    const total = this.tasks().length;
    const done = this.tasks().filter((task) => task.status === 'done').length;
    return `${total} ${total > 1 ? 'tâches' : 'tâche'}, dont ${done} ${done > 1 ? 'terminées' : 'terminée'}`;
  });

  protected addTask(fields: NewTask) {
    const newTask: Task = { id: Date.now(), ...fields, status: 'todo' };
    this.tasks.update((tasks) => [...tasks, newTask]);
  }

  protected moveTask({ id, direction }: { id: number; direction: number }) {
    const order = statuses.map((column) => column.status);
    this.tasks.update((tasks) =>
      tasks.map((task) => {
        if (task.id !== id) return task;
        const next = order[order.indexOf(task.status) + direction];
        return { ...task, status: next };
      }),
    );
  }

  protected resetFilters() {
    this.search.set('');
    this.tag.set('');
  }

  protected setStatus(id: number, status: Status) {
    this.tasks.update((tasks) => tasks.map((task) => (task.id === id ? { ...task, status } : task)));
  }

  protected removeTask(id: number) {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }
}
