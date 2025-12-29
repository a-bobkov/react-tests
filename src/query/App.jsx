import { useState } from 'react';
import { QueryInput } from './QueryInput.jsx';
import { QueryResult } from './QueryResult.jsx';
import { getQueryData } from './data.js';
import './styles.css'

const initialQuery = 'a';

export default function App()
{
  console.log(`App`);

  const [queryUsers, setQueryUsers] = useState( createInitialQueryUsers );

  return (
    <>
      <QueryInput
        query={queryUsers.query}
        onChangeQuery={onChangeQuery}
      />
      <QueryResult
        queryUsers={queryUsers}
      />
    </>
  );

  function onChangeQuery(query)
  {
    console.log(`onChangeQuery: ${query}`);

    setQueryUsers( createQueryUsers( query ));
  }
}

function createInitialQueryUsers()
{
  return createQueryUsers( initialQuery );
}

function createQueryUsers(query)
{
  return {
    query: query,
    usersPromise: getQueryData(query),
  };
}
