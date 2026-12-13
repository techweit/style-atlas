import { parse } from 'parse5';
import postcss from 'postcss';
import values from 'postcss-value-parser';
import { controls } from '../catalog/schema.js';

export function* elements(node, includeTemplates = true) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child, includeTemplates);
  if (includeTemplates && node.content) yield* elements(node.content);
}

export function attr(el, name) {
  return el.attrs.find((a) => a.name === name)?.value;
}

export function cssLinks(css) {
  const links = [];
  function collect(value) {
    values(value).walk((node) => {
      if (node.type === 'function' && node.value.toLowerCase() === 'url') {
        links.push(
          values.stringify(node.nodes, (n) => (n.type === 'string' ? n.value : undefined)).trim(),
        );
        return false;
      }
    });
  }
  const root = postcss.parse(css);
  root.walkDecls((decl) => collect(decl.value));
  root.walkAtRules('import', (rule) => {
    const first = values(rule.params).nodes[0];
    if (first?.type === 'string') links.push(first.value);
    else collect(rule.params);
  });
  return links;
}

export function* links(el) {
  for (const key of ['src', 'href', 'poster', 'action']) {
    const value = attr(el, key);
    if (value) yield value;
  }
  if (attr(el, 'srcset')) {
    for (const item of attr(el, 'srcset').split(',')) yield item.trim().split(/\s+/)[0];
  }
  if (el.tagName === 'style') yield* cssLinks(el.childNodes.map((child) => child.value).join(''));
  if (attr(el, 'style')?.includes('url(')) yield* cssLinks('a{' + attr(el, 'style') + '}');
}

function controlType(el) {
  // SVG <text> labels and inert template content are not form fields.
  if (el.namespaceURI !== 'http://www.w3.org/1999/xhtml') return;

  if (el.tagName === 'textarea') return 'text';
  if (el.tagName !== 'input')
    return ['button', 'select', 'details', 'dialog'].includes(el.tagName) ? el.tagName : undefined;
  const type = attr(el, 'type')?.toLowerCase() || 'text';
  if (['email', 'search', 'url', 'tel', 'password'].includes(type)) return 'text';
  if (['submit', 'reset'].includes(type)) return 'button';
  return type;
}

// Keep source offsets so adding the Atlas UI cannot reformat whitespace inside the demo.
export function inspect(html, dynamicControls = []) {
  const nodes = [...elements(parse(html, { sourceCodeLocationInfo: true }), false)];
  const all = (name) => nodes.filter((el) => el.tagName === name);
  const example = all('title')
    .find((el) => el.parentNode.tagName === 'head')
    ?.childNodes[0]?.value.trim();
  if (!example) throw Error('title が必要です');
  const targets = nodes.filter((el) => attr(el, 'data-atlas-nav') !== undefined);
  const candidates = targets.length ? targets : all('header');
  if (candidates.length !== 1 || !candidates[0].sourceCodeLocation?.endTag) {
    const lines = candidates.map((el) => el.sourceCodeLocation?.startLine).join(', ');
    throw Error(
      'data-atlas-nav を閉じタグのある要素1つに指定してください。候補行 ' + (lines || 'なし'),
    );
  }
  const body = all('body')[0].sourceCodeLocation;
  const head = all('head')[0].sourceCodeLocation;
  if (!head?.endTag || !body?.endTag) throw Error('head と body の開始・終了タグが必要です');
  const style = all('link').find(
    (el) => attr(el, 'rel') === 'stylesheet' && /^(?:\.\/)?style\.css$/.test(attr(el, 'href')),
  );
  if (!style) throw Error('style.css の link が必要です');
  if (all('base').length) throw Error('base 要素は使用できません');
  for (const script of all('script')) {
    if (
      attr(script, 'type') === 'module' ||
      (attr(script, 'src') && attr(script, 'defer') === undefined)
    ) {
      throw Error('単体で開けるよう外部 JS は通常の defer スクリプトにしてください');
    }
  }

  const present = new Set([...nodes.map(controlType), ...dynamicControls]);
  return {
    example,
    missing: controls.filter((type) => !present.has(type)),
    links: nodes.flatMap((el) =>
      [...links(el)].map((url) => ({ url, anchor: el.tagName === 'a' })),
    ),
    ids: new Set(nodes.map((el) => attr(el, 'id')).filter(Boolean)),
    nav: candidates[0].sourceCodeLocation.endTag.startOffset,
    css: style.sourceCodeLocation.startOffset,
    head: head.endTag.startOffset,
    footer: body.endTag.startOffset,
    scene: nodes.some((el) => el.tagName === 'body' && attr(el, 'data-scene') !== undefined)
      ? null
      : body.startTag.endOffset - 1,
    ignore: nodes
      .filter((el) =>
        ['link', 'img', 'source', 'video', 'audio', 'script', 'image'].includes(el.tagName),
      )
      .map((el) => el.sourceCodeLocation.startOffset + el.tagName.length + 1),
  };
}
