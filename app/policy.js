import {identity,allowRead} from '../core/boundary.js'
export const roles={
 "transfers.request": "operator",
 "transfers.pick": "operator",
 "transfers.dispatch": "operator",
 "receiving.close": "operator",
 "receiving.resolve": "admin",
 "stock.count": "operator",
 "stock.approveCount": "admin",
 "stock.reconcile": "operator"
}
const cols={
 "stock": [
  "balances",
  "journal",
  "counts",
  "discrepancies"
 ],
 "transfers": [
  "orders",
  "scans"
 ],
 "receiving": [
  "receipts"
 ]
}
import {requireValue} from '../core/access.js'
const owners={pick:['orders','createdBy'],dispatch:['orders','createdBy'],close:['receipts','createdBy']}
export function bind(cmd,user){
 if(user.demo)return
 if(cmd.op==='read')cmd.args.user=user.name
 if(["request"].includes(cmd.op))cmd.args.createdBy=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 identity(user)
 const minimum=roles[cmd.to+'.'+cmd.op]
 requireValue(minimum&&(user.role==='admin'||user.role==='operator'&&minimum==='operator'),403,'Operation denied')
 if(user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule){
  requireValue(sharedOperations.has(cmd.to+'.'+cmd.op),403,'Unclassified operation')
  return
 }
 const [collection,field]=rule
 const record=state[collection]?.find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 allowRead(service,user)
 data=Object.fromEntries(Object.entries(data).filter(([k])=>cols[service].includes(k)))
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='stock'){own('counts','author');data.journal=data.journal.map(({id,...movement})=>movement)}
 if(service==='transfers'){own('orders','createdBy');data.scans=data.scans.filter(x=>data.orders.some(o=>o.id===x.id))}
 if(service==='receiving'){own('receipts','createdBy')}
 return data
}

const sharedOperations=new Set([
 "transfers.request",
 "stock.reconcile",
 "stock.count"
])
