// Portraits and their accessories use one 200 × 200 drawing surface at every size.
const atelier = (() => {
 const names=['Кот-библиограф','Лис-редактор','Сонный кит','Обескураженный медведь','Возмущённый страус','Суперкрутая жаба','Марк','Лея','Феликс','Мира','Тим','Агата'];
 const colors={
  ground:['#fae2ad','#c5dcf4','#f2cae1','#bbdfc8','#dad3fb','#f7c4a8','#36508c','#0d665a','#994263','#2e2546','#ed862f','#94dbdf'],
  hair:['#39232b','#88442f','#db6129','#f2b845','#e8e1d5','#283266','#00887e','#993d89','#db3558','#41373c'],
  skin:['#ffc499','#f1a576','#bb704f','#8a473a','#603333','#ffddbc'],
  dye:['#4432a1','#00746d','#c63444','#3a485a','#e6851b','#1963b5','#77296b','#9dc540','#35293d','#bc6c8a'],
  ink:['#382329','#88442f','#c6511e','#efb037','#eee3dd','#283266','#007c73','#993d89','#d52c57','#171522']
 };
 const labels={
  face:names,whiskers:['Гусар','Карандаш','Морж','Дали','Шеврон','Английские','Велосипед','Щёточка','Французские','Подкова','Волна','Крылья'],
  cut:['Волна','Каре','Кудри','Косы','Ёжик','Пучок','Пробор','Ирокез'],
  outfit:['Худи','Рубашка','Пиджак','Матроска','Свитер','Мантия'],
  hat:['Без шапки','Корона','Цилиндр','Берет','Кепка','Шапка','Нимб','Колпак'],
  lens:['Без очков','Монокль','Тёмные','Круглые','Звёзды','Профессор','Сердца'],
  neck:['Без декора','Бабочка','Шарф','Медаль','Бусы','Галстук'],
  decor:['Без узора','Искры','Сердечки','Планеты','Цветы','Разряды','Ноты'],
  rim:['Без рамки','Золото','Неон','Кино','Жемчуг','Мята'],
  ground:['Мёд','Небо','Роза','Мята','Сирень','Персик','Сапфир','Хвоя','Вишня','Ночь','Апельсин','Лёд'],
  hair:['Кофе','Каштан','Рыжий','Золото','Седина','Индиго','Бирюза','Слива','Малина','Графит'],
  skin:['Персик','Мёд','Бронза','Корица','Какао','Фарфор'],
  dye:['Фиолетовый','Морской','Алый','Грифель','Янтарь','Синий','Вино','Лайм','Чернильный','Розовый']
 };
 labels.ink=labels.hair;
 const titles={face:'Персонаж',cut:'Причёска',skin:'Тон кожи',hair:'Цвет волос',whiskers:'Форма усов',ink:'Цвет усов',outfit:'Одежда',dye:'Цвет ткани',hat:'Головной убор',lens:'Очки',neck:'На шею',ground:'Фон',decor:'Украшения',rim:'Рамка'};
 const groups=['Герой','Волосы','Усы','Одежда','Аксессуары','Фон'];
 const pages=[['face'],['cut','hair','skin'],['whiskers','ink'],['outfit','dye'],['hat','lens','neck'],['ground','decor','rim']];
 // centre of upper lip, horizontal scale, angle, eye centre, half-distance, hat brim, collar
 const anchors=[
 [113,118,.94,-5,112,94,26,60,156],[112,128,.91,-3,105,91,29,58,156],
 [101,94,1.2,0,102,90,61,51,163],[110,100,.84,0,106,61,18,32,168],
 [99,105,.7,0,99,85,21,54,156],[105,78,.94,0,106,62,36,43,157]
 ];
 const halves=[
 'M0 0C12 -13 23 10 34 -5Q40 -15 31 -10Q37 -21 41 -10C45 7 15 19 0 5Z',
 'M0 0Q15 -6 35 4Q15 1 0 5Z',
 'M0 -4Q28 -8 32 24L23 18L22 22L15 16L14 20L0 13Z',
 'M0 0Q15 6 36 -23Q24 5 0 6Z',
 'M0 -4Q24 -5 33 14Q14 10 0 7Z',
 'M0 -2Q13 -7 45 -3Q23 0 14 6Q5 9 0 5Z',
 'M0 0Q9 -8 24 2C40 12 43 -11 32 -5C28 -2 32 1 35 -1C32 6 23 2 26 -5C31 -17 48 -11 44 3C39 19 16 15 0 4Z',
 'M0 -3L12 -3L14 9L0 9Z',
 'M0 -2Q12 -9 20 0Q26 6 34 1Q25 17 0 6Z',
 'M0 -3Q30 -10 28 30L19 30Q21 7 0 6Z',
 'M0 0Q8 -8 18 -3Q29 3 38 -9Q39 1 33 6Q19 18 0 4Z',
 'M0 -2Q24 -1 40 -12L34 -3L42 -5Q21 12 0 5Z'
 ];
 const path=(d,f='none',s='none',w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const oval=(x,y,r,h,f,s='none',w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const group=(t,g)=>'<g transform="'+t+'">'+g+'</g>';
 const pos=(x,y,g,z=1,a=0)=>group('translate('+x+' '+y+') rotate('+a+') scale('+z+')',g);
 const line='#291f33', milk='#fff6dd', gold='#ffbd33', red='#ee4854';
 const star='M0 -14L4 -5L14 -4L7 3L9 13L0 8L-9 13L-7 3L-14 -4L-4 -5Z';
 const heart='M0 12C-30 -7 -9 -18 0 -7C9 -18 30 -7 0 12Z';
 const mirror=g=>g+group('scale(-1 1)',g);
 const curls=(x,y,r,c)=>oval(x,y,r,r,c,line,2);
 const costume=[
 'M36 200Q37 170 65 154Q45 133 100 140Q155 133 135 154Q163 170 164 200Z',
 'M30 200Q33 162 81 155L100 170L119 155Q166 162 170 200Z',
 'M24 200Q30 163 75 154L100 168L125 154Q170 163 176 200Z',
 'M33 200Q37 158 81 156L100 168L119 156Q163 158 167 200Z',
 'M32 200Q35 166 73 158V143H127V158Q165 166 168 200Z',
 'M23 200Q34 170 68 162L53 136L100 157L147 136L132 162Q166 170 177 200Z'
 ];
 const trim=[
 path('M62 151L100 172L138 151','none',line,3)+path('M89 169V192M111 169V188','none',milk,4),
 path('M77 152L100 168L123 152L132 178L100 169L68 178Z',milk,line)+oval(100,185,3,3,line),
 path('M73 153L100 202L127 153L100 168Z',milk,line)+path('M68 157L57 171L68 172L61 180L88 204M132 157L143 171L132 172L139 180L112 204','none',line,3),
 path('M60 161L100 182L140 161M50 170L100 196L150 170','none',milk,6),
 path('M73 162Q100 173 127 162M76 154Q100 164 124 154','none',line,3)+path('M52 192L63 181L74 192L85 181L96 192L107 181L118 192L129 181L140 192','none',milk,4),
 path('M60 144L100 179L140 144M100 179V202','none',gold,5)+pos(100,180,path(star,gold,line),.72)
 ];
 function person(a){
  const n=a.face-6,h=colors.hair[a.hair],s=colors.skin[a.skin],d=colors.dye[a.dye];
  const cheek=[52,46,58,51,48,55][n], chin=[145,151,144,147,153,145][n];
  const hairBack=['',path('M42 77Q32 35 100 27Q174 32 161 98L169 154Q106 170 34 154Z',h,line,3),
  Array.from({length:11},(_,i)=>curls(100+57*Math.cos(i*.54),80+46*Math.sin(i*.54),19,h)).join(''),
  pos(100,0,mirror([110,127,144,161].map((y,i)=>oval(54+i*2,y,14-i,15,h,line)).join('')+path('M53 166L71 166L78 185L56 181Z',h,line))),
  '',oval(120,31,32,25,h,line,3)+path('M90 35L149 48','none',red,8),'',''][a.cut];
  const hairFront=[
   'M47 90Q24 38 62 32Q84 6 132 19Q142 23 159 12Q164 34 150 40Q170 54 152 90L137 62Q123 45 111 58Q83 79 63 54Z',
   'M42 110Q27 23 99 21Q166 20 157 111L144 100L133 66L114 66L108 50L104 66H63L54 109Z',
   'M44 90Q27 47 56 41Q92 4 140 38Q169 46 154 90L139 56H61Z',
   'M47 97Q26 20 100 24Q177 19 153 99L135 70Q108 61 100 41Q88 66 64 68Z',
   'M48 91L35 48L56 54L44 28L76 39L78 15L99 33L125 12L124 38L156 26L146 53L165 48L153 90L135 61L112 64L103 54L71 66L63 59Z',
   'M48 97Q18 21 97 27Q163 23 154 96L140 68Q108 64 87 46Q88 71 61 78Z',
   'M46 90Q21 22 85 27Q151 1 160 70L152 92L131 63L80 43Q77 62 57 70Z',
   'M83 66L75 25L94 30L108 3L121 27L139 17L119 62L104 57Z'
  ][a.cut];
  const eye=side=>{
   const size=[10,13,8,11,9,12][n], wink=(n===4&&side===1);
   const shape=wink?path('M-11 2Q0 -8 11 2','none',line,4):
   oval(0,0,12,size,milk,line,2)+oval([2,-2,0,3,0,-3][n],0,6,size*.78,line)+oval(1,-3,2.3,2.3,'white');
   return pos(100+side*22,88,shape+pos(0,-16,path('M-12 1Q-4 -4 11 0','none',h,5),1,side*[14,-9,0,12,-16,6][n]));
  };
  return hairBack+path('M84 133V161Q100 177 116 161V133Z',s,line,3)+path(costume[a.outfit],d,line,3)+trim[a.outfit]+
   pos(100,0,mirror(oval(cheek,97,12,16,s,line,3)+path('M'+cheek+' 101q9 -15 7 -2','none','#7c3937',2)))+
   pos(100,0,group('scale('+cheek/52+' 1)',path('M-52 90Q-54 28 0 32Q54 28 52 90Q52 '+chin+' 0 '+chin+'Q-52 '+chin+' -52 90Z',s,line,3)))+
   path(hairFront,h,line,3)+(a.cut===2?Array.from({length:6},(_,i)=>curls(45+i*22,53-Math.sin(i*.64)*14,17,h)).join(''):'')+
   eye(-1)+eye(1)+pos(100,0,mirror(oval(33,106,8,4,'#e65d5255')))+
   path(['M96 96L91 107Q98 111 105 107','M100 99L95 107L103 108','M94 98Q82 116 107 108','M99 96L94 105L104 109','M100 93L91 104L102 107','M102 94L94 105Q99 111 107 106'][n],'none','#873e38',3)+
   path(['M87 126Q98 140 116 123','M90 126Q99 134 111 126','M92 131Q100 126 108 131','M84 124Q107 153 117 124Z','M93 130L113 124','M88 127Q101 140 112 127Z'][n],n===3||n===5?milk:'none',line,3)+
   ([1,4].includes(n)?pos(100,0,mirror(oval(22,104,1.5,1.5,'#954735')+oval(27,108,1.7,1.7,'#954735')+oval(30,102,1.5,1.5,'#954735'))):'');
 }
 const hats=['',path('M-33 0L-40 -31L-17 -18L0 -41L17 -18L40 -31L33 0Z',gold,line,3)+path('M-31 -7H31','none',milk,4)+oval(0,-18,6,7,red,line),
 path('M-31 0L-37 -52H37L31 0',line)+path('M-32 -14H32','none',red,10)+oval(0,0,49,7,line),
 oval(0,-12,46,17,'#bd283c',line,3)+path('M-33 0H31M0 -29L-4 -36','none',line,6),
 path('M-41 0Q-41 -56 12 -39Q38 -34 38 0Z','#1c8ad4',line,3)+path('M-40 0Q3 -6 29 0L55 6Q15 14 -40 0Z','#f25730',line)+oval(0,-22,8,8,milk),
 path('M-37 -7Q-40 -52 0 -46Q40 -52 37 -7Z','#f36542',line,3)+oval(0,-48,10,10,milk,line)+path('M-42 -13H42V1H-42Z','#f89836',line),
 oval(0,-30,43,8,'none',gold,5)+oval(0,-32,42,8,'none',milk,2),
 path('M-39 0L16 -62L35 0Z','#5946bd',line,3)+oval(0,0,49,6,line)+pos(5,-22,path(star,gold),.7)];
 function specs(kind,gap){
  if(!kind)return '';
  if(kind===1)return oval(gap,0,17,17,'#fafbff29',line,5)+oval(gap,0,17,17,'none',gold,3)+path('M'+(gap+16)+' 6q15 30 -3 45','none',gold,2);
  const r=Math.min(19,gap*.85);
  const pane=[null,null,path('M-18 -11H18Q15 17 0 13Q-17 14 -18 -11Z',line,line,3)+path('M-10 1L-5 -5M-5 4L3 -5','none','#729ad1',2),
  oval(0,0,16,16,'#cceeff29',line,3),pos(0,0,path(star,'#ffcc48a0',line),1.3),
  path('M-17 -10H17V5Q16 12 8 12H-10Q-17 12 -17 5Z','#ffffff18','#653531',4),
  pos(0,0,path(heart,'#ec366855','#c91448',3),1.17)][kind];
  return path('M-'+(gap-r+2)+' 0Q0 -6 '+(gap-r+2)+' 0','none',line,3)+mirror(pos(gap,0,pane,r/17));
 }
 const ties=['',mirror(path('M0 0L25 -11Q32 0 25 12Z','#e5354a',line,2))+oval(0,0,7,7,red,line),
 path('M-37 -6Q0 4 37 -6L39 6L25 9L31 35H15L11 11Q0 14 -39 6Z','#dd4028',line)+path('M16 24L28 22M-13 -2V8M-19 -2V8','none',gold,4),
 path('M-26 -6L0 14L26 -6','none','#386db7',8)+oval(0,16,12,12,gold,line)+pos(0,16,path(star,milk),.59),
 Array.from({length:11},(_,i)=>oval(i*7-35,12-(i-5)**2*.62,4,4,milk,line,1)).join(''),
 path('M-11 -4H11L5 6L12 29L0 38L-12 29L-5 6Z','#284e98',line)+path('M-5 6H5','none',gold,3)];
 const patterns=['',path('M0 -15Q2 -2 12 0Q2 2 0 15Q-2 2 -12 0Q-2 -2 0 -15',gold,'white'),
 path(heart,red,milk),oval(0,0,10,10,'#a870f2',milk)+oval(0,0,18,4,'none',gold,3),
 Array.from({length:6},(_,i)=>pos(0,0,oval(8,0,6,5,milk),1,i*60)).join('')+oval(0,0,6,6,gold),
 path('M-1 -14L-10 4H-1L-4 16L12 -3H3L10 -14Z',gold,milk),
 path('M-5 8V-10L10 -13V5','none',line,4)+oval(-9,8,6,4,line)+oval(6,6,6,4,line)];
 // Keep each human's appearance when the user switches between characters.
 const personal=['cut','skin','hair','outfit','dye'];
 const defaults=[[0,0,0,0,0],[1,2,7,3,5],[6,5,4,2,3],[3,3,0,5,6],[4,1,2,4,1],[5,4,3,1,2]];
 const slot=(k,f)=>f>=6 && personal.includes(k)?k+'-'+f:k;
 function withFace(a,f){
  const result={...a,face:f};
  if(f>=6)personal.forEach((k,i)=>result[k]=readIndex(slot(k,f),labels[k].length,defaults[f-6][i]));
  return result;
 }
 function read(){
  const a={},legacy=readIndex('prop',5);
  for(const key of Object.keys(labels)) a[key]=readIndex(key,labels[key].length,
   key==='hat'?({2:1,4:2}[legacy]||0):key==='lens'?({1:1,3:2}[legacy]||0):0);
  return withFace(a,a.face);
 }
 function portrait(a){
  const f=a.face,human=f>=6;
  const [x,y,z,angle,ex,ey,gap,brim,neck]=human?[100,114,.84,0,100,88,22,46,165]:anchors[f];
  const moustache=mirror(path(halves[a.whiskers],colors.ink[a.ink],a.ink===3||a.ink===4?'#683c29':'#ffe2bd',1));
  const hatY=brim+([0,0,4,0,0,0,0,5][a.hat]);
  const extra=Math.max(0,[0,43,54,39,43,60,42,65][a.hat]-hatY+3);
  const scale=(190-extra)/200;
  const rim=['transparent','#fabd35','#34f5e9','#302440','#fff6e6','#76e0ad'][a.rim];
  const bg=colors.ground[a.ground];
  const art=human?path('M60 188H140L134 213H66Z',colors.dye[a.dye])+person(a):'<image href="./studio/characters/face-'+f+'.webp" width="200" height="200"/>';
  const layers=art+pos(ex,ey,specs(a.lens,gap),1,angle)+pos(x,y,moustache,z,angle)+pos(ex,hatY,hats[a.hat],1,a.hat===3?-9:0)+pos(100,neck,ties[a.neck]);
  const ornaments=patterns[a.decor]?[[27,64,.83,-15],[163,40,.72,18],[171,146,1,-20],[34,151,.65,10]].map(([px,py,r,t])=>pos(px,py,patterns[a.decor],r,t)).join(''):'';
  const ring=a.rim?oval(100,100,96,96,'none',rim,8)+[0,0,1,2,3,4].map((v,i)=>v&&i===a.rim?'<circle cx="100" cy="100" r="96" fill="none" stroke="'+(i===5?'#156964':i===4?'#d8995a':'white')+'" stroke-width="3" stroke-dasharray="'+['','','12 20','4 8','1 8','18 6'][i]+'"/>':'').join(''):'';
  return '<svg aria-hidden="true" class="portrait" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round" style="background:'+bg+'">'+
   (human?'':oval(100,100,95,95,'#faedd6'))+pos(100*(1-scale),5+extra,layers,scale)+ornaments+ring+'</svg>';
 }
 let tab=0;
 function edit(a,initial=false){
  if(initial)tab=0;
  const isHuman=a.face>=6;
  function choices(k,start=0,end=labels[k].length,title=titles[k]){
   const swatch=colors[k];
   return '<fieldset><legend>'+title+'</legend><div class="pick-grid '+(swatch?'swatches':'')+'">'+labels[k].slice(start,end).map((label,j)=>{
    const i=j+start,active=i===a[k];
    return '<button type="button" data-part="'+k+'" data-index="'+i+'" aria-label="'+label+'" title="'+label+'" aria-pressed="'+active+'">'+
     (swatch?'<span style="--chip:'+swatch[i]+'"></span>':portrait(k==='face'?withFace(a,i):{...a,[k]:i})+'<span>'+label+'</span>')+'</button>';
   }).join('')+'</div></fieldset>';
  }
  const cards=tab===0?choices('face',6,12,'Люди')+choices('face',0,6,'Звери'):
   !isHuman&&tab===1?'<p>Чтобы подобрать причёску, цвет волос и тон кожи, выбери человека.</p><button data-atelier-tab="0">Выбрать героя</button>':
   !isHuman&&tab===3?choices('neck')+'<p>Одежда доступна для людей. Для зверей можно выбрать украшение на шею.</p><button data-atelier-tab="0">Выбрать героя</button>':pages[tab].map(k=>choices(k)).join('');
  return '<section class="look"><div class="look-art">'+portrait(a)+'</div><div class="look-bio"><strong>'+names[a.face]+'</strong><label>Имя профиля<input id="orfo-name" autocomplete="off" maxlength="28" placeholder="Твоё имя"></label><div><button type="button" data-dice>Случайно</button><button type="button" data-undo aria-label="Отменить последнее изменение">↶</button></div></div></section>'+
   '<div class="tools"><nav aria-label="Настройки образа">'+groups.map((v,i)=>'<button data-atelier-tab="'+i+'" aria-pressed="'+(i===tab)+'">'+v+'</button>').join('')+'</nav><div class="rack">'+cards+'</div></div>';
 }
 const history=[];
 function change(button){
  const part=button.dataset.part;
  if(button.hasAttribute('data-atelier-tab')){tab=+button.dataset.atelierTab;return;}
  const a=read();
  if(button.hasAttribute('data-undo')){
   const old=history.pop();if(!old)return;
   for(const [k,v] of Object.entries(old))storeIndex(k,v);
  }else{
   if(part && a[part]===+button.dataset.index)return;
   const f=part?a.face:Math.floor(Math.random()*names.length);
   const old={face:a.face},prev=withFace(a,f);
   for(const k of Object.keys(a))if(k!=='face')old[slot(k,f)]=prev[k];
   history.push(old);if(history.length>32)history.shift();
   if(part)storeIndex(slot(part,f),+button.dataset.index);
   else for(const k of Object.keys(a))storeIndex(slot(k,f),k==='face'?f:Math.floor(Math.random()*labels[k].length));
  }
 }
 return {read,portrait,edit,change,names,canUndo:()=>history.length>0};
})();
