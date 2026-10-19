import { Component, computed, input, output } from '@angular/core';
import { Task, TaskLevel } from '../../models/task';

const LEVEL_LABELS: Record<TaskLevel, string> = {
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
};

/** Cor do indicador conforme a proximidade da data de término. */
function dueColor(due: string): string {
  const days = (new Date(due).getTime() - Date.now()) / 86_400_000;
  if (days < 0) return 'bg-gray-500';
  if (days <= 1) return 'bg-red-500';
  if (days <= 3) return 'bg-orange-400';
  if (days <= 7) return 'bg-yellow-300';
  return 'bg-green-400';
}

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.html',
})
export class TaskCard {
  readonly task = input.required<Task>();

  readonly removed = output<string>();

  protected readonly levelLabel = computed(() => LEVEL_LABELS[this.task().level]);

  protected readonly dueColor = computed(() => dueColor(this.task().due));
}
