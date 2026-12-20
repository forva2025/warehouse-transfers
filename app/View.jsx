import React,{useState} from 'react'
function Dashboard({s,submit}){
return <><h2>Warehouse ledger</h2><div className="grid">{s.stock.balances.map(r=><article key={r.id}><small>{r.id} · Available {r.origin-r.reserved}</small><h3>{r.destination} received</h3>
<progress aria-label="Units received" max="10" value={r.destination}/><p>{r.reserved} reserved · {r.transit} in transit · {r.quarantine} damaged · {r.lost} lost</p></article>)}</div></>
}

export default function View({s,submit}){return <><article><h2>Stock audit</h2><p>{s.stock.counts.filter(c=>c.status==='review').length} awaiting approval · {s.stock.discrepancies.length} variances on last check</p><button onClick={()=>submit({to:'stock',op:'reconcile',args:{}})}>Check journal</button></article><Dashboard s={s} submit={submit}/></>}
