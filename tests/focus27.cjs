'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const ctx=vm.createContext({escapeHtml:String,selectedDigits:[],taskChecked:false});
for(const f of ['expert/corpus.js','expert/focus.js','expert/assessment27.js']){
 vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});
}
const {paperBank,focusBlocks,readingText,testAnswer,passage26,explain26,firstTier}=vm.runInContext('({paperBank,focusBlocks,readingText,testAnswer,passage26,explain26,firstTier})',ctx);
assert.equal(focusBlocks.length,50);
assert.deepEqual([...firstTier.flat()].sort(),[...focusBlocks.map(d=>d[0])].sort());
for(const [id,,old,blank,kind,keys,,word,,correct,,item] of focusBlocks){
 const tasks=[1,2,3].map(n=>paperBank[n].find(q=>q.src===id));
 const [one,two,three]=tasks;
 assert.equal(readingText(one).split('⟨…⟩').length,2);
 for(const t of tasks){
  assert.equal(t.level,'expert');assert.equal(readingText(t),readingText(one));
  assert.equal(passage26(t,true).includes('id="reading-1"'),t===one);
  assert(!passage26(t,false).match(/СМИТАП|Решаем задания|Ответами к заданиям/));
  t.answer=t.mode==='pick'?[...t.keys[0]].map(Number):[t.keys[0]];
  assert(!explain26(t).match(/undefined|Ключ автора/));
  for(const key of t.keys)assert(testAnswer(t,key));
 }
 assert.equal(two.answer.includes(word),correct);
 assert(!three.answer.includes(item));
 assert(one.keys.every(k=>testAnswer(one,k.toUpperCase().replaceAll(' ',''))));
 for(const t of [two,three])assert(t.options.length===5&&t.answer.length>0&&t.answer.length<5);
}
for(const t of paperBank[26]){
 t.keys.forEach(key=>assert(testAnswer(t,key)));
 assert(!testAnswer(t,''));
}
const twin=paperBank[26].find(t=>t.src===155);
assert(testAnswer(twin,'83 77'));assert(testAnswer(twin,'77 83'));assert(!testAnswer(twin,'73 78'));
const hashes=new Set();
for(let i=0;i<16;i++)for(const type of ['tap','nav','ok','err']){
 const data=fs.readFileSync('workbook/sounds/packs30/'+i+'-'+type+'.wav');
 assert.equal(data.readUInt16LE(22),2);
 assert.equal(data.readUInt32LE(24),24000);
 const samples=new Int16Array(data.buffer,data.byteOffset+44,(data.length-44)/2);
 assert.equal(samples[0],0);assert.equal(samples.at(-1),0);
 assert(samples.every(s=>Math.abs(s)<.29*32768)&&samples.some(s=>Math.abs(s)>.04*32768));
 hashes.add(createHash('sha256').update(data).digest('hex'));
}
assert.equal(hashes.size,64);
console.log('50 linked triples, all #26 keys and 64 audio cues checked');
