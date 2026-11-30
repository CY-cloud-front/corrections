import { Component, input, output } from '@angular/core';
import { NewTask, Task } from '../data/tasks';
import { AddTaskForm } from '../add-task-form/add-task-form';
import { TaskCard } from '../task-card/task-card';

@Component({
  imports: [AddTaskForm, TaskCard],
  selector: 'app-task-column',
  styleUrl: './task-column.css',
  templateUrl: './task-column.html',
})
export class TaskColumn {
  title = input.required<string>();
  tasks = input.required<Task[]>();
  withForm = input(false);

  // The column only passes the events on to its parent
  add = output<NewTask>();
  move = output<{ id: number; direction: number }>();
  remove = output<number>();
  dropTask = output<number>();

  // The browser only allows a drop where dragover is cancelled
  protected handleDrop(event: DragEvent) {
    event.preventDefault();
    this.dropTask.emit(Number(event.dataTransfer?.getData('text/plain')));
  }
}
