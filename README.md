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

- Protect FleetOps renewal and unblock Kansas City/Memphis expansion by showing a credible fix path.
- Reduce engineering rework by preserving source evidence and PRD context.
- Improve operator safety trust by blocking invisible duplicate/conflicting commands.

## Prototype scope

- Queue status payloads
- Duplicate command dedupe within 10 seconds
- Conflict detection for simultaneous route override submissions
- Supervisor priority routing

## Run locally

```bash
npm install
npm test
```
