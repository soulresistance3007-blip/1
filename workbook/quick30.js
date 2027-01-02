'use strict';
const reference30=(()=>{
 const root=document.getElementById('view-theory'),get=id=>document.getElementById(id);
 const box=get('theory-guide-content'),picker=get('rules26'),query=get('find30'),saved=get('saved30');
 const menu=get('sections30'),more=get('tools30'),words=root.querySelector('.word-search'),hits=get('matches30');
 const icon=desk28.icon,e=h27;
 let view='',origin=null;
 const title=n=>picker.options[n-1].textContent.replace(/^№?\s*\d+\s*[·.]?\s*/,'');
 const format=s=>fmt27(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
 const items=libraryTopics.flatMap(({id,n,title:name,rows})=>rows.map(([tag,body,sample],i)=>({
   id:id+'-'+i,n,i,section:n?'№ '+n+' · '+title(n):name,tag,body,sample
 })));
 const compact=n=>brief30[n].map(([tag,body],i)=>({tag,body,n,id:'s'+n+'-'+i,section:'№ '+n+' · '+title(n)}));
 const short=expertNumbers.flatMap(compact);
 const extra=expertNumbers.flatMap(n=>FULL_GUIDES[n].sections.map(({head,items},i)=>({
  id:'x'+n+'-'+i,section:'№ '+n+' · '+title(n),n,tag:head,body:items.map(v=>v.replace(/<[^>]*>/g,'')).join(' ')
 })));
 for(const n of expertNumbers){
  const text=workedCase(n).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
  extra.push({id:'x'+n+'-'+FULL_GUIDES[n].sections.length,section:'№ '+n+' · '+title(n),n,tag:'Разбор по шагам',body:text.replace(/^Разбор по шагам /,'')});
 }
 const glossaries=[
  {id:'w4',n:4,title:'Ударения',rows:stress27.map(({word,part})=>[say27(word),[speech27[part],label27(word)].filter(Boolean).join(' · '),''])},
  {id:'w5',n:5,title:'Паронимы',rows:pair27.map(group=>[group.map(([w])=>w).join(' — '),group.map(([w,x])=>w+' — '+x).join('. '),''])}
 ];
 const terms30=glossaries.flatMap(({id,n,title:name,rows})=>rows.map(([tag,body],j)=>({n,tag,body,section:'№ '+n+' · '+name,id:id+'-'+j,word:true})));
 const index=[...short,...items,...extra,...terms30];
 libState.additions=[...glossaries,...expertNumbers.flatMap(n=>[short,extra].map((arr,k)=>({
   id:(k?'x':'s')+n,n,title:title(n),rows:arr.filter(r=>r.n===n).map(r=>[r.tag,r.body.replaceAll('**',''),''])
 })))].map(topic=>({...topic,links:[topic.n]}));
 for(const row of index)row.search=fold27([row.section,row.tag,row.body,row.sample].join(' ').replace(/\*/g,''));
 function showMenu(open){
  menu.hidden=!open;more.setAttribute('aria-expanded',open);
 }
 function clear(){
  view='';query.value='';showMenu(false);
  words.open=false;saved.setAttribute('aria-pressed','false');
 }
 function leave(){origin=null;clear();activeTheorySub='rules'}
 function fromTask(n){
  clear();origin={tab:currentTab,id:currentTask?.id,top:scrollY,number:+n};
  activeTheorySub='rules';activeGuideNum=+n;switchTab('theory');
 }
 function back(){
  const o=origin;if(!o)return;
  playTone('nav');switchTab(o.tab);
  if(currentTab===o.tab)window.scrollTo({top:o.top,behavior:'instant'});
 }
 function show(n){
  clear();activeTheorySub='rules';activeGuideNum=+n;renderTheoryUI();
  window.scrollTo({top:0,behavior:'instant'});
 }
 const star=key=>'<button class="mark30" type="button" data-save30="'+key+'" aria-label="Сохранить правило" aria-pressed="'+libState.saved.has(key)+'">'+icon('mark')+'</button>';
 function detail(row,context=false,expand=false){
  const {tag,body,sample,n,id,i,section}=row;
  const test=n&&i!=null?learning28[n].findIndex(item=>item.id===i):-1;
  const drill=test>=0?'&view=2&card='+(test+1):n&&i!=null?'&step='+desk28.exerciseStep(n,i):'';
  const exercise=drill?'<a target="_blank" rel="noopener" href="./index.html?course=route&lesson='+n+drill+'">К упражнению</a>':'';
  return '<div class="entry30"><details '+(expand?'open':'')+'><summary>'+icon('down')+'<span>'+(context?'<small>'+e(section)+'</small>':'')+e(tag)+'</span></summary>'+
   '<p>'+format(body)+'</p>'+(sample?'<blockquote>'+format(sample)+'</blockquote>':'')+
   (n?'<div class="deep30">'+(context?'<button data-see30="'+n+'">Все правила № '+n+'</button>':'')+
   '<a target="_blank" rel="noopener" href="./index.html?course=route&lesson='+n+(i!=null?'&view=1&card='+i:'')+'">'+(i!=null?'Разобрать в уроке':'Полный урок № '+n)+icon('next')+'</a>'+exercise+'</div>':'')+
   '</details>'+star(id)+'</div>';
 }
 function results(){
  const terms=fold27(query.value).trim().replace(/№\s*/g,'').split(/\s+/).filter(Boolean);
  const numeric=terms.find(t=>/^\d{1,2}$/.test(t));
  const rows=index.filter(row=>{
   if(view==='saved'&&!libState.saved.has(row.id))return false;
   if(view==='basic'&&row.n)return false;
   if(numeric&&+numeric!==row.n)return false;
   if(row.word&&view!=='saved'&&!terms.some(t=>t!==numeric&&t.length>=2))return false;
   return terms.every(t=>t===numeric||row.search.includes(t));
  });
  if(terms.length){
   const rank=r=>fold27(r.tag)===terms.join(' ')?-1:terms.every(t=>fold27(r.tag).includes(t))?0:terms.every(t=>fold27(r.body).includes(t))?1:2;
   rows.sort((a,b)=>rank(a)-rank(b));
  }
  const label=view==='saved'?'Закладки':view==='basic'?'Основы языка':'Найдено';
  hits.innerHTML='<h2 role="status">'+label+' · '+rows.length+'</h2>'+
   (rows.length?rows.map((row,i)=>detail(row,true,i===0)).join(''):'<p>'+(view==='saved'&&!terms.length?'Нажми на закладку рядом с правилом, чтобы сохранить его здесь.':'Совпадений нет. Попробуй часть слова или номер задания.')+'</p>')+
   (terms.length?'<button class="lookup30" data-word30>Поискать в словаре</button>':'');
 }
 function update(){
  const result=!!query.value.trim()||['saved','basic'].includes(view);
  const tab=result?'results':view==='word'?'word':activeTheorySub;
  for(const k of ['etymology','fun','rules'])get('theory-'+k+'-panel').classList.toggle('hidden',tab!==k);
  words.hidden=tab!=='word';hits.hidden=tab!=='results';
  get('back30').hidden=tab==='rules';
  get('back30').innerHTML='<button data-close30>'+icon('back')+'К правилам</button>'+(origin?'<button data-return30>'+(origin.tab==='blitz'?'К блицу':'К заданию')+'</button>':'');
  saved.setAttribute('aria-pressed',view==='saved');
  if(result)results();
 }
 function render(){
  update();
  if(activeTheorySub!=='rules')return;
  const n=+activeGuideNum;
  picker.value=n;
  const group=items.filter(row=>row.n===n);
  const returning=origin&&(origin.tab!=='train'||currentTask?.id===origin.id);
  const label=returning?(origin.tab==='blitz'?'К блицу':'К заданию'):'Тренироваться';
  const core=compact(n);
  const guide=FULL_GUIDES[n];
  box.innerHTML='<article class="note30">'+
   '<div class="subject30"><span>№ '+n+'</span><h2>'+e(title(n))+'</h2>'+icon('down')+'</div>'+
   '<div class="actions30"><a target="_blank" rel="noopener" href="./index.html?course=route&lesson='+n+'">'+icon('book')+'Полный урок №'+n+'</a>'+
   '<button id="btn-drill-from-guide">'+(returning?icon('back'):'')+label+'</button></div>'+
   '<div class="digest30">'+core.map(({id,tag,body})=>'<div><h3>'+e(tag)+'</h3><p>'+format(body)+'</p>'+star(id)+'</div>').join('')+'</div>'+
   ([4,5].includes(n)?'<div class="reader27 rules27">'+lexicon27(n)+'</div>':'')+
   '<div class="moreRules30"><h2>Правила и исключения</h2><button data-expand30 aria-expanded="false">Раскрыть все</button></div>'+
   '<div class="rows30">'+group.map(row=>detail(row)).join('')+'</div>'+
   '<details class="extra27"><summary>Разбор и дополнительные примеры</summary>'+workedCase(n)+
   guide.sections.map(sec=>'<section><h4>'+sec.head+'</h4><ul>'+sec.items.map(it=>'<li>'+it+'</li>').join('')+'</ul></section>').join('')+'</details>'+sources27(n)+'</article>';
  box.querySelector('.subject30').append(picker);
  get('btn-drill-from-guide').onclick=()=>{
   if(returning){back();return}
   playTone('nav');switchTab('train');selectedTaskFilter=String(n);setTrainMode('classic');
  };
 }
 // Keep the native topic selector usable with touch, keyboard and screen readers.
 picker.onchange=()=>{playTone('nav');show(+picker.value);picker.focus({preventScroll:true})};
 query.addEventListener('input',()=>{
  showMenu(false);if(view==='word')view='';activeTheorySub='rules';update();
 });
 query.onfocus=()=>showMenu(false);
 root.addEventListener('click',ev=>{
  const b=ev.target.closest('button,a');if(!b)return;const d=b.dataset;
  if(b===more){showMenu(menu.hidden);return}
  if(b.closest('#sections30'))showMenu(false);
  if(b===saved){const on=view!=='saved';clear();view=on?'saved':'';activeTheorySub='rules';render();return}
  if(d.close30!=null)return show(activeGuideNum);
  if(d.basic30!=null){clear();view='basic';update();return}
  if(d.word30!=null){
   const val=query.value.trim();clear();view='word';update();words.open=true;
   if(val){get('theory-search').value=val;handleDictSearch(val)}
   get('theory-search').focus();return;
  }
  if(d.return30!=null)return back();
  if(d.see30)return show(+d.see30);
  if(d.save30){
   const key=d.save30,on=!libState.saved.has(key);
   libState.saved[on?'add':'delete'](key);
   try{localStorage.setItem('reader-stars',JSON.stringify([...libState.saved]))}catch{}
   root.querySelectorAll('[data-save30="'+key+'"]').forEach(el=>el.setAttribute('aria-pressed',on));
   if(view==='saved')results();
  }
  if(d.expand30!=null){
   const open=b.getAttribute('aria-expanded')!=='true';
   b.setAttribute('aria-expanded',open);b.textContent=open?'Свернуть все':'Раскрыть все';
   box.querySelectorAll('.rows30 details').forEach(el=>el.open=open);
  }
 });
 document.addEventListener('click',ev=>{if(!menu.hidden&&!menu.contains(ev.target)&&!more.contains(ev.target))showMenu(false)});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!menu.hidden){showMenu(false);more.focus()}});
 window.addEventListener('storage',ev=>{
  if(ev.key!=='reader-stars')return;
  try{libState.saved=new Set(JSON.parse(ev.newValue||'[]'))}catch{return}
  if(currentTab==='theory'&&view==='saved')results();
  if(currentTab==='theory')root.querySelectorAll('[data-save30]').forEach(b=>b.setAttribute('aria-pressed',libState.saved.has(b.dataset.save30)));
 });
 window.addEventListener('load',()=>{
  const args=new URLSearchParams(location.search);
  if(args.has('course'))return;
  if(args.get('tab')==='rules'){
   const number=Number(args.get('n'));
   if(expertNumbers.includes(number))activeGuideNum=number;
   switchTab('theory');
  }
  if(args.get('panel')==='sound')get('btn-sound-toggle').click();
 });
 return {render,clear,fromTask,leave};
})();

