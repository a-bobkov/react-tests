export function TextInput({ text, setText })
{
  console.log(`TextInput: ${ text }`);

  return (
    <>
      <input value={text} onChange={onChange} />
    </>
  );

  function onChange(event)
  {
    setText(event.target.value);
  }
}
