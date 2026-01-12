import { Task } from '../types/task.ts';
import { useTaskStats } from '../hooks/useTaskStats.ts';
import { Streak } from '../types/streak.ts';

type Props = {
  tasks: Task[];
  streak: Streak;
};

export const TaskStats = ({ tasks, streak }: Props) => {
  const stats = useTaskStats(tasks);

  return (
    <div style={{ marginBottom: '1rem' }}>
      <p>
        {stats.completed} / {stats.total} tasks completed
      </p>
      <p>Completion: {stats.completionRate}%</p>

      <hr />

      <p>🔥 Current streak: {streak.current} day(s)</p>
      <p>🏆 Best streak: {streak.best} day(s)</p>

      {streak.lastCompletedDate && (
        <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>
          Last completed: {streak.lastCompletedDate}
        </p>
      )}

      <hr />
    </div>
  );
};
