"""Consistency tests for the portable SEO rule catalogue."""

import json
import re
import unittest
from pathlib import Path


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
REQUIRED_FIELDS = {
    "id", "category", "name", "description", "rationale", "severity",
    "impact", "applicability", "verification", "evidence", "recommendation",
    "effort", "references", "check_type", "classification",
}


class RulesCatalogueTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.catalogue = json.loads((SKILL_DIR / "rules" / "rules.json").read_text(encoding="utf-8"))
        cls.rules = cls.catalogue["rules"]

    def test_catalogue_has_all_categories_and_minimum_control_count(self):
        self.assertEqual(set(self.catalogue["categories"]), set(PREFIXES))
        self.assertGreaterEqual(len(self.rules), 90)

    def test_rule_ids_are_stable_format_unique_and_match_category(self):
        ids = [rule["id"] for rule in self.rules]
        self.assertEqual(len(ids), len(set(ids)))
        for rule in self.rules:
            self.assertRegex(rule["id"], re.compile(r"^[A-Z0-9]+-[0-9]{3,}$"))
            self.assertTrue(rule["id"].startswith(PREFIXES[rule["category"]] + "-"))

    def test_every_rule_has_complete_metadata_and_valid_values(self):
        for rule in self.rules:
            with self.subTest(rule=rule.get("id")):
                self.assertTrue(REQUIRED_FIELDS.issubset(rule))
                for field in ("name", "description", "rationale", "impact", "applicability", "verification", "recommendation"):
                    self.assertIsInstance(rule[field], str)
                    self.assertTrue(rule[field].strip())
                self.assertIn(rule["severity"], {"CRITICAL", "HIGH", "MEDIUM", "LOW", "INFO"})
                self.assertIn(rule["check_type"], {"automatic", "manual", "hybrid", "external"})
                self.assertIn(rule["classification"], {"ranking_factor", "eligibility_requirement", "best_practice", "experimental"})
                self.assertIn(rule["effort"], {"XS", "S", "M", "L", "XL"})
                self.assertTrue(rule["evidence"])
                self.assertTrue(rule["references"])
                self.assertTrue(all(ref.startswith("https://") for ref in rule["references"]))

    def test_every_declared_category_has_controls(self):
        counts = {category: 0 for category in PREFIXES}
        for rule in self.rules:
            counts[rule["category"]] += 1
        self.assertTrue(all(count > 0 for count in counts.values()), counts)

    def test_report_schema_is_valid_json_and_uses_matching_states(self):
        schema = json.loads((SKILL_DIR / "schemas" / "audit-report.schema.json").read_text(encoding="utf-8"))
        states = schema["$defs"]["finding"]["properties"]["state"]["enum"]
        self.assertEqual(
            set(states),
            {"PASS", "FAIL", "WARNING", "NOT_APPLICABLE", "NOT_TESTED", "MANUAL_REVIEW_REQUIRED"},
        )
        self.assertEqual(schema["$defs"]["finding"]["properties"]["classification"]["enum"], [
            "ranking_factor", "eligibility_requirement", "best_practice", "experimental"
        ])

    def test_skill_frontmatter_matches_directory_and_stays_compact(self):
        skill = (SKILL_DIR / "SKILL.md").read_text(encoding="utf-8")
        match = re.match(r"\A---\n(.*?)\n---\n", skill, flags=re.DOTALL)
        self.assertIsNotNone(match)
        fields = dict(line.split(":", 1) for line in match.group(1).splitlines() if ":" in line)
        self.assertEqual(fields["name"].strip(), SKILL_DIR.name)
        self.assertGreater(len(fields["description"].strip()), 0)
        self.assertLessEqual(len(fields["description"].strip()), 1024)
        self.assertLess(len(skill.splitlines()), 500)


if __name__ == "__main__":
    unittest.main()
