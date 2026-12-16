import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';

const expected={'01':1,'02':2,'03':3,'04':1,'05':1,'07':4};
const load=(folder,file)=>JSON.parse(readFileSync(folder+'/'+file,'utf8'));
for(const [id,count] of Object.entries(expected)){
 test('Offline '+id+' matches its expected output',()=>{
  const f=readdirSync('offline').find(f=>f.startsWith(id+'-'));
  const w=load('offline',f);
  assert.equal(w.active,false);
  assert.ok(w.nodes.every(n=>['manualTrigger','code','stickyNote'].includes(n.type.split('.').at(-1))));
  const cache={};
  function simulate(){
   let rows=[{json:{}}];
   const seen=new Set();
   let n=w.nodes.find(n=>n.type.endsWith('.manualTrigger'));
   while(n){
    assert.ok(!seen.has(n.name));seen.add(n.name);
    if(n.type.endsWith('.code')){
     const fn=new Function('$input','$getWorkflowStaticData',n.parameters.jsCode);
     rows=fn({all:()=>rows},()=>cache);
    }
    const next=w.connections[n.name]?.main[0][0]?.node;
    if(!next)break;
    n=w.nodes.find(node=>node.name===next);
    assert.ok(n);
   }
   return rows.map(r=>r.json);
  }
  const rows=simulate();
  assert.equal(rows.length,count);
  if(id==='01')assert.equal(rows[0].email,'team@example.test');
  if(id==='02'){assert.equal(new Set(rows.map(x=>x.appId)).size,2);assert.deepEqual(simulate(),[]);}
  if(id==='03')assert.ok(rows.every(x=>x.text.trim()));
  if(id==='07'){
   assert.deepEqual(rows.map(x=>x.tls),['within_14_days','within_7_days','unknown','later']);
   assert.equal(rows[1].registration,'within_7_days');
   assert.equal(rows[3].needsReview,false);
  }
 });
}
test('Exports contain no saved credentials and live requests have event limits',()=>{
 for(const folder of ['offline','n8n-templates']){
  for(const file of readdirSync(folder).filter(f=>f.endsWith('.json'))){
   const w=load(folder,file);assert.equal(w.active,false);assert.ok(!w.pinData);
   for(const n of w.nodes){
    assert.ok(!n.credentials);
    if(!n.type.endsWith('.httpRequest'))continue;
    const url=new URL(n.parameters.url);
    assert.equal(url.origin,'https://api.apify.com');
    assert.equal(url.searchParams.has('token'),false);
    assert.equal(url.searchParams.get('maxTotalChargeUsd'),'0.10');
    assert.equal(n.parameters.genericAuthType,'httpHeaderAuth');
   }
  }
 }
});
