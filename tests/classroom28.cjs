'use strict';
// From the project root run node tests/classroom28.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const ctx=vm.createContext({
  addedLessons:Object.fromEntries(Array.from({length:26},(_,i)=>[i+1,{chapter:[]} ])),
  escapeHtml:String
});
for(const f of ['expert/corpus.js','expert/proof28.js','workbook/chapters27.js','workbook/practice28.js']){
  vm.runInContext(read(f),ctx,{filename:f});
}
const {paperBank,restoreRows28,chapters27,learning28,lex28,restored28}=vm.runInContext(
  '({paperBank,restoreRows28,chapters27,learning28,lex28,restored28})',ctx);
let rules=0,exercises=0,items=0,rows=0,letters=0;
const questions=new Set();
for(let n=1;n<=26;n++){
  const chapter=chapters27[n];
  rules+=chapter.rows.length;
  assert.ok(learning28[n].length);
  for(const item of learning28[n]){
    assert.ok(item.step>=1);
    assert.equal(chapter.rows[item.id][0],item.tag);
    for(const k of ['key','other','question','why','tag','body','a','b'])assert.ok(item[k]?.trim(),n+' '+k);
    assert.notEqual(item.key,item.other);
    assert(!questions.has(item.question));
    questions.add(item.question);
    exercises++;
  }
}
for(const n of [5,14,22,25])for(const row of lex28[n])assert.ok(row.length===2&&row.every(Boolean));
for(let n=9;n<=12;n++)for(const t of paperBank[n]){
  const data=restored28[t.id];
  assert.ok(data&&data.length===5,t.id);
  const answers=[];
  items++;
  t.options.forEach((row,j)=>{
    const gaps=row.match(/…|\.{2,}/g);
    assert.equal(gaps.length,n<11?3:2,t.id);
    assert.equal(data[j].length,gaps.length,t.id);
    assert.match(data[j],/^[а-яё]+$/);
    if(new Set(data[j]).size===1)answers.push(j+1);
    rows++;letters+=gaps.length;
  });
  assert.equal(answers.join(''),t.keys[0],t.id);
  const markup=restoreRows28(t);
  assert.equal(markup.match(/<li>/g).length,5);
  assert.doesNotMatch(markup,/undefined|…|\.{2,}/);
}
assert.equal(paperBank[11].find(t=>t.src===107).keys[0],'125');
assert.match(paperBank[11].find(t=>t.src===13).options[1],/шёлк\.\.вый/);
assert.equal(items,Object.keys(restored28).length);
for(const f of ['workbook/desk28.css','workbook/practice28.js','workbook/desk28.js','workbook/library28.js','expert/proof28.js']){
 assert.ok(read('sw.js').includes(f)&&read('index.html').includes(f)&&fs.existsSync(f));
}
console.log({rules,exercises,items,rows,letters});
