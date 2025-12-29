import { use } from 'react';
import { Albums } from './Albums.jsx';

export function ResolvedQuery({ queryUsers: { query, usersPromise }})
{
  console.log(`RunQuery: ${ query }`);

  if (!usersPromise) {
    return null;
  }

  const albums = use(usersPromise);

  console.log(`after use for ${ query }: `, albums);

  return (
    <>
      <Albums query={query} albums={albums} />
    </>
  );
}
