# Internal audit scoring

Verified 2026-12-17. This is a prioritization aid created by this skill. It is not a Google, Bing, Lighthouse, WCAG or ranking score, and must not be presented as a prediction of positions or traffic.

## States

- `PASS`: evidence shows the check meets its stated acceptance condition.
- `FAIL`: evidence shows the condition is not met.
- `WARNING`: partial, conflicting or material risk evidence exists; explain what remains uncertain.
- `NOT_APPLICABLE`: the documented condition does not apply to the audited site/page.
- `NOT_TESTED`: evidence was unavailable or the check was not performed.
- `MANUAL_REVIEW_REQUIRED`: automation could not establish the outcome; name the reviewer question and evidence needed.

Do not convert missing access or missing data into `PASS`. Record the URL/file, observation time, method and evidence for each finding. A manual-review state is not a pass and remains outside the score until assessed.

## Severity weights

Use the control's `severity` weight when calculating category and global scores:

| Severity | Weight |
| --- | ---: |
| CRITICAL | 8 |
| HIGH | 5 |
| MEDIUM | 3 |
| LOW | 2 |
| INFO | 1 |

## Effort estimates

Effort estimates describe implementation work, not severity or expected SEO impact. Use these ranges as an initial planning aid and adjust them for team context, dependencies and access:

| Effort | Estimate |
| --- | --- |
| XS | < 2 hours |
| S | 2–<4 hours |
| M | 4–8 hours |
| L | >8 hours–3 working days |
| XL | > 3 working days |

## Formula

For `PASS`, status value is 1; for `WARNING`, 0.5; for `FAIL`, 0. `NOT_APPLICABLE`, `NOT_TESTED` and `MANUAL_REVIEW_REQUIRED` are excluded from the score denominator and numerator. For assessed applicable rules:

`score = 100 × Σ(weight × status_value) / Σ(weight of evaluated rules)`

Calculate each category independently and calculate the global score from the same weighted rule set. Round only for display. If no rules were evaluated in a category or globally, report `N/D`, not 0. Do not average category scores unless category weights are explicitly defined and reported.

## Coverage

`coverage = evaluated rules (PASS + FAIL + WARNING) / applicable rules × 100`

Applicable rules are all controls minus `NOT_APPLICABLE`. `NOT_TESTED` and `MANUAL_REVIEW_REQUIRED` are not evaluated, receive no score and reduce coverage. Keep them visible in counts. Report the numerator, denominator and count by state.

## Prioritization

Sort first by severity, then by expected user/business impact, affected page count, confidence in evidence, effort and dependencies. Keep expected impact distinct from verified effects. State whether each check is an actual ranking factor, a rich-result/indexing eligibility condition, a general best practice or experimental; do not infer a ranking factor from a high severity.
