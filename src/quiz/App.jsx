import { useState } from 'react';
import Answer from './Answer.jsx';
import AnswerError from './AnswerError.jsx';

export default function App()
{
  console.log(`App`);

  const [status, setStatus] = useState('typing');
  const [error, setError] = useState(null);

  if (status === 'success') {
    return <h1>That's right!</h1>
  }

  return (
    <>
      <h2>City quiz</h2>
      <p>
        In which city is there a billboard that turns air into drinkable water?
      </p>
      <Answer
        onAnswer={onAnswer}
        isDisabled={status === 'submitting'}
      />
      <AnswerError
        error={error}
      />
    </>
  );

  async function onAnswer(answer) {
    try {
      console.log(`Before setStatus submitting`);
      setStatus('submitting');
      console.log(`Before setError null`);
      setError(null);
      await submitForm(answer);
      console.log(`Before setStatus success`);
      setStatus('success');
    } catch (err) {
      console.log(`Before setStatus typing`);
      setStatus('typing');
      console.log(`Before setError err`);
      setError(err);
    }
  }
}

async function submitForm(answer)
{
  console.log(`Starting submitForm`);

  await delay(1500);

  console.log(`After delay`);

  let shouldError = answer.toLowerCase() !== 'lima'

  if (shouldError) {
    throw new Error('Good guess but a wrong answer. Try again!');
  }
}

function delay(delayMs)
{
  return new Promise(resolve => setTimeout(resolve, delayMs));
}
