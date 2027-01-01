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
summary: Data standard — how to store a time (whole epoch milliseconds, and -1 when it is missing).
---

# Data standard

For pipelines and other Python code that stores data.

## Rules

- **Store a time as whole epoch milliseconds, and `-1` when it is missing.** `0` is a real date
  (1970), so it can't be the marker.

  ```python
  # Epoch ms. -1 means "never synced": 0 is a real date (1970), so it can't be the marker.
  last_synced_ms = -1 if synced_at is None else int(synced_at.timestamp() * 1000)
  ```

## Don't

- Don't store a time as an ISO string or in seconds.
- Don't use `0` for a missing time.
