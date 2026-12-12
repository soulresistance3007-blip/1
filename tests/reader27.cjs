// Run from the project root with node tests/reader27.cjs.
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync(name,'utf8');
const run=vm.createContext({addedLessons:Object.fromEntries(Array.from({length:26},(_,i)=>[i+1,{chapter:[]}]))});
for(const name of ['expert/corpus.js','workbook/words27.js','workbook/chapters27.js']){
  vm.runInContext(read(name),run,{filename:name});
}
const [bank,dict,keys,chapters]=vm.runInContext('[paperBank[4],words27,checkedStress,chapters27]',run);
const fold=w=>w.toLowerCase().replaceAll('ё','е');
const stress=w=>w.search(/[АЕЁИОУЫЭЮЯ]/);
const words=dict.stress.flat();
const extras='вручАт дозвонЯтся зАняло звонЯт кровоточИт накренЯтся ободрЁн позвонИшь сверлИшь'.split(' ');
assert.equal(dict.pairs.length,144);
assert.equal(dict.pairs.flat().length,334);
assert.ok(dict.pairs.every(pair=>pair.length>=2&&pair.every(([a,b])=>a&&b)));
for(const w of ['аэропОрты','вОвремя','нАчал','озлОбить','заселЁнный','прИняли','понЯвший','облегчИт','прибылА','красИвее'])assert(words.includes(w),w);
for(const w of words)assert.equal(w.match(/[АЕЁИОУЫЭЮЯ]/g)?.length,1,w);
let checked=0;
for(const item of bank){
 const expected=keys[item.src][1];
 assert.equal(expected.length,5);
 const actual=[];
 item.options.forEach((s,i)=>{
  assert.equal(s.match(/[АЕЁИОУЫЭЮЯ]/g)?.length,1,s);
  const token=s.match(/[а-яё]*[АЕЁИОУЫЭЮЯ][а-яё]*/u)[0];
  assert([...words,...extras].includes(expected[i]),expected[i]);
  assert.equal(fold(token),fold(expected[i]));
  if(stress(token)===stress(expected[i]))actual.push(i+1);
  checked++;
 });
 assert.equal(actual.join(''),item.keys[0],item.id);
}
assert.equal(Object.keys(chapters).length,26);
for(const c of Object.values(chapters)){
 assert.ok(c.rows.length>=4&&c.rows.every(row=>row.length===3&&row.every(Boolean)));
 assert.ok(c.choices.length===3&&c.answer>=0&&c.answer<3&&c.feedback);
}
const theory=read('workbook/lessons27.js')+Object.values(chapters).map(c=>[c.problem,c.analysis,...c.rows.flat(),c.feedback].join(' ')).join(' ');
for(const token of theory.match(/[а-яёА-ЯЁ]+́[а-яё]*/gu)){
 const candidates=words.filter(w=>fold(w)===fold(token.replace('́','')));
 if(candidates.length)assert.ok(candidates.some(w=>stress(w)+1===token.indexOf('́')),token);
}
console.log(checked,'verified positions,',Object.values(chapters).reduce((n,c)=>n+c.rows.length,0),'rule entries');
