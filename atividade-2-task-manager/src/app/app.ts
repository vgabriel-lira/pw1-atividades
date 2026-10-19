import { Component, computed, signal } from '@angular/core';
import { TaskCard } from './components/task-card/task-card';
import { TaskForm } from './components/task-form/task-form';
import { NewTask, Task } from './task.model';

function addDays(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

@Component({
  selector: 'app-root',
  imports: [TaskCard, TaskForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly tasks = signal<Task[]>([
    {
      id: '1',
      title: 'Ler capítulo 3 de Algoritmos',
      due: addDays(2),
      level: 'high',
      desc: 'Priorizar exercícios 3.1-3.5',
      status: 'todo',
    },
    {
      id: '2',
      title: 'Resolver lista de TS',
      due: addDays(5),
      level: 'medium',
      desc: 'Atenção a generics',
      status: 'doing',
    },
    {
      id: '3',
      title: 'Revisão rápida: HTML/CSS',
      due: addDays(10),
      level: 'low',
      desc: '30 minutos',
      status: 'done',
    },
  ]);

  protected readonly formOpen = signal(false);

  protected readonly todoTasks = computed(() =>
    this.tasks().filter((task) => task.status === 'todo'),
  );

  protected readonly doingTasks = computed(() =>
    this.tasks().filter((task) => task.status === 'doing'),
  );

  protected readonly doneTasks = computed(() =>
    this.tasks().filter((task) => task.status === 'done'),
  );

  protected addTask(task: NewTask): void {
    this.tasks.update((tasks) => [
      ...tasks,
      { id: crypto.randomUUID(), ...task, status: 'todo' },
    ]);
  }

  protected removeTask(id: string): void {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }

  protected closeForm(): void {
    this.formOpen.set(false);
  }
}
