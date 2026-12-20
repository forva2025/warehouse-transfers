# Warehouse transfers

Start with the [repository README](../README.md).

Transfer one SKU per order from the origin to the destination. Request ten units, scan the batch, dispatch and record seven accepted plus two damaged. Review the outstanding unit before writing it off. Stock owns quantity changes and the movement journal.

## Service commands

- **transfers** · `request` — Request transfer sku, units
- **transfers** · `pick` — Scan units id, scan, units
- **transfers** · `dispatch` — Dispatch id
- **receiving** · `close` — Record receipt id, good, damaged
- **receiving** · `resolve` — Write off missing units id, reason

## Verification

Run `npm test` from this repository.


## Extended workflow

Count the origin, then approve with a different admin identity. Approval refuses changed physical stock or a count below reservations. Reconcile reconstructs all five locations from the opening ten units per SKU and signed journal entries. Investigate variances before further transfers. Reconciliation is on demand.

### Submit origin count

POST /v1/stock/count

    {"sku":"SKU1","observed":"9","author":"Lee"}

### Approve count

POST /v1/stock/approveCount

    {"id":"1","reviewer":"Sam"}

### Reconcile inventory

POST /v1/stock/reconcile

    {}

[Access, backup and recovery](OPERATIONS.md)

## Staging verification

Inspect unresolved discrepancies and pending reservations before approving a count. Match each accepted adjustment to a signed journal movement. Verify rejected counts leave stock unchanged.

Run `npm run contract` to inspect field definitions and `npm run smoke` to verify the local service flow.

### Release gaps

Add multi-line transfers, scheduled reconciliation and non-synthetic opening balances.
