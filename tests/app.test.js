import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculate,simulate} from '../src/calculations.js';
import {createStore,seed,KEY,validate} from '../src/storage.js';
test('seed cost and platform calculation',()=>{const p=seed().products[0];assert.equal(calculate(p).hpp,6850);assert.equal(calculate(p).profit,11150);const r=simulate(p,10,20,10);assert.equal(r.revenue,16200);assert.equal(r.profit,6110);assert.equal(r.total,61100);});
test('batch, invalid numbers and zero revenue',()=>{const p=seed().products[0];assert.equal(calculate({...p,yieldCount:2}).hpp,3425);assert.throws(()=>calculate({...p,yieldCount:0}));assert.throws(()=>simulate(p,110,0,1));assert.equal(simulate(p,100,0,1).profit,-6850);});
test('persistence through reload',()=>{const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};const a=createStore(storage);const s=a.get();s.products[0].name='Updated';assert.equal(a.save(s),true);assert.equal(createStore(storage).get().products[0].name,'Updated');});
test('corrupted data is not overwritten silently',()=>{const map=new Map([[KEY,'broken']]),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};const a=createStore(storage);assert.equal(a.save(seed()),false);assert.equal(map.get(KEY),'broken');assert.equal(a.save(seed(),{restore:true}),true);});
test('storage unavailable and invalid import',()=>{const a=createStore({getItem(){throw Error()},setItem(){throw Error()}});assert.equal(a.save(seed()),false);assert.throws(()=>validate({version:1}));});
