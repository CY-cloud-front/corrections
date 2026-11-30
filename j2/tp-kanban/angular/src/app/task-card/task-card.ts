import { Component, input } from '@angular/core';
import { Task } from '../data/tasks';

@Component({
  selector: 'app-task-card',
  styleUrl: './task-card.css',
  templateUrl: './task-card.html',
})
export class TaskCard {
  task = input.required<Task>();
}
