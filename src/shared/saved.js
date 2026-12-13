const key = 'style-atlas.saved';

export function readSaved() {
  try {
    const items = JSON.parse(localStorage.getItem(key) || '[]');
    return new Set(Array.isArray(items) ? items : []);
  } catch {
    return new Set();
  }
}

export function toggleSaved(id) {
  const saved = readSaved();
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  localStorage.setItem(key, JSON.stringify([...saved]));
  return saved;
}
