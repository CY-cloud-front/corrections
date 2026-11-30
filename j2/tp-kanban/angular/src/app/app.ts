import { Component, computed, signal } from '@angular/core';
import { Status, Task, tasks as initialTasks } from './data/tasks';
import { TaskColumn } from './task-column/task-column';

const statuses: { status: Status; title: string }[] = [
  { status: 'todo', title: 'À faire' },
  { status: 'doing', title: 'En cours' },
  { status: 'done', title: 'Fait' },
];

@Component({
  imports: [TaskColumn],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly tasks = signal<Task[]>(initialTasks);

  // Each column gets only the tasks of its status
  protected readonly columns = computed(() =>
    statuses.map((column) => ({
      ...column,
      tasks: this.tasks().filter((task) => task.status === column.status),
    })),
  );

  protected addTask(title: string) {
    const newTask: Task = { id: Date.now(), title, tag: '', assignee: '', status: 'todo' };
    this.tasks.update((tasks) => [...tasks, newTask]);
  }
}
