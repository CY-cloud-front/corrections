import { Component, ElementRef, output, signal, viewChild } from '@angular/core';
import { NewTask, people, tags } from '../data/tasks';

@Component({
  selector: 'app-add-task-form',
  styleUrl: './add-task-form.css',
  templateUrl: './add-task-form.html',
})
export class AddTaskForm {
  add = output<NewTask>();

  protected readonly tags = tags;
  protected readonly people = people;

  protected readonly title = signal('');
  protected readonly tag = signal('');
  protected readonly assignee = signal('');

  private readonly titleInput = viewChild.required<ElementRef<HTMLInputElement>>('titleInput');

  // A form is submitted by the button and by the Enter key
  protected handleSubmit(event: Event) {
    event.preventDefault();
    const trimmed = this.title().trim();
    if (!trimmed) return;
    this.add.emit({ title: trimmed, tag: this.tag(), assignee: this.assignee() });
    this.title.set('');
    this.tag.set('');
    this.assignee.set('');
    this.titleInput().nativeElement.focus();
  }
}
