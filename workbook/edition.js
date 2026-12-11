const editions = [
 // Name, accent, paper, corners, heading, texture, pitch, noise colour.
 ['Классика','#245545','#fbfaf6',16,'Georgia','repeating-radial-gradient(ellipse at 100% 80%,transparent 0 29px,#ffffff20 30px 31px)',392,600],
 ['Газета','#393730','#faf3df',1,'Georgia','repeating-linear-gradient(90deg,transparent 0 64px,#ffffff25 65px 66px)',300,1300],
 ['Самурай','#712d39','#fff5eb',3,'Georgia','linear-gradient(123deg,transparent 69%,#dcaa83 69% 71%,transparent 71% 75%,#ffffff25 75% 76%,transparent 76%)',262,850],
 ['Космос','#392b72','#f5f2ff',22,'monospace','radial-gradient(circle at 25% 30%,#fff 1px,transparent 2px) 0 0/47px 41px',494,450],
 ['Берег моря','#12566b','#edf9f7',32,'Georgia','repeating-radial-gradient(ellipse at 90% 130%,transparent 0 20px,#9cffff45 21px 24px)',330,520],
 ['Гербарий','#38562c','#f5f8eb',10,'Georgia','repeating-linear-gradient(38deg,transparent 0 27px,#dbf1ab35 28px 30px)',349,1050],
 ['Чертёж','#204b78','#f0f7fe',2,'monospace','repeating-linear-gradient(0deg,transparent 0 19px,#ffffff24 20px),repeating-linear-gradient(90deg,transparent 0 19px,#ffffff24 20px)',440,710],
 ['Витраж','#663b74','#fff5fc',12,'Georgia','repeating-conic-gradient(from 25deg at 80% 130%,#ffffff16 0 14deg,transparent 15deg 33deg)',523,580],
 ['Терракота','#85402d','#fff3e8',18,'Georgia','repeating-linear-gradient(155deg,transparent 0 39px,#ffc19140 40px 49px)',294,680],
 ['Полярная ночь','#21485c','#f0f7f9',26,'sans-serif','linear-gradient(122deg,transparent 30%,#57d6a959 55%,#ac8ff477 68%,transparent 85%)',370,390],
 ['Джаз-клуб','#733459','#fbf3eb',9,'Georgia','repeating-linear-gradient(110deg,transparent 0 42px,#f6c47145 42px 45px)',220,440],
 ['Фотолаборатория','#393d52','#eff1f4',4,'monospace','repeating-linear-gradient(90deg,transparent 0 24px,#cbd1ed44 25px 31px) top/100% 8px no-repeat',320,840],
 ['Цитрусовый сад','#805523','#fff8dc',24,'Georgia','radial-gradient(circle at 85% 50%,#ffd66766 0 18%,transparent 18.5%)',480,920],
 ['Оригами','#4f477e','#faf5ff',0,'sans-serif','conic-gradient(from 25deg at 76% 57%,transparent,#ccc1ff50,transparent,#ffffff33,transparent)',380,750],
 ['Маяк','#864338','#fff7ef',6,'Georgia','conic-gradient(from 240deg at 95% 55%,transparent 0 20deg,#fff1ad55 21deg 44deg,transparent 45deg)',250,570],
 ['Кассета','#385377','#f1f3fc',14,'monospace','repeating-linear-gradient(0deg,transparent 0 6px,#ffffff1a 7px 8px)',315,720]
];
const installedMode = matchMedia('(display-mode: standalone)');
const inApp = () => installedMode.matches || navigator.standalone === true;
const animals = ['Кот-библиограф','Лис-редактор','Сонный кит','Обескураженный медведь','Возмущённый страус','Суперкрутая жаба'];
const faces = ['🐱','🦊','🐳','🐻','🐦','🐸'];
const moustaches = ['Подкрученные','Карандаш','Морж','Французские'];
const props = ['Без аксессуара','Монокль','Корона','Очки','Цилиндр'];
const grounds = ['#fae2ad','#c5dcf4','#f2cae1','#bbdfc8','#dad3fb','#f7c4a8'];
let edition = 0;
function readIndex(key, length, fallback=0){
  try {
    const value = localStorage.getItem('orfo-'+key);
    const index = Number(value);
    return value !== null && Number.isInteger(index) && index>=0 && index<length ? index : fallback;
  } catch { return fallback; }
}
function storeIndex(key,value){try{localStorage.setItem('orfo-'+key,value)}catch{}}
function portrait(face, whiskers, prop, ground){
  return '<span aria-hidden="true" class="pic face-'+face+' whiskers-'+whiskers+'" style="--back:'+grounds[ground]+';--col:'+(face%3)*50+'%;--row:'+Math.floor(face/3)*100+'%"><img class="art" src="./studio/characters/face-'+face+'.webp" alt=""><span class="whiskers"></span><span class="prop prop-'+prop+'">'+['','◯','♛','🕶','🎩'][prop]+'</span></span>';
}
const palette=document.createElement('dialog');
palette.id='style-room';
palette.setAttribute('aria-labelledby','room-title');
palette.innerHTML='<header><h2 id="room-title"></h2><form method="dialog"><button class="study-button">Готово</button></form></header><div id="room-body"></div>';
document.body.append(palette);
const bodyBox=palette.querySelector('#room-body');
let face, whiskers, prop, ground;
function themeButton(id){
  const [name,accent,,radius,,texture]=editions[id];
  return '<button data-theme="'+id+'" aria-pressed="'+(edition===id)+'"><span class="swatch" style="border-radius:'+radius+'px;background:'+texture+','+accent+'"></span>'+name+'</button>';
}
function profileName(){try{return localStorage.getItem('orfo-name')||''}catch{return ''}}
function applyStyle(){
  const enabled=inApp();
  edition=enabled?readIndex('edition',editions.length):0;
  face=readIndex('face',faces.length);
  whiskers=readIndex('whiskers',moustaches.length);
  prop=readIndex('prop',props.length,face===5?3:0);
  ground=readIndex('ground',grounds.length);
  const [,accent,paper,round,font,texture]=editions[edition];
  Object.entries({accent,paper,round:round+'px',font,texture}).forEach(([k,v])=>document.body.style.setProperty('--edition-'+k,v));
  document.body.dataset.edition=edition;
  document.body.classList.toggle('styled-edition',edition>0);
  document.querySelectorAll('.site-mark .brand-new').forEach(el=>{el.innerHTML=portrait(face,whiskers,prop,ground)});

  document.querySelectorAll('[data-room="theme"]').forEach(el=>{el.hidden=!enabled});
  const panel=document.querySelector('#wardrobe');
  panel.hidden=false;
  panel.innerHTML='<div class="profile-id">'+portrait(face,whiskers,prop,ground)+'<strong></strong></div><button data-room="avatar" class="study-button">Настроить профиль</button> <button class="study-button" data-room="sounds">Звуки интерфейса</button>';
  panel.querySelector('strong').textContent=profileName()||animals[face];
}
function choices(key,title,labels,active){
  return '<fieldset><legend>'+title+'</legend><div class="choices">'+labels.map((label,i)=>'<button data-part="'+key+'" data-index="'+i+'" aria-pressed="'+(active===i)+'">'+label+'</button>').join('')+'</div></fieldset>';
}
function renderRoom(mode){
  palette.dataset.roomMode=mode;
  palette.querySelector('h2').textContent=mode==='theme'?'Темы оформления':'Мой аватар';
  if (mode === 'sounds') {
    palette.querySelector('h2').textContent = 'Звуки интерфейса';
    bodyBox.innerHTML = '<fieldset class="sound-desk"><legend>Общий набор для всех тем</legend><label>Громкость <input id="sound-level" type="range" min="0" max="100" value="'+Math.round(soundLevel()*100)+'"></label>'+['Нажатие','Переход','Верный ответ','Ошибка'].map((v,i)=>'<button class="study-button" data-audition="'+i+'">'+v+'</button>').join('')+'</fieldset>';
    return;
  }
  if (mode === 'theme') {
    bodyBox.innerHTML = '<div class="theme-grid">'+editions.map((_,i)=>themeButton(i)).join('')+'</div>';
    return;
  }
  bodyBox.innerHTML='<div class="avatar-preview">'+portrait(face,whiskers,prop,ground)+'<div><strong>'+animals[face]+'</strong><label>Имя профиля<input id="orfo-name" maxlength="28" placeholder="Как тебя называть?"></label></div></div>'+
    choices('face','Персонаж',animals.map((name,i)=>portrait(i,whiskers,prop,ground)+'<span>'+name+'</span>'),face)+choices('whiskers','Усы',moustaches,whiskers)+
    choices('prop','Аксессуар',props,prop)+choices('ground','Фон',['Мёд','Небо','Роза','Мята','Сирень','Персик'],ground);
  bodyBox.querySelector('#orfo-name').value=profileName();
}
document.addEventListener('click',e=>{
  const open=e.target.closest('[data-room]');
  if(open){if(open.dataset.room==='theme'&&!inApp())return;renderRoom(open.dataset.room);palette.showModal();return}
  const choice=e.target.closest('#style-room [data-theme],#style-room [data-part]');
  if(!choice)return;
  const key=choice.dataset.part||'edition';
  storeIndex(key,choice.dataset.index??choice.dataset.theme);
  const savedScroll=palette.scrollTop;
  applyStyle();renderRoom(palette.dataset.roomMode);palette.scrollTop=savedScroll;
  if(key==='edition')playTone('nav');
  const selector=key==='edition'?'[data-theme="'+edition+'"]':'[data-part="'+key+'"][aria-pressed="true"]';
  bodyBox.querySelector(selector)?.focus({preventScroll:true});
});
installedMode.addEventListener?.('change',()=>{if(palette.open)palette.close();applyStyle()});
applyStyle();
document.addEventListener('input',event=>{
  if(event.target.id!=='orfo-name')return;
  const name=event.target.value.slice(0,28);
  try{localStorage.setItem('orfo-name',name)}catch{}
  document.querySelector('#wardrobe strong').textContent=name.trim()||animals[face];
});
const soundBank=new Map();
function soundLevel() {
  try {
    const raw = localStorage.getItem('orfo-level');
    const value = Number(raw);
    return raw !== null && Number.isFinite(value) ? Math.max(0, Math.min(1, value / 100)) : .65;
  } catch { return .65; }
}
document.addEventListener('input',event=>{
  if(event.target.id==='sound-level'){try{localStorage.setItem('orfo-level',event.target.value)}catch{}}
});
let cueSerial=0,playing;
async function editionSound(ctx,type,preview = false){
  if (!['tap','nav','ok','err'].includes(type)) return;
  const serial = ++cueSerial;
  try {
    if (!soundBank.has(type)) {
      soundBank.set(type, fetch('./workbook/sounds/' + type + '.wav').then(response => {
        if (!response.ok) throw Error('audio');
        return response.arrayBuffer();
      }).then(bytes => ctx.decodeAudioData(bytes)));
    }
    const buffer = await soundBank.get(type);
    if (serial !== cueSerial || (!state.soundEnabled && !preview)) return;
    const at = ctx.currentTime;
    if (playing) playing.gain.gain.setTargetAtTime(.0001, at, .008);
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    source.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.value = soundLevel();
    playing = {source, gain};
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
      if (playing?.source === source) playing = null;
    };
    source.start(at);
  } catch { soundBank.delete(type); }
}
document.addEventListener('click',()=>{window.orfoCueHandled=false},true);
document.addEventListener('click',e=>{
  const button=e.target.closest('button,summary,a[href]');
  if(!button||button.disabled||button.hasAttribute('data-unit-check')||window.orfoCueHandled)return;
  if(button.hasAttribute('data-audition')){
    playTone(['tap','nav','ok','err'][Number(button.dataset.audition)],true);
  }else if(!button.closest('#btn-sound-toggle,#btn-sound-toggle-pc')){
    playTone(button.matches('[data-lesson-page],[data-course-next],[data-course-tab],[data-course-lesson],[data-course-home],[data-lab-kind],[data-tour-next],[data-tour-back],a[href*="course="]')?'nav':'tap');
  }
});
function startSiteTour(){
  if(document.querySelector('#tour-card'))return;
  const previous=currentTab, scrollYBefore=scrollY;
  const steps=[
    ['train','#study-modes','Выбери темп','«Разбор» даёт время подумать. «Спринт» включает таймер. Попробуй нажать «Разбор».'],
    ['train','#study-filters','Выбери задачу','Нажми «Темы», чтобы увидеть номера от 9 до 21. Можно заниматься только орфографией или пунктуацией.'],
    ['theory','a[href*="course=route"]','Открой урок','Эта ссылка открывает Мастерскую в отдельной вкладке. Там можно сравнить примеры и сразу проверить себя.'],
    ['blitz','#blitz-card','Попробуй блиц','Здесь короткие вопросы. Выбери ответ, чтобы увидеть объяснение.'],
    ['profile',inApp()?'#wardrobe':'#study-install-card',inApp()?'Собери свой профиль':'Установи приложение',inApp()?'Здесь можно изменить имя, выбрать героя и настроить его усы. Тема меняется кнопкой рядом с огоньком.':'Эта кнопка добавляет приложение на устройство. После установки открой его с главного экрана.']
  ];
  let step=0,target;
  const card=document.createElement('aside');
  card.id='tour-card';card.setAttribute('aria-label','Экскурсия по сайту');
  card.innerHTML='<header><small></small><button data-tour-stop aria-label="Закрыть экскурсию">×</button></header><div aria-live="polite"><h2 tabindex="-1"></h2><p></p></div><footer><button data-tour-back>Назад</button><button data-tour-next>Дальше</button></footer>';
  document.body.append(card);
  function close(){
    target?.classList.remove('tour-focus');card.remove();document.body.classList.remove('touring');
    document.removeEventListener('keydown',escape);switchTab(previous);window.scrollTo(0,scrollYBefore);
    document.querySelector('#site-help').focus({preventScroll:true});
  }
  function escape(e){if(e.key==='Escape'&&!document.querySelector('dialog:modal'))close()}
  function show(){
    target?.classList.remove('tour-focus');
    const [tab,selector,title,message]=steps[step];switchTab(tab);
    target=document.querySelector(selector);
    if(!target?.getClientRects().length)target=document.querySelector('#view-'+tab);
    target.classList.add('tour-focus');
    card.querySelector('small').textContent='Экскурсия · '+(step+1)+' / '+steps.length;
    card.querySelector('h2').textContent=title;card.querySelector('p').textContent=message;
    card.querySelector('[data-tour-back]').disabled=step===0;
    card.querySelector('[data-tour-next]').textContent=step===steps.length-1?'Завершить':'Дальше';
    target.scrollIntoView({block:'start'});card.querySelector('h2').focus({preventScroll:true});
  }
  document.body.classList.add('touring');
  card.querySelector('[data-tour-stop]').onclick=close;
  card.querySelector('[data-tour-next]').onclick=()=>{if(++step===steps.length)close();else show()};
  card.querySelector('[data-tour-back]').onclick=()=>{step--;show()};
  document.addEventListener('keydown',escape);show();
}
