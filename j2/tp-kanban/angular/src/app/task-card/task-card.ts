import { Component, input, output } from '@angular/core';
import { Task } from '../data/tasks';

@Component({
  selector: 'app-task-card',
  styleUrl: './task-card.css',
  templateUrl: './task-card.html',
})
export class TaskCard {
  task = input.required<Task>();

  // -1 for the previous column, 1 for the next one
  move = output<number>();
  remove = output();
}
