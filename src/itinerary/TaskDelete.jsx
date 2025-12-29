export default function TaskDelete({taskId, onDeleteTask})
{
  console.log(`Rendering TaskDelete for ${ taskId }`);

  function onClickDelete()
  {
    onDeleteTask(taskId)
  }

  return (
    <button onClick={onClickDelete}>
      Delete
    </button>
  );
}
