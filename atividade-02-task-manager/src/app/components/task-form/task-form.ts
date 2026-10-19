import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  output,
  viewChild,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewTask, TaskLevel } from '../../models/task';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
})
export class TaskForm {
  private readonly fb = inject(NonNullableFormBuilder);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly created = output<NewTask>();

  readonly closed = output<void>();

  protected readonly form = this.fb.group({
    title: ['', Validators.required],
    due: ['', Validators.required],
    level: this.fb.control<TaskLevel>('low'),
    desc: [''],
  });

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.created.emit(this.form.getRawValue());
    this.dialog().nativeElement.close();
  }

  protected cancel(): void {
    this.dialog().nativeElement.close();
  }
}
