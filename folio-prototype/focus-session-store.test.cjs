const {test}=require('node:test'),assert=require('node:assert/strict'),create=require('./focus-session-store.js'),F=require('./design-lab/focus-core.js'),B=require('./design-lab/focus-building-core.js');
test('focus storage failure does not publish a fake start or reward',()=>{
 const store=create(F,B,{getItem:()=>null,setItem:()=>{throw Error('full');}},()=>0);assert.throws(()=>store.toggle(),/full/);assert.equal(store.snapshot().active,null);
});
test('native focus and ledger share saved state; completion remains once after restoring',()=>{
 let raw=null,now=1000,changes=0;const storage={getItem:()=>raw,setItem:(k,v)=>raw=v};let store=create(F,B,storage,()=>now,()=>changes++);assert.equal(raw,null);store.toggle();now+=B.GOAL+60000;assert.equal(store.tick(),true);assert.equal(store.snapshot().sessions[0].building.minutes,45);store=create(F,B,storage,()=>now);assert.equal(store.tick(),false);assert.equal(store.snapshot().sessions.length,1);assert.equal(changes,2);
});
