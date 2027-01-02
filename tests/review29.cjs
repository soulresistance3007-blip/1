'use strict';
// Run with node tests/review29.cjs at the project root.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context=vm.createContext({escapeHtml:String,taskChecked:false,selectedDigits:[],activeKimVariant:{userAnswers:{}}});
for(const f of ['corpus','proof28','focus','review29','assessment27']){
 const path='expert/'+f+'.js';
 vm.runInContext(fs.readFileSync(path,'utf8'),context,{filename:path});
}
const {paperBank,review29,question26,testAnswer,restored28}=vm.runInContext(
 '({paperBank,review29,question26,testAnswer,restored28})',context);
const byId=new Map(Object.values(paperBank).flat().map(x=>[x.id,x]));
for(const [id,delta] of Object.entries(review29)){
 const t=byId.get(id);
 assert.ok(t,id);
 for(const [k,v] of Object.entries(delta))assert.deepEqual(t[k],v,id);
 for(const key of t.keys)assert.ok(testAnswer(t,key),id);
}
const q=(n,src)=>paperBank[n].find(q=>q.src===src);
assert.equal(restored28['e26-49-10'][2],'ыыи');
assert.equal(q(7,19).keys[0],'чулок');
assert.equal(q(7,55).keys[0],'блюдец');
assert.ok(paperBank[7].every(t=>!t.body.includes('пара НОСОК')));
assert.ok(testAnswer(q(25,84),'вголовуприходит'));
assert.ok(testAnswer(q(25,155),'упрямо упорно'));
assert.ok(!testAnswer(q(25,30),'на нет'));
for(const t of paperBank[22]){
 assert.equal(t.left.length,5,t.id);
 assert.equal(new Set(t.right).size,9,t.id);
 for(let i=0;i<5;i++){
  const term=t.right[Number(t.keys[0][i])-1];
  if(['аллитерация','ассонанс','метонимия'].includes(term))assert.ok(t.marks29?.[i].length,t.id);
  for(const k of t.marks29?.[i]||[])assert.ok(k>=0&&k<t.left[i].length,t.id);
  assert.ok(!t.left[i].includes('Изобразительно-выразительные средства языка'),t.id);
 }
 for(const exam of [false,true])if(t.marks29)assert.match(question26(t,exam),/signal29/);
}
console.log(Object.keys(review29).length,'revisions and',paperBank[22].length,'matching tasks verified');
