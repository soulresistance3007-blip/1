'use strict';
const rawMode=t=>['word','numeric','match'].includes(t?.mode);
const rawTraining=()=>rawMode(currentTask)?selectedDigits.join(''):[...selectedDigits].sort().join('');
const normalizeEntry=s=>String(s).normalize('NFC').toLowerCase().replace(/ё/g,'е').replace(/[\s\-‐‑–—]+/g,'');
function testAnswer(t,raw){
 if(t.num===26){
  // Keys list accepted orders of whole sentence numbers, never permutations of digits.
  const numbers=String(raw).replace(/\s/g,'');
  return /^\d+$/.test(numbers)&&t.keys.includes(numbers);
 }
 if(t.mode==='match')return t.keys.includes(String(raw).replace(/\s/g,''));
 const value=normalizeEntry(raw);
 return t.keys.some(k=>normalizeEntry(k)===value);
}
function examPoints(t,raw){
 if(t.mode==='match')raw=String(raw).replace(/\s/g,'');
 if(acceptsAnswer(t,raw))return t.mode==='match'?2:1;
 if(t.mode!=='match'||!/^[1-9]{5}$/.test(raw))return 0;
 return [...raw].filter((d,i)=>d===t.keys[0][i]).length>=3?1:0;
}
function markWords(s){
 return escapeHtml(s).replace(/[А-ЯЁ]{2,}(?:-[А-ЯЁ]+)?/g,w=>'<strong>'+w+'</strong>');
}
function passage26(t,exam){
 if(t.read==null)return '';
 const first=t.read===0?1:23;
 if(exam&&t.num!==first)return '<a class="text-back no-print" href="#reading-'+first+'">↑ К тексту</a>';
 let txt=readingText(t);
 // Use the same paragraph numbering in the exam and in training.
 const stems=t.read===0?paperBank[2].find(x=>x.src===t.src).highlight.map(w=>w.toLowerCase()):[];
 const html=txt.split('\n').map(p=>'<p>'+escapeHtml(p)
  .replace(/\((\d+)\)/g,(m,n)=>first===23?'<b>('+n+')</b>':m)
  .replace(/⟨…⟩/g,'<mark>⟨…⟩</mark>')
  .replace(/[А-ЯЁа-яё]+/g,w=>stems.includes(w.toLowerCase())?'<strong>'+w+'</strong>':w)+'</p>').join('');
 const title='Текст к заданиям '+(first===1?'1–3':'23–26');
 if(exam)return '<section class="reader26" id="reading-'+first+'"><h3>'+title+'</h3>'+html+'</section>';
 return '<details class="reader26" open><summary>'+title+'</summary>'+html+'</details>';
}
function markExample22(t,i){
 const text=t.left[i], offsets=t.marks29?.[i];
 if(!offsets?.length)return escapeHtml(text);
 const marked=new Set(offsets);
 // Sound repetitions are underlined. In continuous phrases emphasis spans spaces.
 const sound=offsets.every(k=>!marked.has(k+1));
 let out='',from=0;
 for(let k=0;k<text.length;k++){
  if(!marked.has(k))continue;
  const start=k;
  while(marked.has(k+1)||(!sound&&text[k+1]===' '&&marked.has(k+2)))k++;
  const fragment=escapeHtml(text.slice(start,k+1));
  out+=escapeHtml(text.slice(from,start))+'<strong class="signal29">'+(sound?'<u>'+fragment+'</u>':'<em>'+fragment+'</em>')+'</strong>';
  from=k+1;
 }
 return out+escapeHtml(text.slice(from));
}
function question26(t,exam=false){
 const checked=!exam&&taskChecked;
 const pick=t.mode==='pick',match=t.mode==='match';
 const letters='АБВГД';
 const escape=escapeHtml;
 let html='<div class="source-question">';
 if(match){
  const col=(title,items,abc)=>'<div><h4>'+title+'</h4>'+items.map((v,i)=>'<div class="source-line"><b>'+(abc?letters[i]:i+1)+')</b><span>'+(abc&&t.num===22?markExample22(t,i):escape(v))+'</span></div>').join('')+'</div>';
  html+='<div class="pair26">'+col(t.num===8?'Ошибки':'Примеры',t.left,true)+col(t.num===8?'Предложения':'Средства',t.right,false)+'</div>';
 }else if(pick){
  html+=t.options.map((v,i)=>{
   const d=i+1,chosen=!exam&&selectedDigits.includes(d);
   const line='<b>'+d+(exam?')':'')+'</b><span>'+markWords(v)+'</span>';
   if(exam)return '<div class="source-line">'+line+'</div>';
   return '<button type="button" class="pick26 source-line '+(checked?t.answer.includes(d)?'correct26':chosen?'wrong26':'':'')+'" data-row-num="'+d+'" aria-pressed="'+chosen+'" '+(checked?'disabled':'')+'>'+line+'</button>';
  }).join('');
 }else if(t.body){
  let text=markWords(t.body);
  if(!exam&&t.mode==='marks')text=text.replace(/\((\d)\)/g,(_,d)=>'<button type="button" class="inline26 '+(checked?t.answer.includes(+d)?'correct26':selectedDigits.includes(+d)?'wrong26':'':'')+'" aria-pressed="'+selectedDigits.includes(+d)+'" data-row-num="'+d+'" '+(checked?'disabled':'')+'>'+d+'</button>');
  html+='<div class="pre26">'+text+'</div>';
 }
 if(match)html+='<div class="letters26">'+[...letters].map((l,i)=>'<span>'+l+'<b data-letter="'+i+'">'+escape(exam?activeKimVariant.userAnswers[t.num]?.[i]||'·':selectedDigits[i]||'·')+'</b></span>').join('')+'</div>';
 return html+'</div>';
}
function explain26(t){
 const esc=escapeHtml;
 const [author,source,key]=paperSources[t.src];
 let detail='';
 const evidence=t.read===28?readingText(t):'';
 if(t.mode==='match')detail=[...t.keys[0]].map((n,i)=>'<p><b>'+'АБВГД'[i]+' → '+n+'</b> · '+esc(t.num===8?t.left[i]:t.right[n-1])+'<br>'+(t.num===8?esc(t.right[n-1]):markExample22(t,i))+'</p>').join('');
 if(t.num===26||t.num===25){
   const range=t.prompt.match(/(\d+)\s*[–—−,-]\s*(\d+)/);
   let nums=[];
   if(t.num===26){
    const k=t.keys[0];const hi=range?+range[2]:100;
    nums=k.length>2?k.match(/\d\d/g).map(Number):+k>hi?[...k].map(Number):[+k];
    nums=[...new Set(nums.flatMap(n=>[n-1,n]))];
   }else if(range&&+range[2]-range[1]<10)nums=Array.from({length:+range[2]-range[1]+1},(_,i)=>+range[1]+i);
   detail=evidence.split(/(?=\(\d+\))/).filter(s=>nums.includes(+s.match(/^\((\d+)\)/)?.[1])).map(s=>'<p>'+esc(s)+'</p>').join('');
 }
 if(t.num===1)detail='<p>'+esc(readingText(t).split('\n').find(p=>p.includes('⟨…⟩'))||'').replace('⟨…⟩','<b>'+esc(t.keys[0])+'</b>')+'</p>';
 if(t.num===4)detail='<p>Нормативное ударение в выбранных словах</p>'+t.answer.map(d=>'<p>'+d+') '+esc(t.options[d-1]).replace(/[АЕЁИОУЫЭЮЯ]/g,w=>'<b>'+w+'</b>')+'</p>').join('');
 if(t.num===6 && /исключ/i.test(t.prompt)) detail='<p>'+esc(t.body).replace(new RegExp('(?<![а-яё])'+t.keys[0]+'(?![а-яё])','i'),w=>'<del>'+w+'</del>')+'</p>';
 if(t.mode==='marks')detail='<p>'+esc(t.body.replace(/\((\d)\)/g,(_,d)=>t.num===15?(!/НН/i.test(t.prompt)===t.answer.includes(+d)?'н':'нн'):t.answer.includes(+d)?',':'').replace(/\s+,/g,',').replace(/ {2,}/g,' '))+'</p>';
 if(t.mode==='pick'&&(!t.why||t.focus)&&!detail)detail=t.answer.map(d=>'<p><b>'+d+')</b> '+esc(t.options[d-1])+'</p>').join('');
 const why=t.why?esc(t.why):esc(FULL_GUIDES[t.num].sections[0].items[0].replace(/<[^>]*>/g,''));
 if(t.focus&&t.num===2){
  const text=readingText(t).split(/\s+/);
  detail=t.highlight.map((word,j)=>{
   const center=text.findIndex(token=>token.toLowerCase().replace(/[^а-яё]/gi,'')===word.toLowerCase());
   const context=center<0?word:text.slice(Math.max(0,center-5),center+6).map((v,k)=>k===Math.min(5,center)?'<b>'+esc(v)+'</b>':esc(v)).join(' ');
   return '<p><b>'+(j+1)+') '+(t.answer.includes(j+1)?'Подходит':'Другое значение')+'</b><br>'+context+'</p>';
  }).join('');
 }
 if(t.num>=9&&t.num<=12&&typeof restoreRows28==='function')detail=restoreRows28(t)||detail;
 if(t.notes?.some(Boolean))detail+='<details><summary>Пояснения к остальным пунктам</summary>'+t.notes.map(x=>x?'<p>'+esc(x)+'</p>':'').join('')+'</details>';
 if(t.focus||t.adapted)return '<section class="review26"><h4>Проверка · № '+t.num+'</h4>'+detail+'<p>'+why+'</p><div class="no-print">Адаптация «Орфо-жесть» · <a target="_blank" rel="noopener" href="'+esc(source)+'">Исходный текст · '+esc(author)+'</a></div></section>';
 return '<section class="review26"><h4>Проверка · № '+t.num+'</h4>'+detail+'<p>'+why+'</p><div class="no-print"><a target="_blank" rel="noopener" href="'+esc(source)+'">'+esc(author)+'</a> · <a target="_blank" rel="noopener" href="'+esc(key)+'">Ключ автора ↗</a></div></section>';
}
function entry26(t){
 const hint=t.mode==='word'?'Слово или сочетание':t.mode==='match'?'Пять цифр в порядке А–Д':'Номер или номера предложений';
 return '<div class="answer-pad entry26"><label for="written26">'+hint+'</label><input id="written26" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="'+(t.mode==='match'?32:85)+'" inputmode="'+(t.mode==='word'?'text':'numeric')+'" value="'+escapeHtml(rawTraining())+'"><div><button id="btn-clear-digits" type="button">Сбросить</button><button id="btn-check-task" type="button">Проверить ответ</button></div></div>';
}
function bind26(container){
 const input=container.querySelector('#written26');
 if(input){
  input.oninput=()=>{
   if(currentTask.mode==='match')input.value=input.value.replace(/\s/g,'');
   selectedDigits=[...input.value];rememberTraining();
   container.querySelectorAll('[data-letter]').forEach(e=>e.textContent=selectedDigits[+e.dataset.letter]||'·');
  };
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();checkCurrentTask()}};
 }
 for(const b of container.querySelectorAll('[data-row-num]'))if(!b.disabled)b.onclick=()=>{
  const y=b.getBoundingClientRect().top;
  toggleDigit(+b.dataset.rowNum);
  const fresh=container.querySelector('[data-row-num="'+b.dataset.rowNum+'"]');
  if(fresh){fresh.focus({preventScroll:true});window.scrollBy(0,fresh.getBoundingClientRect().top-y)}
 };
}
