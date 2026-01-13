import { useEffect, useReducer } from 'react';
import { Task } from '../types/task';
import { Streak } from '../types/streak.ts';
import { today, isYesterday } from '../utils/date.ts';

type TasksState = {
  tasks: Task[];
  streak: Streak;
};

const initialState: TasksState = {
  tasks: [],
  streak: {
    current: 0,
    best: 0,
    lastCompletedDate: null,
  },
};

type TaskAction =
  | { type: 'ADD_TASK'; payload: { text: string } }
  | { type: 'TOGGLE_TASK'; payload: { id: number } }
  | { type: 'DELETE_TASK'; payload: { id: number } };

const tasksReducer = (state: TasksState, action: TaskAction): TasksState => {
  const { tasks, streak } = state;

  switch (action.type) {
    case 'ADD_TASK': {
      const newTask = [
        ...tasks,
        { id: Date.now(), text: action.payload.text, completed: false },
      ];
      return { tasks: newTask, streak };
    }
    case 'TOGGLE_TASK': {
      const newTasks = tasks.map((task) =>
        task.id === action.payload.id
          ? { ...task, completed: !task.completed }
          : task,
      );

      const justCompleted =
        tasks.find((task) => task.id === action.payload.id)?.completed ===
        false;

      if (!justCompleted) {
        return { tasks: newTasks, streak };
      }

      const todayDate = today();

      if (streak.lastCompletedDate === todayDate) {
        return { tasks: newTasks, streak };
      }

      let newCurrent = 1;

      if (
        streak.lastCompletedDate &&
        isYesterday(streak.lastCompletedDate, todayDate)
      ) {
        newCurrent = streak.current + 1;
      }

      const newBest = Math.max(newCurrent, streak.best);

      return {
        tasks: newTasks,
        streak: {
          current: newCurrent,
          best: newBest,
          lastCompletedDate: todayDate,
        },
      };
    }
    case 'DELETE_TASK': {
      const newTasks = tasks.filter((task) => task.id !== action.payload.id);
      return { tasks: newTasks, streak };
    }
    default:
      return { tasks: tasks, streak };
  }
};

const STORAGE_KEY = 'taskivate.tasks';

const loadState = (): TasksState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;

    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed)) {
      return {
        tasks: parsed,
        streak: initialState.streak,
      };
    }
    return parsed;
  } catch {
    return initialState;
  }
};

export const useTasks = () => {
  const [state, dispatch] = useReducer(tasksReducer, initialState, loadState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addTask = (text: string) => {
    dispatch({ type: 'ADD_TASK', payload: { text } });
  };

  const toggleTask = (id: number) => {
    dispatch({ type: 'TOGGLE_TASK', payload: { id } });
  };

  const deleteTask = (id: number) => {
    dispatch({ type: 'DELETE_TASK', payload: { id } });
  };

  return {
    tasks: state.tasks,
    streak: state.streak,
    addTask,
    toggleTask,
    deleteTask,
  };
};

export { tasksReducer };
