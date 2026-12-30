---
domain: data
applies_to:
  - "**/dags/**"
  - "**/pipelines/**"
  - "**/*.py"
phase: [implement, review]
task_signatures:
  - "airflow"
  - "dag"
  - "epoch"
summary: Data standard — Airflow ordering/scheduling requirements, epoch-ms conventions.
---

# Data standard

> Placeholder module — extend as data-pipeline review nits accumulate (see the
> living-document rule in [werkmeister's code style guide](https://github.com/jbbz-sandbox/werkmeister/blob/HEAD/docs/code-style-guide.md)).

The shared comment rubric ([comments](../comments/STANDARD.md)) applies in full. Below are the
data-specific cases where a comment is earned.

## What justifies a comment

- **Ordering/scheduling requirements** — Airflow task dependencies, retry semantics, and
  timing constraints the DAG structure alone can't show.
- **External-system quirks** — how the scheduler, the search index and each source database behave.
- **Unit conventions** — e.g. epoch-ms storage decisions and their sentinel values.

Keep docstrings that add value; drop ones that echo the signature.

## Idioms

```python
# Epoch ms. -1 means "never synced": 0 is a real date (1970), so it can't be the marker.
last_synced_ms = -1 if synced_at is None else int(synced_at.timestamp() * 1000)
```
