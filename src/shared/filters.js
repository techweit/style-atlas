export function readFilters(params, categories) {
  return {
    savedOnly: params.get('view') === 'saved',
    q: params.get('q') || '',
    category: categories.has(params.get('category')) ? params.get('category') : '',
    sort: params.get('sort') === 'name' ? 'name' : 'default',
    layout: params.get('layout') === 'list' ? 'list' : 'grid',
  };
}

export function filterUrl(href, { savedOnly, q, category, sort, layout }) {
  const url = new URL(href);
  const params = {
    view: savedOnly ? 'saved' : '',
    q,
    category,
    sort: sort === 'name' ? sort : '',
    layout: layout === 'list' ? layout : '',
  };
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  return url;
}
