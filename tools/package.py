"""Build the portable Pocket Jam download with Python's standard library."""
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "dist" / "Pocket-Jam.zip"
SCRIPT = re.compile(r'<script src="\./music/([a-z0-9-]+\.js)"></script>')


def inline_music(match):
    name = match.group(1)
    source = (ROOT / "music" / name).read_text(encoding="utf-8")
    # Standalone JS may contain sequences with special meaning to the HTML parser.
    if re.search(r"<!--|</?script\b", source, re.IGNORECASE):
        raise ValueError(f"Cannot safely inline music/{name}")
    return f'<script data-music="{name}">\n{source}\n</script>'


def main():
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    page, count = SCRIPT.subn(inline_music, page)
    if not count or re.search(r"<script\b[^>]*\bsrc\s*=", page, re.IGNORECASE):
        raise ValueError("Expected music scripts and no remaining external scripts")
    rights = (ROOT / "music" / "LICENSE.md").read_text(encoding="utf-8")
    if "--" in rights:
        raise ValueError("Music notice contains an invalid HTML comment sequence")
    notice = f"<!--\n{rights}-->"
    page = page.replace("<!doctype html>", "<!doctype html>\n" + notice + "\n", 1)

    # Fixed metadata and a single entry keep private files out and builds repeatable.
    OUTPUT.parent.mkdir(exist_ok=True)
    entry = ZipInfo("Pocket Jam.html")
    entry.create_system = 3
    entry.external_attr = 0o100644 << 16
    with ZipFile(OUTPUT, "w") as archive:
        archive.writestr(entry, page.encode("utf-8"), compress_type=ZIP_DEFLATED)
    print(f"{OUTPUT.name} — {OUTPUT.stat().st_size:,} bytes, {count} music scripts embedded")


if __name__ == "__main__":
    main()
