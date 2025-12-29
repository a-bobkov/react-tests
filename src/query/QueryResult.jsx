import { Suspense, useDeferredValue } from 'react';
import { ResolvedQuery } from './ResolvedQuery.jsx';

export function QueryResult({ queryUsers })
{
  console.log(`QueryResult: ${ queryUsers.query }`);

  const deferredQueryUsers = useDeferredValue(queryUsers);

  return (
    <>
      <Suspense fallback={<Loading />}>
        <ResolvedQuery queryUsers={deferredQueryUsers} />
      </Suspense>
    </>
  );
}

function Loading()
{
  console.log(`Loading`);

  return (
    <>
      <h2>Loading...</h2>
    </>
  );
}
