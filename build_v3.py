"""Build the static pre-rendered website locally, matching the GitHub Pages build."""
import json
import os
import shutil
import subprocess
import sys
import tempfile
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent
IMM_EXTENSIONS = {'.png', '.jpg', '.jpeg', '.webp'}


def collect_imm_galleries(root):
    """Discover image files inside output/imm/<folder>, preserving optional title/description."""
    root = Path(root)
    target = root / 'v3/src/data/gallerie.json'
    existing = {}
    if target.is_file():
        try:
            prev = json.loads(target.read_text(encoding='utf-8'))
            if isinstance(prev, dict):
                for entries in prev.values():
                    if isinstance(entries, list):
                        for entry in entries:
                            if isinstance(entry, dict) and isinstance(entry.get('file'), str):
                                existing[entry['file']] = entry
        except (OSError, ValueError):
            existing = {}

    imm_dir = root / 'output/imm'
    galleries = {}
    if imm_dir.is_dir() and not imm_dir.is_symlink():
        for folder in sorted(imm_dir.iterdir(), key=lambda p: p.name.lower()):
            if not folder.is_dir() or folder.is_symlink() or folder.name.startswith('.'):
                continue
            files = []
            for item in sorted(folder.iterdir(), key=lambda p: p.name.lower()):
                if item.is_file() and not item.is_symlink() and not item.name.startswith('.') and item.suffix.lower() in IMM_EXTENSIONS:
                    rel = f'imm/{folder.name}/{item.name}'
                    entry = {'file': rel}
                    prev_entry = existing.get(rel, {})
                    for key in ('titolo', 'descrizione'):
                        val = prev_entry.get(key)
                        if isinstance(val, str) and val.strip():
                            entry[key] = val.strip()
                    files.append(entry)
            galleries[folder.name] = files
    if target.parent.is_dir():
        target.write_text(json.dumps(galleries, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return galleries


def validate_content(root):
    """Reuse the canonical compiler's schema, URL and document checks."""
    root = Path(root)
    with tempfile.TemporaryDirectory(prefix='parish-content-preflight-') as directory:
        result = subprocess.run(
            [sys.executable, str(root / 'build.py'),
             '--data', str(root / 'contenuti.json'),
             '--template', str(root / 'templates/site-v2.html'),
             '--output', str(Path(directory) / 'validated.html')],
            capture_output=True, text=True,
        )
        if result.returncode:
            raise ValueError(result.stderr.strip() or 'Contenuti non validi')


def publish_built_html(source, target):
    """Replace just the local HTML atomically after the entire frontend build succeeds."""
    source, target = Path(source), Path(target)
    if target.is_symlink() or (target.exists() and not target.is_file()):
        raise ValueError('La destinazione non è un file regolare')
    contents = source.read_bytes()
    if b'<html' not in contents or not contents.rstrip().endswith(b'</html>'):
        raise ValueError('La build non contiene un HTML completo')
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(dir=target.parent, prefix='.v3-build-', delete=False) as stream:
            temporary = Path(stream.name)
            stream.write(contents)
        os.replace(temporary, target)
        temporary = None
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


def validate_frontend_content(root):
    """Execute the same adapter that the browser will use before bundling."""
    result = subprocess.run(
        ['node', str(Path(root) / 'v3/scripts/validate-content.mjs')],
        capture_output=True, text=True,
    )
    if result.returncode:
        raise ValueError(result.stderr.strip() or 'Contenuti frontend non validi')


def build_project(root=ROOT):
    """Validate canonical data, typecheck, build multi-file bundle, and pre-render all routes."""
    root = Path(root)
    validate_content(root)
    validate_frontend_content(root)
    collect_imm_galleries(root)
    frontend = root / 'v3'
    modules = frontend / 'node_modules'
    typecheck = modules / 'typescript/bin/tsc'
    vite = modules / 'vite/bin/vite.js'
    prerender = frontend / 'scripts/prerender.mjs'
    if not typecheck.is_file() or not vite.is_file():
        raise ValueError('Dipendenze mancanti: dalla cartella v3 eseguire npm ci --ignore-scripts --no-audit --no-fund')
    if not prerender.is_file():
        raise ValueError('Script di pre-rendering mancante: ' + str(prerender))

    subprocess.run(['node', str(typecheck), '--noEmit', '-p', str(frontend / 'tsconfig.json')], cwd=frontend, check=True)

    dist_dir = frontend / 'dist'
    ssr_dir = frontend / '.ssr-dist'
    if dist_dir.exists():
        shutil.rmtree(dist_dir)
    if ssr_dir.exists():
        shutil.rmtree(ssr_dir)

    build_env = os.environ.copy()
    build_env.setdefault('BUILD_DATE', date.today().isoformat())

    subprocess.run(['node', str(vite), 'build'], cwd=frontend, env=build_env, check=True)
    subprocess.run(
        ['node', str(vite), 'build', '--ssr', 'src/entry-server.tsx', '--outDir', '.ssr-dist'],
        cwd=frontend, env=build_env, check=True,
    )
    subprocess.run(['node', str(prerender)], cwd=frontend, env=build_env, check=True)

    output = root / 'output/san-possidonio-v3.html'
    publish_built_html(dist_dir / 'index.html', output)
    return dist_dir


if __name__ == '__main__':
    try:
        artifact = build_project()
        print('Creato localmente (identico alla build GitHub): ' + str(artifact))
        print('Per preparare la cartella completa _site: python scripts/package_pages.py --replace')
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        print('Errore: ' + str(error), file=sys.stderr)
        sys.exit(1)
