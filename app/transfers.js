import {check,find,qty} from '../core/db.js'
export default {seed:{orders:[],scans:[]},actions:{
 request(s,a,e){check(/^SKU([1-9]|1[0-2])$/.test(a.sku));const r={id:String(s.orders.length+1),createdBy:a.createdBy,sku:a.sku,units:qty(a.units),picked:0,status:'pending'};s.orders.push(r);e('stock','reserve',r)},
 decision(s,a){find(s.orders,a.id).status=a.status},
 pick(s,a){const r=find(s.orders,a.id);check(r.status==='reserved'&&!s.scans.some(x=>x.scan===a.scan));r.picked+=qty(a.units);check(r.picked<=r.units);s.scans.push(a)},
 dispatch(s,a,e){const r=find(s.orders,a.id);check(r.status==='reserved'&&r.picked===r.units,'Finish picking first');r.status='dispatching';e('stock','ship',r)}
}}
