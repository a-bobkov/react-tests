import { useState } from 'react';

export function QueryInput({query, onChangeQuery})
{
  console.log(`QueryInput: ${ query }`);

  const [text, setText] = useState(query);

  return (
    <>
      <label>
        Search albums:
        <input value={text} onChange={onChange} />
      </label>
    </>
  );

  function onChange(event)
  {
    const newText = event.target.value
    setText(newText);
    onChangeQuery(newText);
  }
}
