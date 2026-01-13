import { Task } from '../types/task.ts';
import { tasksReducer } from './useTasks.ts';
import { Streak } from '../types/streak.ts';

type TasksState = {
  tasks: Task[];
  streak: Streak;
};

const makeState = (
  tasks: Task[] = [],
  streak?: Partial<Streak>,
): TasksState => ({
  tasks,
  streak: {
    current: 0,
    best: 0,
    lastCompletedDate: null,
    ...streak,
  },
});

describe('tasksReducer', () => {
  it('adds a new task', () => {
    const initialState: TasksState = makeState();
    const dateNowSpy = jest.spyOn(Date, 'now').mockReturnValue(123);

    const result = tasksReducer(initialState, {
      type: 'ADD_TASK',
      payload: { text: 'Learn React' },
    });

    expect(result.tasks).toHaveLength(1);
    expect(result.tasks[0]).toMatchObject({
      id: 123,
      text: 'Learn React',
      completed: false,
    });
    expect(result.streak).toEqual(initialState.streak);

    dateNowSpy.mockRestore();
  });

  it('toggles task completion and update streak when task is completed', () => {
    const initialState: TasksState = makeState(
      [{ id: 1, text: 'New Task', completed: false }],
      { current: 0, best: 0, lastCompletedDate: null },
    );

    const result = tasksReducer(initialState, {
      type: 'TOGGLE_TASK',
      payload: { id: 1 },
    });

    expect(result.tasks[0].completed).toBe(true);

    expect(result.streak.current).toBe(1);
    expect(result.streak.best).toBe(1);
    expect(result.streak.lastCompletedDate).not.toBeNull();
  });

  it('toggles task completion without updating streak when task is uncompleted', () => {
    const initialState: TasksState = makeState(
      [{ id: 1, text: 'New Task', completed: true }],
      { current: 5, best: 10, lastCompletedDate: '2026-01-10' },
    );

    const result = tasksReducer(initialState, {
      type: 'TOGGLE_TASK',
      payload: { id: 1 },
    });

    expect(result.tasks[0].completed).toBe(false);
    expect(result.streak).toBe(initialState.streak);
  });

  it('deletes a task', () => {
    const initialState: TasksState = makeState([
      { id: 1, text: 'Task to delete', completed: true },
    ]);

    const result = tasksReducer(initialState, {
      type: 'DELETE_TASK',
      payload: { id: 1 },
    });

    expect(result.tasks).toHaveLength(0);

    expect(result.streak).toEqual(initialState.streak);
  });
});
