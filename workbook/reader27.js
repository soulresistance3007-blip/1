'use strict';
const demo27='https://doc.fipi.ru/ege/demoversii-specifikacii-kodifikatory/2027/ru_11_2027.zip';
const nav27='https://doc.fipi.ru/navigator-podgotovki/navigator-ege/2026/ru-';
const topics27=['','1-fonetika','2-leksika-i-frazeologija','3-grammatika-morfologija','4-grammatika-sintaksis','5-orfografija','6-punktuacija','7-vyrazitelnost-russkoj-rechi','8-rech'];
const guide27=[0,8,2,8,1,2,2,3,4,5,5,5,5,5,5,5,6,6,6,6,6,6,7,8,8,2,8];
const speech27=['Существительные','Прилагательные','Глаголы','Причастия и отглагольные прилагательные','Деепричастия','Наречия'];
const say27=w=>w.replace(/[АЕЁИОУЫЭЮЯ]/g,v=>v==='Ё'?'ё':v.toLowerCase()+'́');
const label27=w=>w==='Отзыв'?'о книге':w==='отзЫв'?'посла':'';
const fold27=s=>s.toLowerCase().replaceAll('ё','е').replaceAll('́','').trim();
const stress27=words27.stress.flatMap((group,part)=>group.map(word=>({word,part})));
const pair27=words27.pairs;
const h27=x=>escapeHtml(String(x));
const fmt27=s=>h27(s).replace(/([аеёиоуыэюяАЕЁИОУЫЭЮЯ]́)/gu,'<b class="accent27">$1</b>');
function sources27(n){
 return '<footer class="sources27"><a href="'+demo27+'" target="_blank" rel="noopener">ФИПИ · Документы ЕГЭ-2027, ZIP</a><a href="'+nav27+topics27[guide27[n]]+'.pdf" target="_blank" rel="noopener">Навигатор ФИПИ · 2026, PDF</a>'+([4,5,7,9,10].includes(n)?'<a href="https://ruslang.ru/normativnyje_slovari" target="_blank" rel="noopener">Нормативные словари русского языка</a>':'')+'</footer>';
}
function table27(rows){
 return '<dl class="table27">'+rows.map(([tag,body,example])=>'<div><dt>'+h27(tag)+'</dt><dd><p>'+fmt27(body)+'</p><div class="eg27">'+fmt27(example)+'</div></dd></div>').join('')+'</dl>';
}
function quiz27(n){
 const c=chapters27[n];
 return '<section class="check27" data-check27="'+n+'"><small>Сверь решение</small><h4>'+fmt27(c.question)+'</h4>'+c.choices.map((s,i)=>'<button type="button" data-option27="'+i+'">'+h27(s)+'</button>').join('')+'<p role="status"></p></section>';
}
function demoCard27(){
 const rows=[['озлОбить','озло́бить · ударение на втором слоге'],['нАчал','на́чал · сравни с формой начала́'],['накрЕнятся','накреня́тся · ударение на окончании, как в накрени́тся'],['аэропОрты','аэропо́рты · сохраняется ударение слова аэропо́рт'],['заселЁнный','заселённый · в полной форме под ударением Ё']];
 return '<article class="demo27"><small>Демоверсия ФИПИ · ЕГЭ-2027</small><h4>Задание 4</h4><p>Отметь все слова с верно выделенной ударной гласной.</p>'+rows.map(([w,r],i)=>'<button type="button" data-demo27="'+(i+1)+'" aria-pressed="false">'+(i+1)+') '+w+'</button><p hidden>'+fmt27(r)+'</p>').join('')+'<button type="button" data-grade27>Сверить с ключом</button><p role="status"></p></article>';
}
function read27(n,steps,outline){
 const c=chapters27[n];
 return '<article class="reader27"><small>ЕГЭ-2027 · Разбор задания '+n+'</small><h4>'+h27(c.title)+'</h4><p class="problem27">'+fmt27(c.problem)+'</p><details class="why27"><summary>Показать ход решения</summary><p>'+fmt27(c.analysis)+'</p></details>'+
 '<nav class="quick27"><button type="button" data-lesson-page="1">К упражнениям →</button><button type="button" data-lesson-page="'+(courseUnits[n].length+1)+'">Практикум</button></nav>'+
 '<details class="contents27"><summary>Все этапы урока</summary><ol class="unit-index">'+outline+'</ol></details>'+
 lexicon27(n)+'<h4>Порядок решения</h4><ol class="algorithm27">'+steps.map(x=>'<li>'+h27(x)+'</li>').join('')+'</ol>'+
 '<h4>Правила и примеры</h4>'+table27(c.rows)+(n===4?demoCard27():'')+quiz27(n)+sources27(n)+'</article>';
}
const rowMap27={
 1:[[0],[1],[3,4,5],[2],[6],[7],[7]],2:[[0,1],[3],[2],[4]],3:[[0],[1],[2],[3,4],[5]],
 4:[[0,1,2,3],[4,5],[6],[7,9],[8,9]],5:[[1,2],[0],[3],[5],[4]],6:[[0],[1],[2],[3,4,5]],
 7:[[0],[1,2],[4,5],[6,3],[3],[7,8]],8:[[0,1],[5],[4],[2,3],[6],[7],[10],[8],[9],[0]],
 9:[[0],[1,2],[3,4,5],[6],[7,8],[9,10],[11]],10:[[0,1,2],[6,7,8,9],[3,4,5]]
};
function unit27(u,n,i,drills){
 const rows=chapters27[n].rows;
 const mapped=rowMap27[n]?.[i];
 const show=mapped?mapped.map(k=>rows[k]):[];
 const focus=n===4?[[0],[2],[2],[1,5],[3,4]][i]:null;
 const study=!!addedLessons[n];
 const worked=study?'<div class="solved27"><h5>Сравни</h5><p>'+fmt27(u.caseText)+'</p><p>'+fmt27(u.steps[0])+'</p><p><strong>'+h27(u.examples[1][0])+'</strong> · '+fmt27(u.examples[1][1])+'</p></div>':
 '<dl class="unit-pairs">'+u.examples.map(([a,b])=>'<div><dt>'+h27(a)+'</dt><dd>'+fmt27(b)+'</dd></div>').join('')+'</dl><section class="unit-case"><h5>Разбор примера</h5><blockquote>'+fmt27(u.caseText)+'</blockquote><ol>'+u.steps.map(x=>'<li>'+fmt27(x)+'</li>').join('')+'</ol></section>';
 return '<article class="unit-sheet reader27"><div class="unit-rule"><small>Тема '+(i+1)+' из '+courseUnits[n].length+'</small><h4>'+h27(u.title)+'</h4><p>'+fmt27(u.rule)+'</p></div>'+
 (show.length?table27(show):'')+worked+
 (n===4||n===5?lexicon27(n,focus):'')+
 '<section class="unit-practice"><h5>Теперь самостоятельно</h5>'+drills+'</section><button type="button" class="study-button" data-lesson-page="0">Вся теория по №'+n+'</button>'+sources27(n)+'</article>';
}
function rule27(n){
 const c=chapters27[n];
 return '<div class="reader27 rules27"><a class="go27" target="_blank" rel="noopener" href="?course=route&lesson='+n+'">Открыть урок №'+n+'</a>'+lexicon27(n)+table27(c.rows)+sources27(n)+'</div>';
}
function readStore27(key){
 try{return JSON.parse(localStorage.getItem('orfo27-'+key)||'{}')||{}}catch{return {}}
}
function saveStore27(key,value){
 try{localStorage.setItem('orfo27-'+key,JSON.stringify(value))}catch{}
}
function wordList27(n,query='',filter='all'){
 const q=fold27(query);
 const mistakes=readStore27('wrong'+n);
 const empty='<p>Ничего не найдено. Проверь фильтр или введи часть слова.</p>';
 if(n===4){
  const matches=stress27.filter(({word,part})=>(filter==='all'||filter==='wrong'&&mistakes[word]||String(part)===filter)&&fold27(word+' '+label27(word)).includes(q));
  return matches.length?'<p>Найдено форм · '+matches.length+'</p>'+speech27.map((name,i)=>{
    const list=matches.filter(x=>x.part===i);if(!list.length)return '';
    return '<h5>'+name+'</h5><div class="wordgrid27">'+list.map(({word})=>'<span>'+fmt27(say27(word))+' '+label27(word)+'</span>').join('')+'</div>';
  }).join(''):empty;
 }
 const matches=pair27.filter(group=>group.some(([w,x])=>fold27(w+' '+x).includes(q))&&(filter!=='wrong'||group.some(([w])=>mistakes[w])));
 return matches.length?'<p>Найдено групп · '+matches.length+'</p>'+matches.map(group=>'<dl class="pairs27">'+group.map(([word,ctx])=>'<div><dt>'+h27(word)+'</dt><dd>'+h27(ctx)+'</dd></div>').join('')+'</dl>').join(''):empty;
}
function lexicon27(n,focus=null){
 if(![4,5].includes(n))return '';
 const isStress=n===4;
 const label=isStress?'Словник ударений':'Словарь паронимов';
 const list=isStress?'6 разделов · словоформы и начальные формы':'144 группы · 334 слова с контекстами';
 const head=isStress?'Выбери ударную гласную':'Выбери слово по смыслу';
 return '<section class="lex27" data-lex27="'+n+'" data-parts="'+(focus||[]).join(',')+'"><small>Навигатор ФИПИ · список 2026</small><h4>'+label+'</h4><p>'+list+'</p><details class="collection27"><summary>Поиск и полный список</summary><input type="search" placeholder="'+(isStress?'Например, аэропорты':'Например, гарант')+'" aria-label="Поиск в словаре"><select aria-label="Фильтр словаря"><option value="all">Все слова</option><option value="wrong">Мои ошибки</option>'+(isStress?speech27.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join(''):'')+'</select><div class="entries27">'+wordList27(n)+'</div></details><details class="practice27"><summary>'+head+'</summary><div class="game27"></div></details></section>';
}
function refresh27(lex){
 lex.querySelector('.entries27').innerHTML=wordList27(+lex.dataset.lex27,lex.querySelector('input').value,lex.querySelector('select').value);
}
function wordGame27(lex,errorsOnly=false){
 const n=+lex.dataset.lex27,wrap=lex.querySelector('.game27');
 const parts=lex.dataset.parts?lex.dataset.parts.split(',').map(Number):[];
 const misses=readStore27('wrong'+n);
 const deck=n===4?stress27.filter(({word,part})=>(!parts.length||parts.includes(part))&&(!errorsOnly||misses[word])&&word.match(/[аеёиоуыэюя]/gi).length>1):
 pair27.flatMap(g=>g.map(([word,ctx])=>({word,ctx,g}))).filter(({word})=>!errorsOnly||misses[word]);
 const cards=shuffle(deck).slice(0,10);
 let pos=0,score=0;
 function write(){
  const item=cards[pos];
  if(!item){
   wrap.innerHTML='<p>'+(cards.length?'Верно с первой попытки · '+score+' из '+cards.length:'В этой подборке ошибок пока нет.')+'</p><button type="button" data-restart>Новая серия</button>';
   wrap.querySelector('button').onclick=()=>wordGame27(lex);return;
  }
  const {word,part,g,ctx}=item;
  let right,html='<small>'+(pos+1)+' / '+cards.length+'</small>';
  if(n===4){
   right=word.search(/[АЕЁИОУЫЭЮЯ]/);
   html+='<p>'+speech27[part]+' '+label27(word)+'</p><div class="vowel27">'+[...word.toLowerCase().replaceAll('ё','е')].map((ch,i)=>/[ауоеыяиюэё]/.test(ch)?'<button type="button" aria-label="Буква '+ch+', позиция '+(i+1)+'" data-guess="'+i+'">'+ch+'</button>':ch).join('')+'</div><p class="hint27">Нажми на гласную. На время проверки ё заменена на е.</p>';
  }else{
   const opts=shuffle(g.map(v=>v[0]));right=opts.indexOf(word);
   html+='<p>'+h27(ctx)+'</p>'+opts.map((w,i)=>'<button type="button" data-guess="'+i+'">'+h27(w)+'</button>').join('');
  }
  wrap.innerHTML=html+'<p role="status"></p><button type="button" data-next hidden>Дальше →</button><button type="button" data-errors>Повторить ошибки</button>';
  wrap.querySelector('[data-errors]').onclick=()=>wordGame27(lex,true);
  const next=wrap.querySelector('[data-next]');
  next.onclick=()=>{pos++;write();wrap.querySelector('button')?.focus({preventScroll:true})};
  for(const key of wrap.querySelectorAll('[data-guess]'))key.onclick=()=>{
   const ok=+key.dataset.guess===right;
   if(ok)score++;
   const wrong=readStore27('wrong'+n);
   if(ok)delete wrong[word];else wrong[word]=true;
   saveStore27('wrong'+n,wrong);refresh27(lex);
   for(const a of wrap.querySelectorAll('[data-guess]')){
    a.disabled=true;
    if(+a.dataset.guess===right)a.dataset.state='yes';else if(a===key)a.dataset.state='no';
   }
   wrap.querySelector('[role=status]').innerHTML=(ok?'Верно. ':'Запомни. ')+(n===4?fmt27(say27(word))+' '+label27(word):g.map(([w,c])=>'<b>'+h27(w)+'</b> — '+h27(c)).join('<br>'));
   next.hidden=false;next.textContent=pos===cards.length-1?'Итог серии':'Дальше →';
  };
 }
 write();
}
document.addEventListener('toggle',e=>{
 if(e.target.matches?.('.practice27[open]')&&!e.target.querySelector('.game27').childElementCount)wordGame27(e.target.closest('.lex27'));
},true);
document.addEventListener('input',e=>{if(e.target.matches('.lex27 input,.lex27 select'))refresh27(e.target.closest('.lex27'))});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-option27')){
  const wrap=b.closest('.check27'),c=chapters27[wrap.dataset.check27],ok=Number(b.dataset.option27)===c.answer;
  for(const btn of wrap.querySelectorAll('button')){btn.disabled=true;if(+btn.dataset.option27===c.answer)btn.dataset.state='yes';else if(btn===b)btn.dataset.state='no'}
  wrap.querySelector('[role=status]').textContent=(ok?'Верно. ':'Разберём ответ. ')+c.feedback;
 }
 if(b.hasAttribute('data-demo27'))b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
 if(b.hasAttribute('data-grade27')){
  const box=b.closest('.demo27'),buttons=[...box.querySelectorAll('[data-demo27]')];
  const reset=buttons[0].disabled;
  const answer=buttons.filter(el=>el.getAttribute('aria-pressed')==='true').map(el=>el.dataset.demo27).join('');
  for(const el of buttons){
   el.disabled=!reset;el.nextElementSibling.hidden=reset;
   if(reset){el.setAttribute('aria-pressed','false');delete el.dataset.state}
   else el.dataset.state=el.dataset.demo27==='3'?'no':'yes';
  }
  b.textContent=reset?'Сверить с ключом':'Ещё раз';
  box.querySelector('[role=status]').textContent=reset?'':(answer==='1245'?'Верно. ':'Твой ответ — '+(answer||'пропуск')+'. ')+'Ключ ФИПИ — 1245. В третьей строке ударение смещено.';
 }
});
