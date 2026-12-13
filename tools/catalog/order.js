export function orderCatalog(records) {
  const sorted = [...records].sort((a, b) => {
    const delta = (a.order ?? Infinity) - (b.order ?? Infinity);
    return delta || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  });
  return sorted.map((item, i) => {
    const prev = sorted.at(i - 1);
    const next = sorted[(i + 1) % sorted.length];
    return {
      ...item,
      number: String(i + 1).padStart(3, '0'),
      url: `./demo/${item.id}/`,
      download: `./downloads/${item.id}.zip`,
      thumbnail: `./specimens/${item.id}.${item.extension}`,
      prevId: prev.id,
      prevName: prev.name,
      nextId: next.id,
      nextName: next.name,
    };
  });
}

export function catalogEntry({
  id,
  name,
  nameJa,
  category,
  description,
  aliases,
  tags,
  example,
  thumbnail,
  url,
  number,
}) {
  return {
    id,
    name,
    nameJa,
    category,
    description,
    aliases,
    tags,
    example,
    thumbnail,
    url,
    number,
  };
}
