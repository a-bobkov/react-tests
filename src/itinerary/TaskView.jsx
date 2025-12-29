export default function TaskView({name, onEditName})
{
  console.log(`Rendering TaskView for ${ name }`);

  return (
    <>
      {name}
      <button onClick={onEditName}>
        Edit
      </button>
    </>
  );
}
