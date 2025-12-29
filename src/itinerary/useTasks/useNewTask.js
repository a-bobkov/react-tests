import { useRef } from 'react';
import { useRunOnce } from './useRunOnce.js';

export function useNewTask()
{
  const nextId = useRef(1 );

  return useRunOnce( createNewTaskApi, { nextId });
}

function createNewTaskApi({ nextId })
{
  return {
    newTask,
  };

  function newTask( task )
  {
    return {
      ...task,
      id: nextId.current++,
    };
  }
}
