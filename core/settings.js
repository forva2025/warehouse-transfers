export const portDefault=4140
export const project={
  "id": "warehouse_transfers",
  "race": 0,
  "collection": "orders",
  "base": 0,
  "denial": [
    "transfers",
    "dispatch",
    {
      "id": "1"
    }
  ],
  "services": [
    "stock",
    "transfers",
    "receiving"
  ],
  "delay": 500
}
export const edges={
  "receiving": [
    "stock.receive",
    "stock.loss"
  ],
  "stock": [
    "transfers.decision",
    "receiving.arrive"
  ],
  "transfers": [
    "stock.reserve",
    "stock.ship"
  ]
}
export const workspace=process.env.LAB_WORKSPACE||'demo'
if(!/^[a-z][a-z0-9_]{0,30}$/.test(workspace))throw Error('Invalid workspace')
