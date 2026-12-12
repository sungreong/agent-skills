import argparse
import json
import re
from pathlib import Path
from shutil import copy2

import yaml


ROOT = Path(__file__).resolve().parent.parent
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")


def read_group(path):
    readme = (path / "README.md").read_text(encoding="utf-8-sig").strip()
    heading, intro, *_ = re.split(r"\n\s*\n", readme, maxsplit=2)
    if not heading.startswith("# ") or "\n" in heading or not SLUG.fullmatch(path.name):
        raise ValueError(f"Invalid group heading or path: {path}")
    return {"id": path.name, "title": heading[2:], "description": " ".join(intro.split())}


def read_skill(path):
    text = path.read_text(encoding="utf-8-sig")
    match = re.match(r"---\s*\n(.*?)\n---[ \t]*(?:\n|$)", text, re.DOTALL)
    if not match:
        raise ValueError(f"Missing frontmatter: {path}")
    data = yaml.safe_load(match[1])
    if str((data.get("metadata") or {}).get("internal", False)).lower() == "true":
        return None
    name = data.get("name")
    description = data.get("description")
    if name != path.parent.name or not SLUG.fullmatch(name) or not isinstance(description, str) or not description.strip():
        raise ValueError(f"Invalid skill name or description: {path}")
    return {"name": name, "description": " ".join(description.split())}


def build(output):
    groups = []
    names = set()
    for folder in sorted((ROOT / "skills").iterdir()):
        if not folder.is_dir():
            continue
        group = read_group(folder)
        skills = [read_skill(path) for path in sorted(folder.glob("*/SKILL.md"))]
        group["skills"] = [skill for skill in skills if skill is not None]
        for skill in group["skills"]:
            if skill["name"] in names:
                raise ValueError(f"Duplicate skill name: {skill['name']}")
            names.add(skill["name"])
        if group["skills"]:
            groups.append(group)
    if not groups:
        raise ValueError("No published skill groups found")

    output.mkdir(parents=True, exist_ok=True)
    for asset in ("index.html", "style.css", "catalog.js"):
        copy2(ROOT / "site" / asset, output / asset)
    (output / "catalog.json").write_text(json.dumps(groups, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Built {len(groups)} groups and {len(names)} skills at {output}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Build the published skills catalog")
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output)
