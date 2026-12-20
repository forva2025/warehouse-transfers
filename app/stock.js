import {check,find,qty} from '../core/db.js'
function move(s,r,from,to,n,id){
 check(r[from]>=n);r[from]-=n;r[to]+=n
 s.journal.push({id,sku:r.id,from,to,n})
}
export default {seed:{balances:Array.from({length:12},(_,i)=>({id:'SKU'+(i+1),origin:10,reserved:0,transit:0,destination:0,quarantine:0,lost:0})),journal:[],counts:[],discrepancies:[]},actions:{
 count(s,a){
  const r=find(s.balances,a.sku)
  check(/^\d{1,9}$/.test(a.observed)&&+a.observed>=r.reserved,'Count below reserved quantity')
  s.counts.push({...a,id:String(s.counts.length+1),expected:r.origin,status:'review'})
 },
 approveCount(s,a){
  const c=find(s.counts,a.id),r=find(s.balances,c.sku)
  check(c.status==='review'&&a.reviewer!==c.author&&r.origin===c.expected&&+c.observed>=r.reserved,'Stale count or invalid reviewer')
  c.status='approved';c.reviewer=a.reviewer
  s.journal.push({id:c.id,sku:r.id,from:'adjustment',to:'origin',n:+c.observed-r.origin})
  r.origin=+c.observed
 },
 reconcile(s){
  s.discrepancies=[]
  for(const r of s.balances){
   const expected={origin:10,destination:0,transit:0,lost:0,quarantine:0}
   for(const m of s.journal.filter(x=>x.sku===r.id)){
    if(m.from!=='adjustment')expected[m.from]-=m.n
    expected[m.to]+=m.n
   }
   for(const [site,n] of Object.entries(expected))if(r[site]!==n)s.discrepancies.push({sku:r.id,site,expected:n,actual:r[site]})
  }
  return s.discrepancies.length+' discrepancies'
 },
 reserve(s,a,e){const r=find(s.balances,a.sku);const ok=r.origin-r.reserved>=a.units;if(ok)r.reserved+=a.units;e('transfers','decision',{id:a.id,status:ok?'reserved':'rejected'})},
 ship(s,a,e){const r=find(s.balances,a.sku);r.reserved-=a.units;move(s,r,'origin','transit',a.units,a.id);e('receiving','arrive',a);e('transfers','decision',{id:a.id,status:'shipped'})},
 receive(s,a){const r=find(s.balances,a.sku);move(s,r,'transit','destination',a.good,a.id);move(s,r,'transit','quarantine',a.damaged,a.id)},
 loss(s,a){move(s,find(s.balances,a.sku),'transit','lost',a.missing,a.id)}
}}
