import {memo, useState} from 'react';
import TaskDone from './TaskDone.jsx';
import TaskEdit from './TaskEdit.jsx';
import TaskView from './TaskView.jsx';
import TaskDelete from './TaskDelete.jsx';


export const Task = memo(function Task({ task, onChangeTask, onDeleteTask })
{
  // 'use memo';

  console.log(`Rendering Task for ${ task.id }`);

  const [isEditing, setIsEditing] = useState(false);

  function onChangeDone(checked)
  {
    onChangeTask({
      ...task,
      done: checked,
    });
  }

  function onSaveName(name)
  {
    onChangeTask({
      ...task,
      text: name,
    });
    setIsEditing(false);
  }

  function onEditName()
  {
    setIsEditing(true);
  }

  return (
    <>
      <TaskDone
        isDone={task.done}
        onChangeDone={onChangeDone}
        taskId={task.id}
      />
      {isEditing ? (
        <TaskEdit
          name={task.text}
          onSaveName={onSaveName}
        />
      ) : (
        <TaskView
          name={task.text}
          onEditName={onEditName}
        />
      )}
      <TaskDelete
        taskId={task.id}
        onDeleteTask={onDeleteTask}
      />
    </>
  );
});
