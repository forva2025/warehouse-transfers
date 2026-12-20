import {requireValue} from '../core/access.js'
const owners={pick:['orders','createdBy'],dispatch:['orders','createdBy'],close:['receipts','createdBy']}
export function bind(cmd,user){
 if(user.demo)return
 if(cmd.op==='read')cmd.args.user=user.name
 if(["request"].includes(cmd.op))cmd.args.createdBy=user.name
}
export function authorize(state,cmd){
 const user=cmd.principal
 if(!user||user.role==='admin')return
 const rule=owners[cmd.op]
 if(!rule)return
 const [collection,field]=rule
 const record=state[collection].find(x=>x.id===cmd.args.id)
 const owner=record?.[field]
 const shared=false
 requireValue(record&&(owner===user.name||shared),403,'Resource access denied')
}
export function projectView(service,data,user){
 if(user.role==='admin')return data
 const own=(collection,key)=>{data[collection]=data[collection].filter(x=>x[key]===user.name)}
 if(service==='transfers'){own('orders','createdBy');data.scans=data.scans.filter(x=>data.orders.some(o=>o.id===x.id))}
 if(service==='receiving'){own('receipts','createdBy')}
 return data
}
