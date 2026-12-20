import test from 'node:test'
import assert from 'node:assert/strict'
import {lab} from '../core/test.js'
import app from './app.js'
const order={sku:'SKU1',units:10}
test('competing reservations and premature dispatch',()=>{
 const {run,drain,state,act}=lab(app)
 for(let i=0;i<2;i++)run('transfers','request',order)
 drain();assert.equal(state.transfers.orders[1].status,'rejected')
 assert.throws(()=>act('transfers','dispatch',{id:'1'}))
})
test('conserve units and reject duplicate receipts',()=>{
 const {act,state}=lab(app);act('transfers','request',order)
 act('transfers','pick',{id:'1',scan:'a',units:10});act('transfers','dispatch',{id:'1'})
 const a={id:'1',good:7,damaged:2};act('receiving','close',a)
 assert.throws(()=>act('receiving','close',a))
 const r=state.stock.balances[0];assert.deepEqual([r.destination,r.quarantine,r.transit],[7,2,1])
})

test('two-person count and journal reconstruction',()=>{
 const {act,state}=lab(app)
 act('stock','count',{sku:'SKU1',observed:'8',author:'A'})
 assert.throws(()=>act('stock','approveCount',{id:'1',reviewer:'A'}))
 act('stock','approveCount',{id:'1',reviewer:'B'})
 assert.equal(act('stock','reconcile'),'0 discrepancies')
 state.stock.balances[0].origin++
 assert.equal(act('stock','reconcile'),'1 discrepancies')
})
