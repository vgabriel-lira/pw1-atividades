import { TestBed } from '@angular/core/testing';
import { TaskStore } from './task-store';

describe('TaskStore', () => {
  let store: TaskStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(TaskStore);
  });

  it('inicia com as três tarefas de exemplo', () => {
    expect(store.tasks()).toHaveLength(3);
    expect(store.byStatus().todo).toHaveLength(1);
    expect(store.byStatus().doing).toHaveLength(1);
    expect(store.byStatus().done).toHaveLength(1);
  });

  it('adiciona uma tarefa na coluna "todo"', () => {
    store.add({ title: 'Nova', due: '2026-12-31', level: 'low', desc: '' });

    expect(store.tasks()).toHaveLength(4);
    expect(store.byStatus().todo).toHaveLength(2);
    expect(store.byStatus().todo.at(-1)?.title).toBe('Nova');
  });

  it('remove uma tarefa pelo id', () => {
    const id = store.tasks()[0].id;

    store.remove(id);

    expect(store.tasks()).toHaveLength(2);
    expect(store.tasks().some((task) => task.id === id)).toBe(false);
  });
});
