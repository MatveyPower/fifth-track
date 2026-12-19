import assert from 'node:assert/strict'
const base='http://127.0.0.1:'+(process.env.PORT||8715)+''
assert((await (await fetch(base+'/start')).text()).includes('<svg'))
for(let end of [1,2]){
let id
const play=async (n,op,step,value)=>await (await fetch(base+'/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,key:String(n).repeat(32),op,step,value})})).json()
id=(await play(0,'new')).id
assert.equal((await play(1,'join')).role,1)
assert.ok((await play(2,'join')).error)
assert.ok((await play(1,'act',0,'6184')).error)
assert.ok((await play(0,'act',0,'1111')).error)
for(let [s,v] of ['6184','2317','472','315','воронов','25',String(end)].entries()){
let x=await play(s%2,'act',s,v)
assert.equal(x.step,s===6?6+end:s+1)
assert.equal((await play(1-s%2,'sync')).step,x.step)
}
console.log('Pass',end)
}
