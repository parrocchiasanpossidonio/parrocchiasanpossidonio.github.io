#!/usr/bin/env python3
import argparse
import json
import shutil
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
sys.dont_write_bytecode = True
sys.path.insert(0, str(REPO))
from build import validate

RESERVED_ROOT_NAMES = {
    'index.html',
    '404.html',
    '.nojekyll',
    'build-info.json',
    'robots.txt',
    'sitemap.xml',
    'favicon.ico',
    'og-image.png',
    'assets',
}


def reject_symlinks(path):
    path = path.absolute()
    for component in (path, *path.parents):
        if component.is_symlink():
            raise ValueError('Link simbolico non consentito: ' + str(component))


def check_html_document(html_path):
    html = html_path.read_text(encoding='utf-8').lower()
    if not all(tag in html for tag in ('<!doctype html', '<html', '</html>', '<head', '</head>', '<body', '</body>')):
        raise ValueError('HTML incompleto: ' + html_path.name)


def collect_dist_files(dist_dir):
    """Collect built static files from v3/dist safely, rejecting symlinks."""
    if dist_dir.is_symlink():
        raise ValueError('Link simbolico non consentito: ' + str(dist_dir))
    files = []
    for item in sorted(dist_dir.rglob('*')):
        if item.is_symlink():
            raise ValueError('Link simbolico non consentito: ' + str(item))
        if item.is_dir():
            continue
        rel = item.relative_to(dist_dir).as_posix()
        if any(part.startswith('.') for part in rel.split('/')):
            continue
        if item.suffix.lower() in ('.html', '.htm'):
            check_html_document(item)
        files.append((rel, item))
    return files


def package(root, destination, replace=False):
    reject_symlinks(root / 'contenuti.json')
    dist_dir = root / 'v3' / 'dist'
    use_dist = (dist_dir / 'index.html').is_file()
    if use_dist:
        reject_symlinks(dist_dir / 'index.html')
    else:
        reject_symlinks(root / 'output' / 'san-possidonio-v3.html')
    if replace:
        reject_symlinks(destination.parent)
    else:
        reject_symlinks(destination)
    root = root.resolve()
    if replace and destination.is_symlink():
        destination.unlink()
    destination = destination.resolve()
    if destination == root or (root in destination.parents and destination.parent != root):
        raise ValueError('Destinazione nella directory sorgente')
    if destination.exists():
        if not replace:
            raise ValueError('Destinazione già esistente')
        if destination.is_file():
            destination.unlink()
        else:
            shutil.rmtree(destination)
    if not destination.parent.is_dir():
        raise ValueError('Directory padre inesistente')
    data = json.loads((root / 'contenuti.json').read_text(encoding='utf-8'))
    validate(data)
    output = root / 'output'

    dist_files = []
    if use_dist:
        dist_files = collect_dist_files(dist_dir)
    else:
        check_html_document(output / 'san-possidonio-v3.html')

    dist_rel_set = {rel.lower() for rel, _ in dist_files}
    dist_root_files = {rel.lower() for rel, _ in dist_files if '/' not in rel}

    sources = []
    names = set()
    entries = [*data['volantini'], *(item for item in data['avvisi'] if 'file' in item)]
    for flyer in entries:
        name = flyer['file']
        if name in names:
            raise ValueError('Volantino duplicato: ' + name)
        names.add(name)
        parts = name.split('/')
        if (parts[0].lower() in RESERVED_ROOT_NAMES
                or name.lower() in dist_rel_set
                or parts[0].lower() in dist_root_files
                or any(rel.startswith(name.lower() + '/') for rel in dist_rel_set)
                or any(not p or p.startswith('.') or any(c in p for c in ('\\', ':', '%')) or any(ord(c) < 32 or ord(c) == 127 for c in p) for p in parts)
                or Path(name).suffix.lower() not in ('.pdf', '.png', '.jpg', '.jpeg', '.webp')):
            raise ValueError('Percorso volantino non valido')
        source = output
        for part in parts:
            source = source / part
            if source.is_symlink():
                raise ValueError('Link simbolico non consentito')
        if not source.is_file():
            raise ValueError('Volantino inesistente')
        sources.append((name, source))

    destination.mkdir()
    if use_dist:
        for rel, source in dist_files:
            target = destination / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, target)
    else:
        shutil.copyfile(output / 'san-possidonio-v3.html', destination / 'index.html')
    (destination / '.nojekyll').touch()
    for name, source in sources:
        target = destination / name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, target)
    imm_root = output / 'imm'
    if imm_root.is_symlink():
        raise ValueError('Link simbolico non consentito: imm')
    if imm_root.is_dir():
        for folder in sorted(imm_root.iterdir(), key=lambda p: p.name):
            if folder.is_symlink():
                raise ValueError('Link simbolico non consentito')
            if not folder.is_dir() or folder.name.startswith('.'):
                continue
            for item in sorted(folder.iterdir(), key=lambda p: p.name):
                if item.is_symlink():
                    raise ValueError('Link simbolico non consentito')
                if not item.is_file() or item.name.startswith('.'):
                    continue
                if item.suffix.lower() not in ('.pdf', '.png', '.jpg', '.jpeg', '.webp'):
                    continue
                target = destination / 'imm' / folder.name / item.name
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(item, target)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--root', type=Path, default=REPO)
    parser.add_argument('--destination', type=Path)
    parser.add_argument('--replace', action='store_true', help='Sostituisce la cartella di destinazione se già esistente')
    args = parser.parse_args()
    package(args.root, args.destination or args.root / '_site', replace=args.replace)


if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError, UnicodeError) as exc:
        print('Errore: ' + str(exc), file=sys.stderr)
        sys.exit(1)
