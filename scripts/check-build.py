"""Verify a clean static build, including project-relative routes and standalone ZIPs."""
import json
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from zipfile import ZipFile

DIST = Path(__file__).resolve().parents[1] / 'dist'
BASE = 'https://example.org/style-atlas/'


class Links(HTMLParser):
    def __init__(self, page):
        super().__init__()
        self.page = page
        self.feed(page.read_text(encoding='utf-8'))
        self.close()

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name not in ('src', 'href') or not value or value.startswith(('#', 'https:', 'data:', 'mailto:')):
                continue
            target = urljoin(BASE + self.page.relative_to(DIST).as_posix(), value)
            assert target.startswith(BASE), (self.page, value)
            file = DIST / urlsplit(target[len(BASE):]).path
            if file.is_dir():
                file /= 'index.html'
            assert file.is_file(), (self.page, value, file)


def verify():
    data = (DIST / 'catalog.js').read_text(encoding='utf-8')
    catalog = json.loads(data.split('=', 1)[1].strip().removesuffix(';'))
    ids = [item['id'] for group in catalog.values() for item in group]
    assert ids and len(ids) == len(set(ids))
    assert {p.stem for p in (DIST / 'downloads').glob('*.zip')} == set(ids)
    for page in DIST.rglob('*.html'):
        Links(page)
    for slug in ids:
        sample = DIST / 'examples' / slug
        page = (DIST / 'demo' / slug / 'index.html').read_text(encoding='utf-8')
        assert page.count('<atlas-navigation') == 1 and '../../downloads/' + slug + '.zip' in page, slug
        assert not re.search(r'{{\w+}}', page), slug
        assert (DIST / 'specimens' / (slug + '.svg')).read_bytes() == (sample / 'specimen.svg').read_bytes()
        with ZipFile(DIST / 'downloads' / (slug + '.zip')) as bundle:
            assert {'index.html', 'style.css', 'demo.js'} <= set(bundle.namelist())
            assert set(bundle.namelist()) == {p.name for p in sample.iterdir()}
            for name in bundle.namelist():
                assert bundle.read(name) == (sample / name).read_bytes()
            assert b'<atlas-navigation' not in bundle.read('index.html')
            for asset in re.findall(r'url\([\x22\x27]?\./([^\x22\x27)]+)', bundle.read('style.css').decode()):
                assert asset in bundle.namelist(), (slug, asset)
    print(f'Checked links, specimens and standalone ZIPs for {len(ids)} demos.')


if __name__ == '__main__':
    verify()
