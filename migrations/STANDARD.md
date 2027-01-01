---
domain: migrations
applies_to:
  - "**/migrations/**"
  - "**/*.sql"
  - "**/alembic/**"
  - "**/prisma/**"
phase: [implement, review]
task_signatures:
  - "schema migration"
  - "database migration"
  - "expand/contract"
  - "alembic"
  - "prisma"
summary: Database migrations — expand/contract, a tested way back, no silent data loss, separate backfills.
---

# Migrations standard

For changes to a database that holds data. It adds the database steps to the rollout rules
in [engineering](../engineering/STANDARD.md). An index a query needs ships with that query;
the rule is in [service](../service/STANDARD.md).

## Rules

- **Change a schema in steps (expand, then contract).** A rename, a type change or a removal
  first adds the new shape, then moves writers and readers to it, and removes the old shape
  in a later release. Old and new code run side by side during a deploy, so both work at
  every step.
- **Every migration has a way back that was run at least once.** When it can't be undone,
  the migration says so and names how to restore the data.
- **Destroying data is its own migration.** Dropping a column or table, truncating, or
  narrowing a type never rides along with another change. A comment says what is lost and
  how you know nothing still reads it.
- **A backfill is separate from the schema change.** It runs in batches, outside the
  schema change's transaction, and can stop and start again without doing a row twice.

## Don't

- Don't rename a column in place while released code still uses the old name.
- Don't add a required column with no default to a table that has rows.
- Don't write a down migration that recreates a dropped column empty and call it reversible.
