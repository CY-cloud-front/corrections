import { Component } from '@angular/core';
import { tasks } from './data/tasks';
import { TaskCard } from './task-card/task-card';

@Component({
  imports: [TaskCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly tasks = tasks;
}
