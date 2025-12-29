import { useReducer } from 'react';
import { useNewTask } from './useNewTask.js';
import { tasksReducer } from './tasksReducer.js';
import { createTasksApi } from './createTasksApi.js';
import { useRunOnce } from './useRunOnce.js';

export function useTasks( initialTasks )
{
  const { newTask } = useNewTask();

  const [ tasks, tasksDispatch ] = useReducer( tasksReducer, { initialTasks, newTask }, createInitialTasks );

  const tasksApi = useRunOnce( createTasksApi, { tasksDispatch, newTask });

  return { tasks, tasksApi };
}

function createInitialTasks({ initialTasks, newTask })
{
  return initialTasks.map( newTask );
}
