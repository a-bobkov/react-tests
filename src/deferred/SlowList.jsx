import { memo } from 'react';

const LIST_COUNT = 250;

export const SlowList = memo(function SlowList({ text })
{
  console.log(`SlowList: ${text}`);

  const items = Array(LIST_COUNT).fill().map((val, idx) =>
    <SlowItem key={idx} text={text} />
  )

  return (
    <ul className="items">
      {items}
    </ul>
  );
});

function SlowItem({ text })
{
  console.log(`SlowItem: ${text}`);

  let startTime = performance.now();

  while (performance.now() - startTime < 1) {
    // Do nothing for 1 ms per item to emulate extremely slow code
  }

  return (
    <li className="item">
      Text: {text}
    </li>
  )
}
