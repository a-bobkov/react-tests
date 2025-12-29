export async function getQueryData( query )
{
  console.log(`getQueryData: ${ query }`);

  const result = await getData(`/search?q=${ query }`);

  console.log(`promise resolved for: ${ query }`);

  return result;
}

async function getData(url)
{
  if (url.startsWith('/search?q='))
  {
    return await getSearchResults(url.slice('/search?q='.length));
  }

  throw Error('Not implemented');
}

async function getSearchResults(query)
{
  await delay(2000);

  const allAlbums = [{
    id: 13,
    title: 'Let It Be',
    year: 1970
  }, {
    id: 12,
    title: 'Abbey Road',
    year: 1969
  }, {
    id: 11,
    title: 'Yellow Submarine',
    year: 1969
  }, {
    id: 10,
    title: 'The Beatles',
    year: 1968
  }, {
    id: 9,
    title: 'Magical Mystery Tour',
    year: 1967
  }, {
    id: 8,
    title: 'Sgt. Pepper\'s Lonely Hearts Club Band',
    year: 1967
  }, {
    id: 7,
    title: 'Revolver',
    year: 1966
  }, {
    id: 6,
    title: 'Rubber Soul',
    year: 1965
  }, {
    id: 5,
    title: 'Help!',
    year: 1965
  }, {
    id: 4,
    title: 'Beatles For Sale',
    year: 1964
  }, {
    id: 3,
    title: 'A Hard Day\'s Night',
    year: 1964
  }, {
    id: 2,
    title: 'With The Beatles',
    year: 1963
  }, {
    id: 1,
    title: 'Please Please Me',
    year: 1963
  }];

  return filterAlbums(allAlbums, query.trim().toLowerCase());
}

function filterAlbums(albums, query)
{
  return albums.filter(album =>
  {
    const lowerTitle = album.title.toLowerCase();

    return (
      lowerTitle.startsWith(query) ||
      lowerTitle.indexOf(' ' + query) !== -1
    )
  });
}

async function delay(ms)
{
  return await new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}