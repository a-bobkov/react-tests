export default function TaskDone({isDone, onChangeDone, taskId})
{
  console.log(`Rendering TaskDone for ${ taskId }`);

  function onChange(event)
  {
    const checked = event.target.checked;

    onChangeDone( checked );
  }

  return (
    <input
      type="checkbox"
      checked={isDone}
      onChange={onChange}
    />
  );
}
