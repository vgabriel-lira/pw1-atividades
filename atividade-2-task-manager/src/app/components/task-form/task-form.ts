import { afterNextRender, Component, ElementRef, output, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTask } from '../../task.model';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.html',
})
export class TaskForm {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly created = output<NewTask>();

  readonly closed = output<void>();

  protected readonly task: NewTask = {
    title: '',
    due: '',
    level: 'low',
    desc: '',
  };

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }

  protected save(): void {
    if (!this.task.title || !this.task.due) return;

    this.created.emit({ ...this.task });
    this.dialog().nativeElement.close();
  }

  protected cancel(): void {
    this.dialog().nativeElement.close();
  }
}
