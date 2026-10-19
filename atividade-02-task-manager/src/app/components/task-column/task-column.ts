import { Component, input, output } from '@angular/core';
import { Task, TaskStatus } from '../../models/task';
import { TaskCard } from '../task-card/task-card';

@Component({
  selector: 'app-task-column',
  imports: [TaskCard],
  templateUrl: './task-column.html',
})
export class TaskColumn {
  readonly title = input.required<string>();

  readonly status = input.required<TaskStatus>();

  readonly tasks = input.required<Task[]>();

  readonly removed = output<string>();
}
