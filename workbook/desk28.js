'use strict';
const desk28=(()=>{
 const e=h27, f=fmt27;
 const paths={
  back:'M19 12H5m6-6-6 6 6 6',next:'M5 12h14m-6-6 6 6-6 6',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  mark:'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z',
  steps:'M4 6h1m0 6H4m1 6H4M9 6h11M9 12h11M9 18h11',
  pen:'m4 15-1 6 6-1L21 8l-5-5Zm9-9 5 5M4 15l5 5',
  yes:'m5 12 4 4 10-10',clock:'M12 6v6l4 2M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0',down:'m6 9 6 6 6-6',
  new:'M4 5v6h6M4 11a8 8 0 1 1 2 7',test:'M5 3h14v18H5ZM9 8h6m-6 4h6m-6 4h3'
 };
 const icon=k=>'<svg class="ic28" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
 const jump=(n,label,step=0,cls='')=>`<button type="button" class="${cls}" data-course-lesson="${n}" data-resume="${step}">${label}</button>`;
 const btn=(attrs,html,cls='')=>`<button type="button" class="b28 ${cls}" ${attrs}>${html}</button>`;
 const opt=(label,i,val)=>'<option value="'+i+'" '+(val===i?'selected':'')+'>'+e(label)+'</option>';
 const groups=[1,4,9,16,22];
 const locate=n=>masterLessons.find(x=>x[0]===n);
 const title=n=>locate(n)[1].replace(/: /g,' · ');
 const memory=k=>readStore27('desk'+k);
 const remember=(k,x)=>saveStore27('desk'+k,x);
 const number=i=>String(i).padStart(2,'0');
 function heroArt(){
  return `<svg class="art28" viewBox="0 0 340 205" aria-hidden="true">
  <path d="M0 130 C45 42 100 184 152 91 S333 87 314 30 M20 160C70 89 120 212 220 145S360 190 355 80" fill="none" stroke="#fff" stroke-opacity=".20" stroke-width="1.3" />
  <g transform="rotate(-10 177 106)">
   <path d="M58 64 Q99 40 170 68 Q215 40 288 59 L288 170 Q211 150 170 180 Q99 157 58 176Z" fill="#11153c" opacity=".36" transform="translate(2 9)"/>
   <path d="M51 58 Q113 39 169 65 Q219 41 286 54L292 166 Q215 150 173 176 Q111 153 49 172Z" fill="#f7b830" stroke="#ffce65" stroke-width="4"/>
   <path d="M59 55H281V161Q216 146 172 171Q107 149 56 165Z" fill="#c6d0ef"/>
   <path d="M62 46 Q112 27 170 60L172 164 Q122 132 60 152Z" fill="#fefaf0"/>
   <path d="M170 60 Q219 26 276 45L282 152Q220 133 172 164Z" fill="#e9eefe"/>
   <g fill="none" stroke="#9faacd" stroke-width="3.2" stroke-linecap="round"><path d="M80 100q36-9 72 7M80 111q36-9 72 7M80 122q36-9 59 3M192 74q29-18 67-12M192 86q29-18 67-12M192 98q29-18 67-12M192 120q29-18 48-14M192 132q29-18 67-12"/></g>
   <path d="m101 84 13-30h6l13 30h-8l-2-6h-13l-2 6zm11-12h9l-4-11z" fill="#373571"/>
   <path d="m99 55 2-9 10 1" fill="none" stroke="#ff895c" stroke-width="4"/>
   <path d="M196 104q31-17 61-12" fill="none" stroke="#45cabb" stroke-width="6"/>
   <path d="M148 151v34l-8-7-8 4v-36" fill="#f37155"/>
  </g>
  <g transform="rotate(34 261 88)"><rect x="251" y="8" width="19" height="123" rx="4" fill="#ffba37"/><path d="M264 16h6v116h-6z" fill="#ed823d"/><path d="M251 23h19" stroke="#fef8e8" stroke-width="6"/><path d="M251 130h19l-10 24z" fill="#ffe9bc"/><path d="M256 143h9l-5 12z" fill="#26254b"/></g>
  <path fill="#80ecdd" d="m54 26 4 11 11 4-11 4-4 11-4-11-11-4 11-4zm240 108 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <circle cx="120" cy="15" r="4" fill="#ffd77e"/><circle cx="35" cy="140" r="4" fill="white"/></svg>`;
 }
 // One local entry per mini-test. The course queue is separate from timed practice.
 let pending;
 function review(n,i){pending={n,i}}
 function queue(){
  return Object.keys(memory('retry')).map(k=>k.split('-').map(Number))
   .filter(([n,i])=>learning28[n]&&Number.isInteger(i)&&i>=0&&i<=learning28[n].length);
 }
 function retryLink([n,i],label){
  return btn('data-course-lesson="'+n+'" data-review28="'+i+'"',icon('new')+'<span>'+label+'<small>№ '+n+' · '+e(learning28[n][i-1]?.tag||title(n))+'</small></span>'+icon('next'),'repeat29');
 }
 function home(routes,next,total){
  let recent;
  try{recent=JSON.parse(localStorage.getItem('reader-place'))}catch{}
  const last=routes.find(x=>x.num===recent?.n);
  const chosen=last||next;
  const again=queue();
  const action=last?'Продолжить':next.due?'Повторить':'Начать';
  const completed=routes.reduce((s,r)=>s+r.completed,0),all=routes.reduce((s,r)=>s+r.total,0);
  return `<div class="route28">
   <article class="hero28">${heroArt()}<div>
    <h3 tabindex="-1">${e(title(chosen.num))}</h3>
    <p>Урок ${chosen.num} из 26 &nbsp;·&nbsp; ${e(blockLabels[blockStart(chosen.num)])}</p>
    ${jump(chosen.num,action+icon('next'),last?recent.step:chosen.step,'resume27 start28')}
   </div></article>
   <div class="status28"><span><b>${total} из 26</b> уроков освоено</span><progress value="${completed+total}" max="${all+26}" aria-label="Прогресс курса"></progress><span>${completed} из ${all} практических этапов</span></div>
   ${again.length?retryLink(again[0],'Повторить ошибки · '+again.length):''}
   <div class="browse28"><h3>Все уроки</h3><label><span>Раздел</span><select aria-label="Раздел курса" data-filter28>${['Все разделы',...groups.map(k=>blockLabels[k]),'На повторение'].map((l,i)=>opt(l,i,0)).join('')}</select></label></div>
   ${groups.map((g,i)=>`<section class="course-group" data-set28="${i+1}"><h4>${e(blockLabels[g])}</h4><div class="list28">${routes.filter(x=>blockStart(x.num)===g).map(r=>{
    const label=r.due?'Пора повторить':r.mastered?'Освоено':r.completed===r.total?'К зачёту':r.completed?'Решено '+r.completed+' из '+r.total:chapters27[r.num].rows.length+' '+plural(chapters27[r.num].rows.length)+' · '+courseUnits[r.num].length+' '+plural(courseUnits[r.num].length,['тема','темы','тем']);
    const solved=Object.values(memory('right'+r.num)).filter(Boolean).length;
    return jump(r.num,`<span class="tile28">${r.mastered?icon('yes'):number(r.num)}</span><span>${e(title(r.num))}<small>${label}</small></span><span class="meter29">${solved?'Проверка · '+solved+' из '+(learning28[r.num].length+1):''}</span>${icon('next')}`,r.step,'row28'+(r.due?' due28':'')+(r.mastered?' ok28':''))
    }).join('')}</div></section>`).join('')}<p class="empty28" hidden>Уроков к повторению пока нет.</p></div>`;
 }
 function plural(n,forms=['правило','правила','правил']){return forms[(n%100>10&&n%100<15)?2:n%10===1?0:[2,3,4].includes(n%10)?1:2]}
 function shell(n,step,pages,completed){
  const count=pages.length;
  const rows=pages.map((text,i)=>`<button type="button" data-lesson-page="${i}" ${step===i?'aria-current="step"':''}><i>${completed[i]?icon('yes'):i===0?icon('book'):i===count-1?icon('test'):i===count-3?icon('pen'):number(i)}</i>${e(text.replace(/: /g,' · '))}</button>`).join('');
  return `<header class="lesson28"><div>${btn('data-course-home',icon('back')+'Все уроки','plain28')}<span>${e(blockLabels[blockStart(n)])} &nbsp; / &nbsp; № ${n}</span></div>
   <h3 tabindex="-1">${e(title(n))}</h3></header>
   <div class="spread28"><aside><details class="index28" ${matchMedia('(min-width: 900px)').matches?'open':''}>
    <summary>${icon('steps')}<span>План урока</span><small>${step+1} / ${count}</small>${icon('down')}</summary>
    <nav aria-label="Выбрать шаг">${rows}</nav></details><progress aria-label="Позиция в уроке" max="${count}" value="${step+1}"></progress></aside>
    <div class="sheet28" data-lesson28="${n}" data-step28="${step}"></div></div>`;
 }
 const desktop=matchMedia('(min-width: 900px)');
 desktop.addEventListener('change',()=>{const plan=document.querySelector('.index28');if(plan)plan.open=desktop.matches});
 function formatExample(s){
  return f(s).replace(/(⟨…⟩|\.\.|…|\(\d{1,2}\))/g,'<mark>$1</mark>');
 }
 function examples(item){
  return `<div class="pair28"><div><small>А</small><div>${f(item.a)}</div></div><div><small>Б</small><div>${f(item.b)}</div></div></div>`;
 }
 function tabs(n){
  const labels=['Разбор','Правила','Проверка'];
  if(lex28[n]||[4,5].includes(n))labels.push('Словарь');
  return `<div class="reader27 lesson-reader28" data-page28="${n}"><nav class="modes28" aria-label="Материалы урока">${labels.map((name,i)=>btn('data-mode28="'+i+'" aria-pressed="false"',name)).join('')}</nav><div class="card28"></div></div>`;
 }
 function preview(n){
  const c=chapters27[n],steps=locate(n)[2];
  return `<h4>${e(c.title)}</h4>
   <blockquote class="sample28">${formatExample(c.problem)}</blockquote>
   <details class="reveal28"><summary>Разобрать пример ${icon('down')}</summary><p>${f(c.analysis)}</p></details>
   <details class="reveal28"><summary>Алгоритм решения ${icon('down')}</summary><ol class="how28">${steps.map((text,i)=>'<li><b>'+number(i+1)+'</b><span>'+f(text)+'</span></li>').join('')}</ol></details>
   <div class="next28">${btn('data-mode28="1"','Изучить правила '+icon('next'),'primary28')}${btn('data-mode28="2"','Проверить себя','plain28')}</div>
   ${n===4?'<details class="reveal28"><summary>Задание из демоверсии ФИПИ '+icon('down')+'</summary>'+demoCard27()+'</details>':''}`;
 }
 function pager(i,total,action,opts,attr){
  return `<nav class="pages28" aria-label="Листать карточки">${btn('aria-label="Предыдущая карточка" '+action+'="'+(i-1)+'" '+(i===0?'disabled':''),icon('back'))}
  <label>${opts?'<span class="counter29" aria-hidden="true">'+(attr==='data-pick28'?'Правило ':'Вопрос ')+(i+1)+' из '+total+icon('down')+'</span><select aria-label="'+(attr==='data-pick28'?'Выбери правило':'Выбери вопрос')+'" '+attr+'>'+opts+'</select>':'<span>Карточка '+(i+1)+' из '+total+'</span>'}</label>
  ${btn('aria-label="Следующая карточка" '+action+'="'+(i+1)+'" '+(i===total-1?'disabled':''),icon('next'))}</nav>`;
 }
 // Link reference rows to their own practice segment. Contrast cards have a specific test.
 const stepByRule={
  2:[1,1,3,2,4,4],11:[2,2,2,1,1,3,2,2,2,2],12:[1,1,2,3,1,1],13:[1,1,2,2,2,3],14:[1,1,2,3,3,3],15:[1,2,3,3,2],
  16:[1,1,1,2],17:[1,1,2,2,3],18:[1,1,1,2],19:[1,2,2,1],20:[3,1,2,3],
  21:[1,1,2,3,3],22:[1,2,7,5,8],23:[1,2,3,4],24:[1,2,3,4],25:[1,1,3,4],26:[1,2,3,4,5]
 };
 function exerciseStep(n,i){
  return stepByRule[n]?.[i]??(rowMap27[n]?.findIndex(list=>list.includes(i))+1);
 }
 function concepts(n,i){
  const rows=chapters27[n].rows,[tag,body,example]=rows[i],item=learning28[n].find(q=>q.id===i);
  const opts=rows.map(([label],j)=>opt(number(j+1)+' · '+label,j,i)).join('');
  const step=exerciseStep(n,i);
  const direct=item?btn('data-test28="'+(learning28[n].indexOf(item)+1)+'"','Проверить себя','primary28'):
   btn('data-lesson-page="'+step+'"','К упражнениям','primary28');
  const marked=libState.saved.has('q'+n+'-'+i);
  return `${pager(i,rows.length,'data-rule28',opts,'data-pick28')}
   <div class="ruleHead29"><h4>${e(tag)}</h4>${btn('data-fav28="'+i+'" aria-pressed="'+marked+'" aria-label="Сохранить правило" title="Сохранить правило"',icon('mark'),'plain28')}</div><p>${f(body)}</p>${item?examples(item):'<blockquote class="sample28">'+formatExample(example)+'</blockquote>'}
   <div class="next28">${direct}
   ${i<rows.length-1?btn('data-rule28="'+(i+1)+'"','Далее '+icon('next'),'plain28'):btn('data-lesson-page="1"','К практике '+icon('next'),'plain28')}</div>`;
 }
 function tests(n,i){
  const list=learning28[n],item=list[i-1],c=chapters27[n];
  const done=memory('right'+n);
  const score=Array.from({length:list.length+1},(_,j)=>done[j]).filter(Boolean).length;
  const opts=[opt('01 · Общая проверка',0,i),...list.map((x,j)=>opt(number(j+2)+' · '+x.tag,j+1,i))].join('');
  const choices=item?shuffle([item.key,item.other]):c.choices;
  return `${pager(i,list.length+1,'data-test28',opts,'data-pick-test28')}<div class="label28"><small>${e(item?.tag||'Общая проверка')}</small><small data-tally28>Решено · ${score}</small></div>
   <section class="check27" data-trial28="${i}"><h4>${formatExample(item?item.question:c.question)}</h4>
   ${choices.map((text,j)=>btn('data-try28="'+j+'"',e(text))).join('')}
   <div role="status"></div></section>
   <div class="next28">${item?btn('data-rule28="'+item.id+'"','К правилу','plain28'):btn('data-mode28="0"','К разбору','plain28')}
   ${i<list.length?btn('data-test28="'+(i+1)+'"','Далее '+icon('next'),'primary28'):btn('data-lesson-page="1"','К упражнениям '+icon('next'),'primary28')}</div>`;
 }
 function glossary(n){
  if(!lex28[n])return lexicon27(n);
  return (n===5?lexicon27(5):'')+'<div class="gloss28"><h4>'+({5:'Как различать паронимы',14:'Наречия и сочетания',22:'Средства выразительности',25:'Слова и обороты'})[n]+'</h4><input type="search" placeholder="Найти слово или пример" aria-label="Искать в словаре" data-gloss28><div class="gloss-list28">'+lex28[n].map(([name,desc],i)=>'<details class="reveal28" '+(i===0?'open':'')+'><summary>'+e(name)+icon('down')+'</summary><p>'+f(desc)+'</p></details>').join('')+'<p hidden>Нет совпадений</p></div></div>';
 }
 function change(box,mode,id=0,scroll=true){
  const n=+box.dataset.page28;
  if(!Number.isInteger(mode)||mode<0||mode>=box.querySelector('.modes28').childElementCount)mode=0;
  const max=mode===1?chapters27[n].rows.length-1:mode===2?learning28[n].length:0;
  if(!Number.isInteger(id)||id<0||id>max)id=0;
  box.querySelectorAll('.modes28 button').forEach((b,j)=>b.setAttribute('aria-pressed',j===mode));
  box.dataset.view28=mode;box.dataset.i28=id;
  box.querySelector('.card28').innerHTML=[preview,concepts,tests,glossary][mode](n,id);
  const spot=memory('spot'+n);spot[mode]=id;spot.mode=mode;remember('spot'+n,spot);
  if(document.body.classList.contains('course-window')){
   const url=new URL(location.href);
   for(const [k,val] of [['view',mode],['card',id]])val?url.searchParams.set(k,val):url.searchParams.delete(k);
   history.replaceState(null,'',url);
  }
  if(scroll){
   const heading=box.querySelector('.card28 h4');
   if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
  }
  if(scroll&&box.getBoundingClientRect().top<0)box.scrollIntoView({block:'start'});
 }
 function init(host,n,step){
  document.getElementById('menu28')?.setAttribute('aria-expanded','false');
  const box=host.querySelector('.lesson-reader28');
  if(box){
   const p=new URLSearchParams(location.search),saved=memory('spot'+n);
   const mode=+(p.get('view')??saved.mode??0);
   if(pending?.n===n){change(box,2,pending.i,false);pending=null}
   else change(box,mode,+(p.get('card')??(p.has('view')?0:saved[mode]??0)),false);
  }
  const workshop=host.querySelector('.workshop');
  if(workshop){
   const saved=workshopAnswers(n);
   const ix=workshops[n].cases.findIndex((item,j)=>saved[j]!==item[1]);
   workshop.insertAdjacentHTML('afterbegin','<div class="worknav28"></div>');
   showCase(workshop,Math.max(ix,0));
  }
 }
 function showCase(workshop,i){
  const cards=[...workshop.querySelectorAll('[data-situation]')];
  if(!cards[i])return;
  cards.forEach((el,k)=>el.hidden=k!==i);
  workshop.querySelector('.worknav28').innerHTML=pager(i,cards.length,'data-case28');
  workshop.querySelector('.morecase28')?.remove();
  if(i<cards.length-1)cards[i].insertAdjacentHTML('afterend',btn('data-case28="'+(i+1)+'"','Следующий пример '+icon('next'),'morecase28'));
 }
 function extras(n,j){
  const group=learning28[n].filter(x=>x.step===j);
  return group.map(item=>`<details class="reveal28"><summary>${e(item.tag)} ${icon('down')}</summary><p>${f(item.body)}</p>${examples(item)}</details>`).join('');
 }
 document.addEventListener('change',ev=>{
  const a=ev.target;
  if(a.matches('[data-filter28]')){
   const all=[...document.querySelectorAll('.route28 [data-set28]')];
   for(const g of all){
    const due=a.value==='6';
    g.hidden=due?!g.querySelector('.due28'):a.value!=='0'&&a.value!==g.dataset.set28;
    g.querySelectorAll('.row28').forEach(b=>b.hidden=due&&!b.classList.contains('due28'));
   }
   document.querySelector('.empty28').hidden=!all.every(g=>g.hidden);
  }
  if(a.matches('[data-pick28],[data-pick-test28]'))change(a.closest('[data-page28]'),a.hasAttribute('data-pick28')?1:2,+a.value);
 });
 document.addEventListener('input',ev=>{
  const a=ev.target;if(!a.matches('[data-gloss28]'))return;
  const q=fold27(a.value),list=a.nextElementSibling;
  let count=0;
  for(const d of list.querySelectorAll('details')){
   d.hidden=!fold27(d.textContent).includes(q);
   d.open=!!q&&!d.hidden;
   if(!d.hidden)count++;
  }
  list.lastElementChild.hidden=count!==0;
 });
 document.addEventListener('click',ev=>{
  const menu=document.getElementById('menu28');
  if(menu&&ev.target.closest('#menu28,[data-course-tab],[data-course-home]')){
   menu.setAttribute('aria-expanded',!!ev.target.closest('#menu28')&&menu.getAttribute('aria-expanded')!=='true');
   return;
  }
  const b=ev.target.closest('#master-content button');if(!b)return;
  const d=b.dataset,box=b.closest('[data-page28]');
  if(d.case28!=null){const w=b.closest('.workshop');showCase(w,+d.case28);if(w.getBoundingClientRect().top<0)w.scrollIntoView();return}
  if(!box)return;
  const n=+box.dataset.page28;
  if(d.mode28!=null){const mode=+d.mode28;change(box,mode,memory('spot'+n)[mode]??0);return}
  if(d.rule28!=null)return change(box,1,+d.rule28);
  if(d.test28!=null)return change(box,2,+d.test28);
  if(d.fav28!=null){
   const id='q'+n+'-'+d.fav28,yes=!libState.saved.has(id);
   libState.saved[yes?'add':'delete'](id);
   try{localStorage.setItem('reader-stars',JSON.stringify([...libState.saved]))}catch{}
   b.title=yes?'Убрать из сохранённых':'Сохранить правило';b.setAttribute('aria-pressed',yes);return;
  }
  if(d.try28!=null){
   const trial=b.closest('[data-trial28]'),j=+trial.dataset.trial28,item=learning28[n][j-1],c=chapters27[n],key=item?.key??c.choices[c.answer];
   const success=b.textContent===key;playTone(success?'ok':'err');
   for(const o of trial.querySelectorAll('button')){
    o.disabled=true;
    if(o.textContent===key)o.dataset.state='yes';else if(o===b)o.dataset.state='no';
   }
   const done=memory('right'+n);
   if(success)done[j]=true;else delete done[j];
   remember('right'+n,done);
   const again=memory('retry'),id=n+'-'+j;
   if(success)delete again[id];else again[id]=true;
   remember('retry',again);
   box.querySelector('[data-tally28]').textContent='Решено · '+Object.keys(done).length;
   trial.querySelector('[role=status]').innerHTML='<strong>'+(success?'Верно.':'Ответ · '+e(key))+'</strong> '+f(item?.why??c.feedback)+(success?'':btn('data-test28="'+j+'"',icon('new')+'Ещё раз','plain28'));
   const rest=queue();
   if(success&&rest.length)trial.insertAdjacentHTML('afterend',retryLink(rest[0],'Следующая ошибка · '+rest.length));
   if(success&&item&&item.id+1<chapters27[n].rows.length){
    const nav=box.querySelector('.next28');
    nav.firstElementChild.outerHTML=btn('data-rule28="'+(item.id+1)+'"','Следующее правило','plain28');
   }
  }
 });
 function unit(u,n,i,drills){
  const pair=u.examples.map(([name,text],i)=>'<div><small>'+e(name)+'</small><div>'+f(text)+(addedLessons[n]&&!i?'<p class="why28">'+f(u.steps[0])+'</p>':'')+'</div></div>').join('');
  const demo=addedLessons[n]?'<div class="pair28 topic28">'+pair+'</div>':
    '<blockquote class="sample28">'+formatExample(u.caseText)+'</blockquote><details class="reveal28"><summary>Решение по шагам '+icon('down')+'</summary><ol class="how28">'+u.steps.map((x,j)=>'<li><b>'+number(j+1)+'</b><span>'+f(x)+'</span></li>').join('')+'</ol></details><details class="reveal28"><summary>Ещё примеры '+icon('down')+'</summary><div class="pair28 topic28">'+pair+'</div></details>';
  return '<article class="unit-sheet reader27"><div class="unit-rule"><small>Тема '+(i+1)+' из '+courseUnits[n].length+'</small><h4>'+e(u.title)+'</h4><p>'+f(u.rule)+'</p></div>'+demo+extras(n,i+1)+
  '<section class="unit-practice"><h5>Теперь самостоятельно</h5>'+drills+'</section>'+btn('data-lesson-page="0"',icon('book')+' Материалы урока','plain28')+'</article>';
 }
 return {exerciseStep,review,shell,home,init,tabs,extras,icon,btn,unit};
})();
