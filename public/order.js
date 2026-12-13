function orderedStyles(catalog) {
  const groups = [catalog.print, catalog.surface, catalog.digital];
  const featured = ['swiss','glass','editorial','neubrutalism','bauhaus','terminal','bento','synthwave','neumorphism','pixel'];
  const rest = Array.from({length: Math.max(...groups.map(group => group.length))}, (_, i) => groups.map(group => group[i]?.id)).flat();
  const records = new Map(groups.flat().map(style => [style.id, style]));
  return [...new Set([...featured, ...rest])].map(id => records.get(id)).filter(Boolean);
}
if (typeof module !== 'undefined') module.exports = orderedStyles;
