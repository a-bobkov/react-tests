import { useTasks } from './useTasks/useTasks.js';
import { NotificationsProvider } from './notifications/NotificationsProvider.jsx';
import TaskAdd from './TaskAdd.jsx';
import TaskList from './TaskList.jsx';
import TaskCount from './TaskCount.jsx';
import initialTasks from './initialTasks.js';
import "./styles.css";

export default function App()
{
  const { tasks, tasksApi } = useTasks( initialTasks );

  return (
    <NotificationsProvider>
      <h1>Prague itinerary</h1>
      <TaskAdd
        onAddTask={ tasksApi.addTask }
      />
      <TaskList
        tasks={tasks}
        onChangeTask={ tasksApi.changeTask }
        onDeleteTask={ tasksApi.deleteTask }
      />
      <TaskCount
        tasks={tasks}
      />
    </NotificationsProvider>
  );
}
