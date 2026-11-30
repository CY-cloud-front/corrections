import { Component, input } from '@angular/core';
import { Task } from '../data/tasks';
import { TaskCard } from '../task-card/task-card';

@Component({
  imports: [TaskCard],
  selector: 'app-task-column',
  styleUrl: './task-column.css',
  templateUrl: './task-column.html',
})
export class TaskColumn {
  title = input.required<string>();
  tasks = input.required<Task[]>();
}
