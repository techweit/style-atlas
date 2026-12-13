from pathlib import Path
from sys import argv
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

dist = Path(argv[1])
downloads = dist / 'downloads'
downloads.mkdir(exist_ok=True)
for directory in sorted((dist / 'examples').iterdir()):
    with ZipFile(downloads / (directory.name + '.zip'), 'w') as archive:
        for source in sorted(directory.iterdir()):
            item = ZipInfo(source.name)
            item.compress_type = ZIP_DEFLATED
            item.external_attr = 0o644 << 16
            archive.writestr(item, source.read_bytes())
