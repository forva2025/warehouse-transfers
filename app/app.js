import stock from './stock.js'
import transfers from './transfers.js'
import receiving from './receiving.js'
export default {title:"Warehouse transfers",services:{stock,transfers,receiving},tools:[
  [
    "stock",
    "count",
    "Submit origin count",
    {
      "sku": "SKU1",
      "observed": "9",
      "author": "Lee"
    }
  ],
  [
    "stock",
    "approveCount",
    "Approve count",
    {
      "id": "1",
      "reviewer": "Sam"
    }
  ],
  [
    "stock",
    "reconcile",
    "Reconcile inventory",
    {}
  ]
],forms:[
  [
    "transfers",
    "request",
    "Request transfer",
    {
      "sku": "SKU1",
      "units": "10"
    }
  ],
  [
    "transfers",
    "pick",
    "Scan units",
    {
      "id": "1",
      "scan": "batch1",
      "units": "10"
    }
  ],
  [
    "transfers",
    "dispatch",
    "Dispatch",
    {
      "id": "1"
    }
  ],
  [
    "receiving",
    "close",
    "Record receipt",
    {
      "id": "1",
      "good": "7",
      "damaged": "2"
    }
  ],
  [
    "receiving",
    "resolve",
    "Write off missing units",
    {
      "id": "1",
      "reason": "Lost in transit"
    }
  ]
]}