async function offlineCopy30(){
 const sw=navigator.serviceWorker;
 const note=document.getElementById('offline30');
 const status=text=>{if(note){note.hidden=false;note.textContent=text}};
 const ready='Правила и курс доступны без интернета';
 status('Подготовка офлайн-копии…');
 const confirm=()=>new Promise(resolve=>{
   if(!sw.controller)return resolve(false);
   const channel=new MessageChannel();
   const finish=ok=>{
     clearTimeout(timer);channel.port1.close();
     if(ok)status(ready);
     resolve(ok);
   };
   const timer=setTimeout(()=>finish(false),450);
   channel.port1.onmessage=e=>finish(e.data==='orfo-shell-v1-quick30-1');
   sw.controller.postMessage('offline-release',[channel.port2]);
 });
 sw.addEventListener('controllerchange',confirm);
 const registration=await sw.register('./sw.js',{updateViaCache:'none'});
 if(!await confirm()){
   if(registration.active&&!registration.installing&&!registration.waiting){
     await registration.update().catch(()=>{});
   }
   setTimeout(async()=>{
     if(!await confirm()&&!registration.installing&&note?.textContent!==ready)
       status('Для обновления офлайн-копии открой сайт с подключением к интернету');
   },12000);
 }
 return sw.ready;
}
