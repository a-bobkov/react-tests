import { useState } from 'react';

const initialText = '';

export default function TaskAdd({ onAddTask })
{
  console.log(`Rendering TaskAdd`);

  const [text, setText] = useState(initialText);

  function onChangeInput(event)
  {
    setText(event.target.value)
  }

  function onClickAdd()
  {
    onAddTask({
      text: text,
      done: false,
    });
    setText(initialText);
  }

  return (
    <>
      <input
        placeholder="Add task"
        value={text}
        onChange={onChangeInput}
      />
      <button onClick={onClickAdd}>
        Add
      </button>
    </>
  );
}
