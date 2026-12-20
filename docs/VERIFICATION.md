# Local verification · Warehouse transfers

Windows, Node.js 26.15.1, npm 11.21.3, React 19.3.1, PGlite 0.6.3 and installed Google Chrome. Commands ran from this repository with synthetic local data. No managed or standalone PostgreSQL server was used. These are captured summaries of successful runs, with trace IDs and incidental output omitted.

## npm.cmd run build

Exit 0 · 2026-12-20T08:42:07.489Z

    Done in 532ms

## npm.cmd test

Exit 0 · 2026-12-20T08:46:18.336Z

    ✔ competing reservations and premature dispatch (5.7071ms)
    ✔ conserve units and reject duplicate receipts (6.754ms)
    ✔ two-person count and journal reconstruction (1.4108ms)
    ✔ workers require IPC and relay routes are private (332.4335ms)
    ✔ external database settings cannot start a demo (1.2163ms)
    ✔ service connection scopes reject shared databases (3.8749ms)
    ✔ command limits reset and isolate principals (0.5586ms)
    ✔ warehouse-transfers contract maps public commands to actual handlers (10.5535ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (9157.8013ms)
    ✔ malformed event and changed rows roll back together (5062.3417ms)
    ✔ token expiry, audience, revocation and private child environment (11.2131ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (6294.8886ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (5519.388ms)
    ✔ React dashboard warehouse-transfers (583.6805ms)
    ℹ tests 14
    ℹ suites 0
    ℹ pass 14
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 31130.7708

## npm.cmd run test:protected

Exit 0 · 2026-12-20T08:46:36.299Z

    PASS warehouse_transfers 8 concurrent requests, scope, role, conflict, ownership and private operation

## npm.cmd run smoke

Exit 0 · 2026-12-20T08:50:49.531Z

    PASS Warehouse transfers reconcile

## npm.cmd run test:browser

Exit 0 · 2026-12-20T08:42:29.133Z

    UI request Saved
    UI pick Saved
    UI dispatch Saved
    UI close Saved
    PASS browser Warehouse transfers desktop + mobile

## Captured screenshots

- dashboard.png · 70496 bytes · SHA-256 695e9e1a4c744edf9c1b1a8acf7c45072fed5cf9a59c22b7c886cef619850121
- mobile.png · 45833 bytes · SHA-256 c32dcd2b4622d054c30e88085b426f853f831c37bc03a35a86b5fb88d293c19d

The browser test used a fresh profile at two viewport sizes, submitted sample commands, checked API state and reloaded the page before capture. It does not cover all paths, assistive devices or physical mobile browsers. External database permissions, backups, TLS, crash recovery and public hosting remain unverified.
