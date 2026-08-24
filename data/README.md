# Japan Welfare Research public data

This directory is generated from validated PostgreSQL observations.

Current publication architecture: Dataset × Region shards. The browser loads only the selected shard under `series/<dataset>/<region>.json`. `catalog.json`, `coverage.json`, `policy.json` and `snapshot.json` describe one coherent public cut with integrity metadata.

The legacy monolithic `observations.json` is intentionally forbidden and must not be published. Missing regional coverage is represented explicitly; national or city data are never silently substituted for another geographic level.

RAH::AOI · Japan Welfare Research
