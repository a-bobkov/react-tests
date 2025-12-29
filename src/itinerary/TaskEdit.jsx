import { useState } from 'react';

export default function TaskEdit({name, onSaveName})
{
  console.log(`Rendering TaskEdit for ${ name }`);

  const [text, setText] = useState(name);

  function onChangeInput(event)
  {
    setText(event.target.value);
  }

  function onClickSave()
  {
    onSaveName(text);
  }

  return (
    <label>
      <input
        value={text}
        onChange={onChangeInput}
      />
      <button onClick={onClickSave}>
        Save
      </button>
    </label>
  );
}
