# ACME Robotics HC — Command Queue Prototype

Sandbox Software Lab MVP for the Acme Robotics HC demo.

This repo demonstrates the governed path from Notion Product Signal → human-approved PRD → Claude/GitHub draft implementation → human code review.

## Governance boundaries

- This is a sandbox prototype, not production robot-control code.
- Agents may draft code and PRs, but humans approve product decisions and merges.
- The GitHub PR should remain draft until reviewed by Product, Engineering, and Security.
- No agent may merge or mark production-ready.

## Notion traceability

- Product Signal: https://app.dev.notion.com/p/bf480f9b86f04c4481ca20855870d80e
- PRD: https://app.dev.notion.com/p/9a7a09b7d9784e6ba869cc221a8aa3c1
- Command Center: https://app.dev.notion.com/p/cb9a07d1e8774671abc8f97ffc77e36c

## Business value

- **Protect FleetOps renewal** — unblock Kansas City/Memphis expansion by showing a credible fix path.
- **Reduce engineering rework** — preserve source evidence and PRD context linked end-to-end.
- **Improve operator safety trust** — block invisible duplicate/conflicting commands before execution.
- **Audit trail** — every agent action is logged in Notion; humans retain merge authority.

## Prototype scope

| Feature | Method | Description |
|---------|--------|-------------|
| Submit command | `submit()` | Returns `queued`, `duplicate_rejected`, or `conflict_rejected` with depth + estimated wait |
| Duplicate dedupe | `submit()` | Same operator + robot + route rejected within a 10-second window |
| Conflict detection | `submit()` | Conflicting routes for the same robot blocked; supervisor escalation path provided |
| Supervisor priority | `submit()` | Supervisors bypass the conflict gate and are front-queued |
| Queue visibility | `peek(robotId)` | Returns all pending commands for a robot |
| Command processing | `dequeue(robotId)` | Removes and returns the next command for a robot (simulates processing) |

## Run locally

```bash
npm install
npm test
```

## Files

- `src/commandQueue.ts` — `CommandQueueService` implementation
- `tests/commandQueue.test.ts` — 7 unit tests covering all features
- `package.json` — minimal test runner config
