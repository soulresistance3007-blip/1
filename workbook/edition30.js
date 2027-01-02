// Keep this order stable: installed devices store the selected index.
const editions = [
 ['Классика','#5149df','#ffffff',21,'Manrope','#4540cc','#f5f6fc','Перевал'],
 ['Газета','#302c24','#fff9e9',1,'PT Serif','#28261f','#eee5cf','Печатная полоса'],
 ['Самурай','#a3323f','#fffbf4',4,'PT Serif','#501829','#f4e8d9','Тушь и киноварь'],
 ['Космос','#bcafff','#191932',19,'Manrope','#171737','#0c0c1e','Тёмная тема'],
 ['Берег моря','#046886','#ffffff',28,'Manrope','#074963','#e7f6f8','Морской бриз'],
 ['Гербарий','#256345','#fffef4',14,'Lora','#164739','#ecf1df','Полевой дневник'],
 ['Чертёж','#1854a0','#f8fcff',3,'JetBrains Mono','#123d83','#dfecfa','Миллиметровка'],
 ['Витраж','#7a3882','#fffafe',18,'Lora','#361b58','#efe6f9','Цветное стекло'],
 ['Терракота','#9e4028','#fffaf2',16,'Manrope','#87352c','#f7e7d6','Южный город'],
 ['Полярная ночь','#76e6d5','#102637',10,'Manrope','#09223c','#071622','Тёмная тема'],
 ['Джаз-клуб','#853858','#fff8f1',12,'Lora','#492043','#f4e6dd','Виниловая пластинка'],
 ['Фотолаборатория','#ffa286','#251f27',4,'JetBrains Mono','#33232b','#120f16','Тёмная тема'],
 ['Цитрусовый сад','#965200','#fffdf3',34,'Manrope','#764317','#fff2cd','Сочные дольки'],
 ['Оригами','#6641ad','#fdfaff',4,'Manrope','#553691','#f0ebfd','Бумажные фигуры'],
 ['Маяк','#284d69','#fffdfa',8,'PT Serif','#183e59','#e9edf0','Судовой журнал'],
 ['Кассета','#5238b2','#fff8eb',11,'JetBrains Mono','#2c2563','#ebe6f7','Ретро-плеер']
];
const installedMode = matchMedia('(display-mode: standalone)');
const inApp = () => installedMode.matches || navigator.standalone === true;
let edition = 0;
function readIndex(key, length, fallback=0){
  try {
    const value = localStorage.getItem('orfo-'+key);
    const index = Number(value);
    return value !== null && Number.isInteger(index) && index>=0 && index<length ? index : fallback;
  } catch { return fallback; }
}
function storeIndex(key,value){try{localStorage.setItem('orfo-'+key,value)}catch{}}
const palette=document.createElement('dialog');
palette.id='style-room';
palette.setAttribute('aria-labelledby','room-title');
palette.innerHTML='<header><h2 id="room-title"></h2><form method="dialog"><button class="study-button">Готово</button></form></header><div id="room-body"></div>';
document.body.append(palette);
const bodyBox=palette.querySelector('#room-body');
let look;
function themeButton(id){
  const [name,accent,paper,radius,font,hero,canvas,subtitle]=editions[id];
  return `<button data-theme="${id}" aria-pressed="${edition===id}" style="--swatch:${hero};--swatch-font:${font};--tile:${paper};--tile-ink:${accent}">
    <span class="scene-sample"><img src="./workbook/scenes/${id}.svg" alt=""></span>
    <strong>${name}</strong><small>${subtitle}</small></button>`;
}
function profileName(){try{return localStorage.getItem('orfo-name')||''}catch{return ''}}
function applyStyle(){
  const enabled=inApp();
  edition=enabled?readIndex('edition',editions.length):0;
  look=atelier.read();
  const [,accent,paper,round,font,hero,canvas]=editions[edition];
  document.body.style.setProperty('--hero',hero);
  document.body.style.setProperty('--ground',canvas);
  document.body.style.setProperty('--scene','url("'+new URL('./workbook/scenes/'+edition+'.svg',document.baseURI).href+'")');
  document.body.classList.toggle('night',[3,9,11].includes(edition));
  document.querySelector('meta[name=theme-color]').content=paper;
  Object.entries({accent,paper,round:round+'px',font}).forEach(([k,v])=>document.body.style.setProperty('--edition-'+k,v));
  document.body.dataset.edition=edition;
  document.body.classList.toggle('styled-edition',edition>0);
  document.querySelectorAll('.site-mark .brand-new').forEach(el=>{el.innerHTML=atelier.portrait(look)});

  document.querySelectorAll('[data-room="theme"]').forEach(el=>{el.hidden=!enabled});
  const panel=document.querySelector('#wardrobe');
  panel.hidden=false;
  panel.innerHTML='<div class="profile-id">'+atelier.portrait(look)+'<strong></strong></div><button data-room="avatar" class="study-button">Настроить профиль</button> <button class="study-button" data-room="sounds">Звуки интерфейса</button>';
  if (enabled) panel.insertAdjacentHTML('beforeend',' <button data-room="theme" class="study-button">Тема · '+editions[edition][0]+'</button>');
  panel.querySelector('strong').textContent=profileName()||atelier.names[look.face];
}
function renderRoom(mode,initial=true){
  palette.dataset.roomMode=mode;
  palette.querySelector('h2').textContent=mode==='theme'?'Темы оформления':'Мой аватар';
  if (mode === 'sounds') {
    palette.querySelector('h2').textContent = 'Звук';
    const pick=readIndex('pack',editions.length+1);
    bodyBox.innerHTML = `<div class="mixer30">
    <label class="main30">Звуковые эффекты<input id="enable30" type="checkbox" ${state.soundEnabled?'checked':''}></label>
    <label class="level30">Громкость <output id="vol-label">${Math.round(soundLevel()*100)}%</output><input id="sound-level" type="range" min="0" max="100" value="${Math.round(soundLevel()*100)}"></label>
    <label>Набор звуков<select id="choose-pack"><option value="0">Вместе с темой · ${editions[edition][0]}</option>${editions.map(([name],i)=>'<option value="'+(i+1)+'">'+name+'</option>').join('')}</select></label>
    <p id="pack-about">${soundNotes[soundPack()]}</p>
    ${['Нажатие','Переход','Верный ответ','Ошибка'].map((v,i)=>'<div class="event30"><button data-audition="'+i+'" aria-label="Послушать · '+v+'"><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3L17 10L5 17Z" fill="currentColor"/></svg></button><label>'+v+'<input type="checkbox" data-channel="'+i+'" '+(channels30[i]?'checked':'')+'></label></div>').join('')}
    <p role="status" id="sound-notice">${state.soundEnabled?'':'Звук выключен. Доступно только прослушивание.'}</p></div>`;
    bodyBox.querySelector('select').value=pick;
    return;
  }
  if (mode === 'theme') {
    bodyBox.innerHTML = '<button class="study-button" data-room="sounds">♫ Звуки · '+editions[soundPack()][0]+'</button><div class="theme-grid">'+editions.map((_,i)=>themeButton(i)).join('')+'</div>';
    return;
  }
  bodyBox.innerHTML=atelier.edit(look,initial);
  bodyBox.querySelector('[data-undo]').disabled=!atelier.canUndo();
  bodyBox.querySelector('#orfo-name').value=profileName();
}
document.addEventListener('click',e=>{
  const open=e.target.closest('[data-room]');
  if(open){if(open.dataset.room==='theme'&&!inApp())return;renderRoom(open.dataset.room);palette.showModal();return}
  const control=e.target.closest('#room-body [data-part],#room-body [data-atelier-tab],#room-body [data-dice],#room-body [data-undo]');
  if(control){
    const rack=bodyBox.querySelector('.rack'),scroll=rack.scrollTop,overall=bodyBox.scrollTop;
    const tab=control.hasAttribute('data-atelier-tab');
    const selector=tab?'nav [data-atelier-tab="'+control.dataset.atelierTab+'"]':control.dataset.part?'[data-part="'+control.dataset.part+'"][aria-pressed=true]':control.hasAttribute('data-dice')?'[data-dice]':'[data-undo]';
    atelier.change(control);applyStyle();renderRoom('avatar',false);
    bodyBox.scrollTop=overall;
    if(!tab)bodyBox.querySelector('.rack').scrollTop=scroll;
    bodyBox.querySelector(selector)?.focus({preventScroll:true});
    return;
  }
  const choice=e.target.closest('#style-room [data-theme]');
  if(!choice)return;
  storeIndex('edition',choice.dataset.theme);
  const savedScroll=palette.scrollTop;
  applyStyle();renderRoom('theme');palette.scrollTop=savedScroll;
  playTone('nav');
  bodyBox.querySelector('[data-theme="'+edition+'"]')?.focus({preventScroll:true});
});
installedMode.addEventListener?.('change',()=>{if(palette.open)palette.close();applyStyle()});
applyStyle();
document.addEventListener('input',event=>{
  if(event.target.id!=='orfo-name')return;
  const name=event.target.value.slice(0,28);
  try{localStorage.setItem('orfo-name',name)}catch{}
  document.querySelector('#wardrobe strong').textContent=name.trim()||atelier.names[look.face];
});
const soundBank=new Map();
const soundNotes=['Капля, воздух и мягкое фортепиано','Шелест страниц и струна','Воздух и щипок струны','Электропиано с эхом и флейта','Прибой и капли','Шорох и флейта','Штрихи по бумаге и фортепиано','Капли и электропиано','Тёплые струны и шорох','Тихий ветер и низкое фортепиано','Электропиано и шорох бумаги','Шорох плёнки и струны','Капли и звонкие струны','Сгиб бумаги и щипок струны','Волна и флейта','Шорох и электропиано'];
const channels30=[0,1,2,3].map(i=>!!readIndex('channel'+i,2,1));
function soundPack(){const choice=readIndex('pack',editions.length+1);return choice?choice-1:edition}
bodyBox.addEventListener('change',e=>{
  if(e.target.id==='enable30'){
    state.soundEnabled=e.target.checked;saveState();updateHeader();
    if(!state.soundEnabled)stopCue30();
    bodyBox.querySelector('#sound-notice').textContent=state.soundEnabled?'':'Звук выключен. Доступно только прослушивание.';
    return;
  }
  const key=e.target.dataset.channel;
  if(key!=null){
    channels30[key]=e.target.checked;storeIndex('channel'+key,+e.target.checked);
    if(!e.target.checked)stopCue30();return;
  }
  if(e.target.id!=='choose-pack')return;
  stopCue30();
  storeIndex('pack',e.target.value);

  bodyBox.querySelector('#pack-about').textContent=soundNotes[soundPack()];
});
function soundLevel() {
  try {
    const raw = localStorage.getItem('orfo-level');
    const value = Number(raw);
    return raw !== null && Number.isFinite(value) ? Math.max(0, Math.min(1, value / 100)) : .45;
  } catch { return .45; }
}
document.addEventListener('input',event=>{
  if(event.target.id==='sound-level'){bodyBox.querySelector('#vol-label').textContent=event.target.value+'%';try{localStorage.setItem('orfo-level',event.target.value)}catch{}}
});
let cueSerial=0,playing,lastTap30=-Infinity,lastAnswer30=-Infinity;
function stopCue30(){
  cueSerial++;
  if(playing)playing.gain.gain.setTargetAtTime(.0001,playing.gain.context.currentTime,.009);
}
palette.addEventListener('close',()=>{if(palette.dataset.roomMode==='sounds')stopCue30()});
async function editionSound(ctx,type,preview = false){
  const idx=['tap','nav','ok','err'].indexOf(type);
  if(idx<0||soundLevel()===0)return;
  if(!preview){
    const now=performance.now();
    if(!channels30[idx]||(idx<2&&now-lastAnswer30<320))return;
    if(idx===0&&now-lastTap30<130)return;
    if(idx===0)lastTap30=now;
    if(idx>=2)lastAnswer30=now;
  }
  const serial = ++cueSerial;
  const key=soundPack()+'-'+type;
  try {
    if (!soundBank.has(key)) {
      soundBank.set(key, fetch('./workbook/sounds/packs30/' + key + '.wav').then(response => {
        if (!response.ok) throw Error('audio');
        return response.arrayBuffer();
      }).then(bytes => ctx.decodeAudioData(bytes)));
    }
    const buffer = await soundBank.get(key);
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
  } catch { soundBank.delete(key);
    const notice=bodyBox.querySelector('#sound-notice');
    if(preview&&notice)notice.textContent='Не удалось загрузить звук. Попробуй ещё раз.'; }
}
document.addEventListener('click',()=>{window.orfoCueHandled=false},true);
document.addEventListener('click',e=>{
  const button=e.target.closest('button,summary,a[href]');
  if(!button||button.disabled||button.hasAttribute('data-unit-check')||window.orfoCueHandled)return;
  if(button.hasAttribute('data-audition')){
    playTone(['tap','nav','ok','err'][Number(button.dataset.audition)],true);
  }else if(!button.closest('.mixer30,[data-room=sounds],#btn-sound-toggle,#btn-sound-toggle-pc')){
    playTone(button.matches('[data-lesson-page],[data-course-next],[data-course-tab],[data-course-lesson],[data-course-home],[data-lab-kind],[data-tour-next],[data-tour-back],a[href*="course="]')?'nav':'tap');
  }
});
function startSiteTour(){
  if(document.querySelector('#tour-card'))return;
  const previous=currentTab, scrollYBefore=scrollY;
  const steps=[
    ['train','#study-modes','Выбери темп','«Разбор» даёт время подумать. «Спринт» включает таймер. Попробуй нажать «Разбор».'],
    ['train',compactFilters.matches?'#study-filters':'#train-topics','Выбери задачу',compactFilters.matches?'Открой список тем и выбери один номер, орфографию или пунктуацию.':'Нажми на номер от 1 до 26 или выбери целый раздел над номерами.'],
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
function silenceCue(){
  ++cueSerial;
  if(playing)playing.gain.gain.setTargetAtTime(.0001,audioCtx.currentTime,.008);
}
