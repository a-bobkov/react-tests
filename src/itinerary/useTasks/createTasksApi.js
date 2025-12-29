import { ADD, CHANGE, DELETE } from './tasksReducer.js';

export function createTasksApi({ tasksDispatch, newTask })
{
  return {
    addTask,
    changeTask,
    deleteTask,
  };

  function addTask( task )
  {
    tasksDispatch({
      type: ADD,
      task: newTask( task ),
    });
  }

  function changeTask( task )
  {
    tasksDispatch({
      type: CHANGE,
      task,
    });
  }

  function deleteTask( taskId )
  {
    tasksDispatch({
      type: DELETE,
      taskId,
    });
  }
}
