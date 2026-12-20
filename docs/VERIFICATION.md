# Local verification · Warehouse transfers

## Latest local verification

The application code at `319da44e1bca` passed 17 tests with synthetic data and PGlite. The following commands ran from this checkout using installed dependencies. No remote CI or staging system was used.

| Command | Exit | Finished UTC |
|---|---:|---|
| `npm.cmd run build` | 0 | 2026-12-20T09:21:00.122Z |
| `npm.cmd test` | 0 | 2026-12-20T09:21:35.176Z |
| `npm.cmd run smoke` | 0 | 2026-12-20T09:21:52.590Z |

## Earlier run and screenshot provenance

The following results are retained from the previous local run. The browser workflow was not repeated for this documentation update.

Windows with Node.js v26.15.1, existing dependencies, installed Chrome and synthetic fixtures. The tests use embedded PGlite. These runs do not verify standalone PostgreSQL or deployment. Times are UTC completion times. Selected result lines follow each command.

## npm.cmd run build

Exit 0 · 2026-12-20T09:10:56.420Z

    Done in 188ms

## npm.cmd test

Exit 0 · 2026-12-20T09:12:19.186Z

    ✔ competing reservations and premature dispatch (27.3022ms)
    ✔ conserve units and reject duplicate receipts (60.7672ms)
    ✔ two-person count and journal reconstruction (55.0893ms)
    ✔ workers require IPC and relay routes are private (564.0851ms)
    ✔ external database settings cannot start a demo (26.5352ms)
    ✔ service connection scopes reject shared databases (7.0396ms)
    ✔ command limits reset and isolate principals (0.9561ms)
    ✔ warehouse-transfers contract maps public commands to actual handlers (12.0707ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (14525.3111ms)
    ✔ malformed event and changed rows roll back together (10887.1895ms)
    ✔ stable key survives changed business state but not a different payload or caller (11858.43ms)
    ✔ each protected retry authenticates again including revocation (33.7436ms)
    ✔ absent users, unknown routes, mismatched workspaces and fake relay sources fail closed (1.1991ms)
    ✔ token expiry, audience, revocation and private child environment (21.6567ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (11624.8582ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (12467.0064ms)
    ✔ React dashboard warehouse-transfers (413.5357ms)
    ℹ tests 17
    ℹ suites 0
    ℹ pass 17
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 73968.5412

## npm.cmd run smoke

Exit 0 · 2026-12-20T09:12:43.309Z

    PASS Warehouse transfers reconcile

## npm.cmd run test:browser

Exit 0 · 2026-12-20T09:13:24.440Z

    UI request Saved
    UI pick Saved
    UI dispatch Saved
    UI close Saved
    PASS browser Warehouse transfers desktop + mobile

## Captured screenshots

- dashboard.png · 70496 bytes · SHA-256 695e9e1a4c744edf9c1b1a8acf7c45072fed5cf9a59c22b7c886cef619850121
- mobile.png · 45833 bytes · SHA-256 c32dcd2b4622d054c30e88085b426f853f831c37bc03a35a86b5fb88d293c19d

The browser workflow checked saved state after reloading and horizontal overflow at 1440 × 1120 and 412 × 915. It covers selected actions in desktop Chrome with two viewport sizes.
