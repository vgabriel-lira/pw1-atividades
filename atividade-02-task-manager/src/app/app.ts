import { Component, inject, signal } from '@angular/core';
import { TaskColumn } from './components/task-column/task-column';
import { TaskForm } from './components/task-form/task-form';
import { NewTask, TaskStatus } from './models/task';
import { TaskStore } from './services/task-store';

@Component({
  selector: 'app-root',
  imports: [TaskColumn, TaskForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly store = inject(TaskStore);

  protected readonly columns: { status: TaskStatus; title: string }[] = [
    { status: 'todo', title: 'Para fazer' },
    { status: 'doing', title: 'Em andamento' },
    { status: 'done', title: 'Concluídas' },
  ];

  protected readonly tasksByStatus = this.store.byStatus;

  protected readonly formOpen = signal(false);

  protected openForm(): void {
    this.formOpen.set(true);
  }

  protected closeForm(): void {
    this.formOpen.set(false);
  }

  protected addTask(task: NewTask): void {
    this.store.add(task);
  }

  protected removeTask(id: string): void {
    this.store.remove(id);
  }
}
