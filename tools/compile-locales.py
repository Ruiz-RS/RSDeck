"""Compile the 59 fragmented locale-*.js packs into per-language on-demand JSON bundles (lang-<code>.json)
and rebrand user-facing RSDeck references to RSDeck."""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
WWW = ROOT / "android/app/src/main/assets/www"


def rebrand_text(val: str) -> str:
    if not isinstance(val, str):
        return val
    # Preserve URLs / repo paths if any, rebrand UI product display name RSDeck -> RSDeck
    def repl(m: re.Match[str]) -> str:
        start = m.start()
        prefix = val[max(0, start - 20):start]
        if "ersinkoc/" in prefix or "github.io/" in prefix:
            return m.group(0)
        return "RSDeck"

    out = re.sub(r"\bRSDeck\b", repl, val)
    out = out.replace("rsdeck://", "rsdeck://")
    return out


def parse_pack(path: pathlib.Path) -> dict:
    text = path.read_text(encoding="utf-8")
    idx_assign = text.index("Object.assign")
    first_brace = text.index("{", idx_assign)
    # In pbNightMerge(window.RSDeckLocaleData || {}, { ... }) vs Object.assign(window.RSDeckLocaleData || {}, { ... })
    second_brace = text.index("{", first_brace + 1)
    end_brace = text.rindex("}")
    raw_json = text[second_brace : end_brace + 1]
    return json.loads(raw_json)


def main() -> None:
    index_html = (WWW / "index.html").read_text(encoding="utf-8")
    ordered_files = re.findall(r'<script src="(locale-[\w-]+\.js)"></script>', index_html)
    if not ordered_files:
        # Already migrated: check backup or glob
        ordered_files = sorted(p.name for p in WWW.glob("locale-*.js"))
    print(f"Merging {len(ordered_files)} locale packs in exact load order...")

    merged: dict[str, dict[str, dict[str, str]]] = {}
    for fname in ordered_files:
        fpath = WWW / fname
        if not fpath.exists():
            continue
        data = parse_pack(fpath)
        is_shallow_assign = "pb" not in fpath.read_text(encoding="utf-8")[:260] and fname.startswith("locale-") and not fname.startswith("locale-zz-") and fname not in ("locale-workbuddy.js",)
        # Deep merge per language & section (strings, catalog, panel) — matches runtime merge behavior
        for lang, sections in data.items():
            target_lang = merged.setdefault(lang, {"strings": {}, "catalog": {}, "panel": {}})
            if not isinstance(sections, dict):
                continue
            for sec_name in ("strings", "catalog", "panel"):
                sec_data = sections.get(sec_name)
                if isinstance(sec_data, dict):
                    for k, v in sec_data.items():
                        # Keys in catalog and panel are English source keys; keep keys intact unless panel/catalog literal needs rebrand, rebrand values!
                        target_lang[sec_name][k] = rebrand_text(v) if isinstance(v, str) else v

    total_written = 0
    for lang, payload in sorted(merged.items()):
        clean = {k: v for k, v in payload.items() if v}
        out_path = WWW / f"lang-{lang}.json"
        encoded = json.dumps(clean, ensure_ascii=False, separators=(",", ":"))
        out_path.write_text(encoded, encoding="utf-8")
        total_written += len(encoded.encode("utf-8"))
        print(f"  lang-{lang}.json : {len(encoded.encode('utf-8')):,} bytes")

    # Remove the 59 fragmented locale-*.js files so APK & Agent exe don't carry duplicate 5.8 MB bloat
    removed = 0
    for fname in ordered_files:
        fpath = WWW / fname
        if fpath.exists():
            fpath.unlink()
            removed += 1

    print(f"Compiled {len(merged)} compact JSON packs ({total_written:,} bytes total); removed {removed} fragmented locale-*.js files.")


if __name__ == "__main__":
    main()
