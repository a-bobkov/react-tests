export const ADD = 'add';
export const CHANGE = 'change';
export const DELETE = 'delete';

export function tasksReducer( tasks, action )
{
  switch ( action.type )
  {
    case ADD:
    {
      return [ ...tasks, action.task ];
    }
    case CHANGE:
    {
      return tasks.map( task =>
        task.id === action.task.id ? action.task : task
      );
    }
    case DELETE:
    {
      return tasks.filter( task =>
        task.id !== action.taskId
      );
    }
  }
}
