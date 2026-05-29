#!/usr/bin/env python3
import hashlib
import json
import mimetypes
import os
import re
import shutil
import sqlite3
import subprocess
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ASSET_DIR = ROOT / "assets" / "logos"
DB_PATH = ROOT / "logos.db"
MANIFEST_PATH = ROOT / "logo-manifest.js"

CURATED = {
    "b_pepsi": [
        ROOT / "assets" / "brands" / "pepsi.png",
        "https://commons.wikimedia.org/wiki/Special:Redirect/file/Pepsi_2023.svg?width=512",
    ],
    "b_coke": [
        ROOT / "assets" / "brands" / "coca-cola-bottle.png",
        "https://commons.wikimedia.org/wiki/Special:Redirect/file/Coca-Cola_glass_bottle.png?width=512",
    ],
}


def read_nodes():
    data_text = (ROOT / "data.js").read_text(encoding="utf-8")
    nodes = {}
    for match in re.finditer(r"\{\s*id:\s*\"([^\"]+)\"\s*,\s*label:\s*\"([^\"]+)\"\s*,\s*type:\s*\"([^\"]+)\"", data_text):
        nodes[match.group(1)] = {
            "id": match.group(1),
            "label": match.group(2),
            "type": match.group(3),
        }
    return nodes


def read_domains():
    text = (ROOT / "logos.js").read_text(encoding="utf-8")
    return dict(re.findall(r"^\s*([a-zA-Z0-9_]+):\s*\"([^\"]+)\"", text, flags=re.MULTILINE))


def source_urls(node_id, domain):
    urls = []
    for item in CURATED.get(node_id, []):
      urls.append(str(item))
    if domain:
        urls.extend([
            f"https://logo.clearbit.com/{domain}",
            f"https://www.google.com/s2/favicons?domain={domain}&sz=256",
            f"https://icons.duckduckgo.com/ip3/{domain}.ico",
        ])
    return urls


def ext_for_file(path):
    guessed = mimetypes.guess_type(str(path))[0] or ""
    if "png" in guessed:
        return ".png"
    if "jpeg" in guessed or "jpg" in guessed:
        return ".jpg"
    if "svg" in guessed:
        return ".svg"
    if "icon" in guessed or str(path).lower().endswith(".ico"):
        return ".ico"
    return path.suffix or ".img"


def ext_for_download(headers, url):
    lower = (headers + "\n" + url).lower()
    if "image/png" in lower or ".png" in lower:
        return ".png"
    if "image/jpeg" in lower or "image/jpg" in lower or ".jpg" in lower or ".jpeg" in lower:
        return ".jpg"
    if "image/svg" in lower or ".svg" in lower:
        return ".svg"
    if "image/x-icon" in lower or "image/vnd.microsoft.icon" in lower or ".ico" in lower:
        return ".ico"
    return ".img"


def copy_local(node_id, src):
    source = Path(src)
    if not source.exists() or source.stat().st_size == 0:
        return None
    digest = hashlib.sha1(source.read_bytes()).hexdigest()[:10]
    ext = ext_for_file(source)
    dest = ASSET_DIR / f"{node_id}-{digest}{ext}"
    if not dest.exists():
        shutil.copyfile(source, dest)
    return dest


def curl_download(node_id, url):
    tmp = ASSET_DIR / f".{node_id}.download"
    header_file = ASSET_DIR / f".{node_id}.headers"
    for path in (tmp, header_file):
        if path.exists():
            path.unlink()

    result = subprocess.run(
        [
            "curl", "-L", "--fail", "--silent", "--show-error",
            "--max-time", "5", "--connect-timeout", "3", "--retry", "0",
            "-D", str(header_file), "-o", str(tmp), url,
        ],
        cwd=ROOT,
        text=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    if result.returncode != 0 or not tmp.exists() or tmp.stat().st_size < 80:
        for path in (tmp, header_file):
            if path.exists():
                path.unlink()
        return None

    headers = header_file.read_text(encoding="utf-8", errors="ignore") if header_file.exists() else ""
    ext = ext_for_download(headers, url)
    digest = hashlib.sha1(tmp.read_bytes()).hexdigest()[:10]
    dest = ASSET_DIR / f"{node_id}-{digest}{ext}"
    tmp.replace(dest)
    if header_file.exists():
        header_file.unlink()
    return dest


def cache_one(node_id, sources):
    for source in sources:
        if source.startswith("http://") or source.startswith("https://"):
            dest = curl_download(node_id, source)
        else:
            dest = copy_local(node_id, source)
        if dest:
            return source, dest
    return None, None


def relative(path):
    return path.relative_to(ROOT).as_posix()


def main():
    ASSET_DIR.mkdir(parents=True, exist_ok=True)
    nodes = read_nodes()
    domains = read_domains()

    con = sqlite3.connect(DB_PATH)
    con.execute("""
        create table if not exists logos (
            node_id text primary key,
            label text not null,
            node_type text not null,
            domain text,
            local_path text,
            source_url text,
            status text not null,
            updated_at text not null default current_timestamp
        )
    """)

    manifest = {}
    ok = 0
    failed = 0
    for node_id, node in nodes.items():
        domain = domains.get(node_id)
        sources = source_urls(node_id, domain)
        source, dest = cache_one(node_id, sources)
        status = "cached" if dest else "missing"
        if dest:
            ok += 1
            manifest[node_id] = {
                "src": relative(dest),
                "label": node["label"],
                "domain": domain,
            }
        else:
            failed += 1

        con.execute(
            """
            insert into logos (node_id, label, node_type, domain, local_path, source_url, status, updated_at)
            values (?, ?, ?, ?, ?, ?, ?, current_timestamp)
            on conflict(node_id) do update set
              label=excluded.label,
              node_type=excluded.node_type,
              domain=excluded.domain,
              local_path=excluded.local_path,
              source_url=excluded.source_url,
              status=excluded.status,
              updated_at=current_timestamp
            """,
            (
                node_id,
                node["label"],
                node["type"],
                domain,
                relative(dest) if dest else None,
                source,
                status,
            ),
        )
        con.commit()
        print(f"{status:7} {node_id:24} {node['label']}", flush=True)

    MANIFEST_PATH.write_text(
        "window.LOGO_ASSETS = " + json.dumps(manifest, indent=2, sort_keys=True) + ";\n",
        encoding="utf-8",
    )
    con.close()
    print(f"\nCached {ok} logos, missing {failed}.")
    print(f"Wrote {relative(DB_PATH)} and {relative(MANIFEST_PATH)}.")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(130)
