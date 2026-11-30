import { Component } from '@angular/core';
import { tasks } from './data/tasks';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    console.log(tasks);
  }
}
