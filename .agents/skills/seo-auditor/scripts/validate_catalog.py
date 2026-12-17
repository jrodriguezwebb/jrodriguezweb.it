#!/usr/bin/env python3
"""Validate the SEO Auditor rule catalogue and its local Markdown links."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse


SKILL_DIR = Path(__file__).resolve().parents[1]
PREFIXES = {
    "technical_seo": "TECH",
    "on_page": "ONPAGE",
    "performance": "PERF",
    "structured_data": "SCHEMA",
    "content": "CONTENT",
    "eeat": "EEAT",
    "geo_aeo": "GEO",
    "local": "LOCAL",
    "international": "INTL",
    "video": "VIDEO",
    "accessibility": "A11Y",
    "security": "SEC",
    "analytics": "ANALYTICS",
    "framework": "FRAMEWORK",
}
SEVERITIES = {"CRITICAL", "HIGH", "MEDIUM", "LOW", "INFO"}
CHECK_TYPES = {"automatic", "manual", "hybrid", "external"}
CLASSIFICATIONS = {
    "ranking_factor",
    "eligibility_requirement",
    "best_practice",
    "experimental",
}
EFFORTS = {"XS", "S", "M", "L", "XL"}
REQUIRED_FIELDS = {
    "id",
    "category",
    "name",
    "description",
    "rationale",
    "severity",
    "impact",
    "applicability",
    "verification",
    "evidence",
    "recommendation",
    "effort",
    "references",
    "check_type",
    "classification",
}


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)


def validate_rules() -> list[str]:
    errors: list[str] = []
    path = SKILL_DIR / "rules" / "rules.json"
    try:
        catalogue = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        return [f"cannot load {path.relative_to(SKILL_DIR)}: {error}"]

    if not isinstance(catalogue, dict):
        return ["rules.json must be a JSON object"]
    if catalogue.get("schema_version") != "1.0.0":
        errors.append("schema_version must equal 1.0.0")
    categories = catalogue.get("categories")
    rules = catalogue.get("rules")
    if not isinstance(categories, list) or not all(isinstance(item, str) for item in categories):
        return errors + ["categories must be an array of category IDs"]
    if set(categories) != set(PREFIXES):
        errors.append("categories must match the supported category IDs exactly")
    if not isinstance(rules, list):
        return errors + ["rules must be an array"]
    if len(rules) < 90:
        errors.append(f"expected at least 90 controls, found {len(rules)}")

    ids: set[str] = set()
    category_counts = {category: 0 for category in PREFIXES}
    for index, rule in enumerate(rules):
        label = f"rules[{index}]"
        if not isinstance(rule, dict):
            errors.append(f"{label} must be an object")
            continue
        missing = REQUIRED_FIELDS - rule.keys()
        if missing:
            errors.append(f"{label} is missing: {', '.join(sorted(missing))}")
            continue

        rule_id = rule["id"]
        category = rule["category"]
        if not isinstance(rule_id, str) or not re.fullmatch(r"[A-Z0-9]+-[0-9]{3,}", rule_id):
            errors.append(f"{label}.id must use PREFIX-NNN format")
        elif rule_id in ids:
            errors.append(f"duplicate rule ID: {rule_id}")
        else:
            ids.add(rule_id)
        if category not in PREFIXES:
            errors.append(f"{label}.category is unknown: {category}")
        else:
            category_counts[category] += 1
            if isinstance(rule_id, str) and not rule_id.startswith(PREFIXES[category] + "-"):
                errors.append(f"{label}.id prefix does not match category {category}")
        if rule.get("severity") not in SEVERITIES:
            errors.append(f"{label}.severity is invalid")
        if rule.get("check_type") not in CHECK_TYPES:
            errors.append(f"{label}.check_type is invalid")
        if rule.get("classification") not in CLASSIFICATIONS:
            errors.append(f"{label}.classification is invalid")
        if rule.get("effort") not in EFFORTS:
            errors.append(f"{label}.effort must be XS, S, M, L, or XL")

        for field in ("name", "description", "rationale", "impact", "applicability", "verification", "recommendation"):
            if not isinstance(rule.get(field), str) or not rule[field].strip():
                errors.append(f"{label}.{field} must be a non-empty string")
        evidence = rule.get("evidence")
        if not isinstance(evidence, (str, list)) or not evidence:
            errors.append(f"{label}.evidence must be a non-empty string or array")
        references = rule.get("references")
        if not isinstance(references, list) or not references:
            errors.append(f"{label}.references must be a non-empty array")
        else:
            for reference in references:
                if not isinstance(reference, str) or urlparse(reference).scheme not in {"http", "https"}:
                    errors.append(f"{label} has an invalid reference URL: {reference!r}")

    if len(ids) != len(rules):
        errors.append("every rule must have a unique ID")
    for category, count in category_counts.items():
        if count == 0:
            errors.append(f"category {category} has no controls")
    return errors


def validate_local_links() -> list[str]:
    errors: list[str] = []
    link_pattern = re.compile(r"(?<!!)\[[^\]]+\]\(([^)]+)\)")
    markdown_files = [SKILL_DIR / "SKILL.md", SKILL_DIR / "README.md"]
    markdown_files.extend((SKILL_DIR / "references").glob("*.md"))
    for file_path in markdown_files:
        if not file_path.exists():
            continue
        content = file_path.read_text(encoding="utf-8")
        for target in link_pattern.findall(content):
            target = target.strip().split("#", 1)[0]
            if not target or target.startswith(("http://", "https://", "mailto:")):
                continue
            if not (file_path.parent / target).resolve().exists():
                errors.append(f"broken local link in {file_path.relative_to(SKILL_DIR)}: {target}")
    return errors


def validate_skill_metadata() -> list[str]:
    errors: list[str] = []
    path = SKILL_DIR / "SKILL.md"
    try:
        content = path.read_text(encoding="utf-8")
    except OSError as error:
        return [f"cannot load SKILL.md: {error}"]
    match = re.match(r"\A---\r?\n(.*?)\r?\n---\r?\n", content, flags=re.DOTALL)
    if not match:
        return ["SKILL.md must start with YAML frontmatter delimited by ---"]
    fields = {}
    for line in match.group(1).splitlines():
        key, separator, value = line.partition(":")
        if separator:
            fields[key.strip()] = value.strip()
    name = fields.get("name", "")
    description = fields.get("description", "")
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name):
        errors.append("frontmatter name must be lowercase kebab-case")
    if name != SKILL_DIR.name:
        errors.append("frontmatter name must match the skill directory name")
    if not description or len(description) > 1024:
        errors.append("frontmatter description must contain 1–1024 characters")
    line_count = len(content.splitlines())
    if line_count >= 500:
        errors.append(f"SKILL.md must be under 500 lines; found {line_count}")
    return errors


def main() -> int:
    errors = validate_rules() + validate_local_links() + validate_skill_metadata()
    if errors:
        for error in errors:
            fail(error)
        print(f"Catalogue validation failed with {len(errors)} issue(s).", file=sys.stderr)
        return 1
    catalogue = json.loads((SKILL_DIR / "rules" / "rules.json").read_text(encoding="utf-8"))
    print(f"OK: {len(catalogue['rules'])} SEO controls; required fields, IDs and local links are consistent.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
