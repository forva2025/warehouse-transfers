import React from 'react'
export default function Focus({s,submit,forms}){
 const records=s.receiving.receipts
 const allowed=forms.some(f=>f[0]==="stock"&&f[1]==="reconcile")
 return <article className="focus">
  <h2>Receiving exceptions</h2>
  {!records.length&&<p>Dispatch a transfer to start receiving units.</p>}
  {records.slice(-6).reverse().map((r,i)=><div className="focusRow" key={i}>
   <div><strong>{r.sku+" · transfer "+r.id}</strong><div>{(r.good||0)+" accepted · "+(r.damaged||0)+" damaged · "+(r.missing||0)+" unaccounted"}</div></div>
   {allowed&&(true)&&<button onClick={()=>submit({to:'stock',op:'reconcile',args:{}})}>Check balances</button>}
  </div>)}
 </article>
}
