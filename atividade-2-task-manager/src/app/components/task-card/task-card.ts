import { Component, computed, input, output } from '@angular/core';
import { Task, TaskLevel } from '../../task.model';

const NIVEIS: Record<TaskLevel, string> = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
};

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.html',
})
export class TaskCard {
  readonly task = input.required<Task>();

  readonly removed = output<string>();

  protected readonly nivel = computed(() => NIVEIS[this.task().level]);

  protected readonly cor = computed(() => {
    const dias = (new Date(this.task().due).getTime() - Date.now()) / 86400000;

    if (dias < 0) return 'bg-gray-500';
    if (dias <= 1) return 'bg-red-500';
    if (dias <= 3) return 'bg-orange-400';
    if (dias <= 7) return 'bg-yellow-300';
    return 'bg-green-400';
  });
}
