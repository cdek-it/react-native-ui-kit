# Codebase health

Assess the scoped sample across four dimensions. Reuse evidence across them.

- Changed source, when a diff exists — checklist and relevant production cards.
- Architecture — public/module map and dependency risks.
- Debt — all three production cards.
- Tests — representative samples across all three test cards.

Report confidence, dimension summaries, top distinct causes and next three
actions. Use Healthy, Watch or At Risk. Keep scores exclusive to this mode and
only on request. Label them heuristic, disclose missing evidence and weight
architecture 30%, changed source 25%, debt 25%, tests 20%. Redistribute the
changed-source weight when no diff exists. Compare only with real previous
measurements. Never write review history files.
