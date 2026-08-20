# ACME Robotics HC — Human Review Gates

This document is intentionally included in the GitHub PR so Acme leadership can see that agent execution is reviewable and bounded.

## Gates in the MVP

1. **Signal approval** — Product Signal must be reviewed by a human before PRD creation.
2. **PRD approval** — PRD must be reviewed by Product and Engineering before prototype execution.
3. **GitHub handoff approval** — Claude/GitHub agent may create branch/files/draft PR only after approval.
4. **PR review** — Human reviewer must approve the PR before any merge.

## What agents can do

- Draft Product Signals from Gong/Jira evidence.
- Draft PRDs from approved Product Signals.
- Draft sandbox GitHub assets from approved PRDs.

## What agents cannot do

- Make final product decisions.
- Approve their own work.
- Merge a pull request.
- Mark code production-ready.
- Expand scope beyond the approved PRD.
