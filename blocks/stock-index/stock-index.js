
export default function decorate(block) {
  // Read rows authored in DA.live
  const rows = [...block.children];

  const indices = rows
    .map((row) => {
      const cells = [...row.children];

      if (cells.length < 2) return null;

      return {
        name: cells[0].textContent.trim(),
        value: cells[1].textContent.trim(),
      };
    })
    .filter((item) => item && item.name && item.value);

  // Create Stock Index UI
  const container = document.createElement('div');
  container.className = 'stock-index';

  const heading = document.createElement('h2');
  heading.textContent = 'Stock Indices';

  const list = document.createElement('div');
  list.className = 'stock-index-list';

  indices.forEach((index) => {
    const item = document.createElement('div');
    item.className = 'stock-item';

    const name = document.createElement('span');
    name.className = 'stock-name';
    name.textContent = index.name;

    const value = document.createElement('span');
    value.className = 'stock-value';
    value.textContent = index.value;

    item.append(name, value);
    list.append(item);
  });

  container.append(heading, list);

  block.replaceChildren(container);
}
