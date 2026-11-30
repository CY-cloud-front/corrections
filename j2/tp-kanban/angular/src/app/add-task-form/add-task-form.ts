import { Component, output, signal } from '@angular/core';

@Component({
  selector: 'app-add-task-form',
  styleUrl: './add-task-form.css',
  templateUrl: './add-task-form.html',
})
export class AddTaskForm {
  add = output<string>();

  protected readonly title = signal('');

  protected handleAdd() {
    const trimmed = this.title().trim();
    if (!trimmed) return;
    this.add.emit(trimmed);
    this.title.set('');
  }
}
