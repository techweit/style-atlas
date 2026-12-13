export function normalize(text) {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
}

export function filterCatalog(catalog, filters, saved) {
  const { savedOnly, q, category, sort } = filters;
  const source = savedOnly ? catalog.filter((item) => saved.has(item.id)) : catalog;
  const words = normalize(q).split(/\s+/).filter(Boolean);
  const matches = source.filter((item) => {
    if (!words.length) return true;
    const text = normalize(
      [
        item.name,
        item.nameJa,
        item.category,
        item.description,
        item.example,
        ...item.tags,
        ...item.aliases,
      ].join(' '),
    );
    return words.every((word) => text.includes(word));
  });
  const counts = new Map(catalog.map((item) => [item.category, 0]));
  for (const item of matches) counts.set(item.category, counts.get(item.category) + 1);
  const items = category ? matches.filter((item) => item.category === category) : matches;
  if (sort === 'name') items.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  return { total: source.length, items, counts: [['', matches.length], ...counts] };
}
