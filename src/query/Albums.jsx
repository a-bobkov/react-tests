export function Albums({ query, albums })
{
  return albums.length === 0
    ? <NoAlbums query={query} />
    : <ViewAlbums albums={albums} />
}

function NoAlbums({ query })
{
  return (
    <p>
      No matches for "{query}"
    </p>
  );
}

function ViewAlbums({ albums })
{
  return (
    <ul>
      {albums.map(album => (
        <li key={album.id}>
          <ViewAlbum album={album} />
        </li>
      ))}
    </ul>
  );
}

function ViewAlbum({ album })
{
  return (
    <>
      {album.title} ({album.year})
    </>
  );
}
