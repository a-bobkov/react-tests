import { useState, useDeferredValue } from 'react';
import { TextInput } from './TextInput.jsx';
import { SlowList } from './SlowList.jsx';
import "./styles.css";

export default function App()
{
  console.log(`App`);

  const [text, setText] = useState('');
  const deferredText = useDeferredValue(text);

  console.log(`deferredText: ${ deferredText }`);

  return (
    <>
      <TextInput
        text={text}
        setText={setText}
      />
      <SlowList text={deferredText} />
    </>
  );
}
