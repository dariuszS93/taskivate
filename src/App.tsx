import TaskList from './components/TaskList.tsx';
import { TaskStats } from './components/TaskStats.tsx';
import { useTasks } from './hooks/useTasks.ts';

function App() {
  const { tasks, streak, addTask, deleteTask, toggleTask } = useTasks();

  return (
    <div>
      <h1>Taskivate</h1>
      <TaskStats tasks={tasks} streak={streak} />
      <TaskList
        tasks={tasks}
        addTask={addTask}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />
    </div>
  );
}

export default App;
