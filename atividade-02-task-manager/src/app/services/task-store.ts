import { computed, Injectable, signal } from '@angular/core';
import { NewTask, Task, TaskStatus } from '../models/task';

/** Data de hoje + n dias, no formato AAAA-MM-DD. */
function addDays(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

/** Tarefas iniciais (mesmas do app vanilla original). */
const SEED: Task[] = [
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
];

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private readonly _tasks = signal<Task[]>(SEED);

  readonly tasks = this._tasks.asReadonly();

  readonly byStatus = computed<Record<TaskStatus, Task[]>>(() => {
    const groups: Record<TaskStatus, Task[]> = { todo: [], doing: [], done: [] };
    for (const task of this._tasks()) {
      groups[task.status].push(task);
    }
    return groups;
  });

  add(input: NewTask): void {
    const task: Task = { id: crypto.randomUUID(), ...input, status: 'todo' };
    this._tasks.update((tasks) => [...tasks, task]);
  }

  remove(id: string): void {
    this._tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }
}
