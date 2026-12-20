import {check,find,qty} from '../core/db.js'
export default {seed:{receipts:[]},actions:{
 arrive(s,a){s.receipts.push({...a,status:'open'})},
 close(s,a,e){const r=find(s.receipts,a.id);check(r.status==='open'&&[a.good,a.damaged].every(x=>/^\d+$/.test(x)));r.good=+a.good;r.damaged=+a.damaged;r.missing=r.units-r.good-r.damaged;check(r.missing>=0);r.status=r.missing?'investigate':'closed';e('stock','receive',r)},
 resolve(s,a,e){const r=find(s.receipts,a.id);check(r.status==='investigate');r.reason=a.reason;r.status='closed';e('stock','loss',r)}
}}
