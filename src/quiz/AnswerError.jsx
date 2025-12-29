export default function AnswerError({error})
{
  console.log(`AnswerError: ${ error }`);

  return error !== null && (
    <p className="Error">
      {error.message}
    </p>
  );
}
