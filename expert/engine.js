'use strict';

const expertNumbers = Array.from({length:13}, (_, i) => i + 9);
const expertTag = 'ЭКСТРА · АВТОРСКИЙ ПРОТОТИП';
const fixedExpertCount = 10;
const expertEdition = 2;
const existingByNumber = {15:TASKS_15, 17:TASKS_17, 18:TASKS_18, 19:TASKS_19, 20:TASKS_20, 21:TASKS_21};
const signRules = {
  S:'Тире разделяет подлежащее и именное сказуемое. Обе стороны называют один предмет или признак.',
  A:'Тире обособляет приложение: уже названный предмет получает второе название или характеристику.',
  O:'Тире отделяет перечисление от следующего за ним обобщающего слова.',
  E:'В неполной части пропущено сказуемое, которое восстанавливается из соседней части.',
  B:'Знак стоит между предикативными частями бессоюзного сложного предложения.',
  V:'Парные тире ограничивают вставное замечание. Оно прерывает основную синтаксическую конструкцию.',
  L:'Двоеточие открывает перечисление после обобщающего слова.',
  Q:'Двоеточие стоит перед прямой речью или дословной цитатой после вводящих её слов автора.',
  D:'Относится к распространённому согласованному определению после определяемого слова.',
  G:'Выделяет добавочное действие, выраженное деепричастием или деепричастным оборотом.',
  U:'Выделяет обстоятельство, которое сужает предыдущее обозначение места или времени.',
  I:'Выделяет вводную конструкцию: оценку, источник сообщения или указание на ход мысли.',
  P:'Отмечает границу главной и придаточной частей сложноподчинённого предложения.',
  C:'Разделяет части сложносочинённого предложения со своими грамматическими основами.',
  H:'Разделяет однородные члены предложения.', N:'Искомого знака в этом предложении нет.'
};
const boundaryRules = {
  attr:[true,'Начало распространённого определения после определяемого слова.'],
  ger:[true,'Граница добавочного действия, выраженного деепричастием или оборотом.'],
  pron:[true,'Определение относится к личному местоимению и обособляется независимо от позиции.'],
  end:[true,'Здесь заканчивается вставленное придаточное, обращение, вводное слово или обособленный оборот. Прочитай основной каркас без выделенного фрагмента.'],
  same:[false,'Одиночный союз соединяет однородные члены одного ряда.'],
  pre:[false,'Метка стоит внутри словосочетания или при обычном определении перед существительным. Основания для обособления здесь нет.'],
  idiom:[false,'Сочетание имеет устойчивое значение образа действия и тесно связано со сказуемым.'],
  intro:[true,'Вводная конструкция выражает отношение говорящего, порядок мыслей или источник сообщения.'],
  member:[false,'Слово входит в сказуемое или выступает членом предложения.'],
  plain:[false,'Частица, наречие или другое сочетание здесь является обычной частью высказывания.'],
  conj:[false,'Однако в начале части выражает противопоставление; после него знак не нужен.'],
  addressPart:[false,'Внутри обращения определение и имя не разделяются.'],
  address:[true,'Граница обращения: выделяется вся группа, называющая адресата.'],
  particle:[false,'Частица о входит в обращение.'], time:[false,'Наконец означает «под конец, после ожидания» и выступает обстоятельством.'],
  sub:[true,'Здесь проходит граница придаточной части; установи, от какого слова зависит вся часть.'],
  inside:[false,'Метка находится внутри придаточного: зависимые слова входят в него вместе с союзным словом.'],
  parallel:[false,'Одиночный союз «и» или «или» соединяет однородные части, относящиеся к одному главному элементу.'],
  coord:[true,'Союз связывает две самостоятельные предикативные части без общего члена.'],
  junction:[true,'Внутреннее придаточное можно убрать без перестройки продолжения; на стыке союзов ставится запятая.'],
  paired:[false,'Внутренний союз связан с последующим то или но. При изъятии придаточного продолжение пришлось бы перестраивать.'],
  beforeTo:[true,'Завершается внутренняя часть перед ответной частью союза то или но.']
};
const groupsOf = source => source.trim().split(/\n\s*\n/).map(group=>group.split('\n'));
const linesOf = source => source.trim().split('\n');

function analysisTask(lines, index) {
  const [sign, ...linesWithRules] = lines;
  const counts = new Map(), sentences = [];
  const rows = linesWithRules.map((line,i) => {
    const [rule, sentence] = line.split('|');
    const n=i+1;
    if(rule!=='N') counts.set(rule,(counts.get(rule)||0)+1);
    sentences.push('('+n+') '+sentence);
    const reason = rule==='A' && sign==='запятая' ? 'Обособлено приложение при имени собственном: дано второе название того же лица.' :
      rule==='B' ? signRules.B+(sign==='тире'?' Найди две основы. Проверь, можно ли передать связь словами «если… то», «когда… то» или «поэтому».':' Найди две основы. Подставь «потому что» для причины или «а именно» для пояснения.') : signRules[rule];
    return {n,rule,text:sentence,full:reason};
  });
  const matches = [...counts].filter(([,count])=>count>=2);
  if(matches.length!==1) throw Error('Неоднозначная группа в тексте '+index);
  return {id:'analysis-'+index,num:21,tag:expertTag,maxDigit:rows.length,
    prompt:'Найдите предложения, в которых '+sign+' ставится в соответствии с одним и тем же правилом пунктуации. Запишите номера этих предложений.',
    sentence:sentences.join(' '),rows,answer:rows.filter(r=>r.rule===matches[0][0]).map(r=>r.n)};
}

function markedTask(num, source, id, wantDouble = true) {
  const answer=[], rows=[], restored=[];
  const spelling = num===15;
  let previous=0;
  const sentence=source.replace(/\[([^\]]+)\]/g,(match,annotation,start)=>{
    let shown, why, correct;
    if(spelling) {
      [shown,why]=annotation.split(':');
      correct=shown===(wantDouble?'нн':'н');
    } else {
      [correct,why]=boundaryRules[annotation];
      shown=correct?',':'';
    }
    restored.push(source.slice(previous,start),shown);
    previous=start+match.length;
    const n=rows.length+1;
    const before=source.slice(0,start).replace(/\[[^\]]+\]/g,'').trimEnd().split(/\s+/).slice(-3).join(' ');
    const after=source.slice(previous).replace(/\[[^\]]+\]/g,'').trimStart().split(/\s+/).slice(0,3).join(' ');
    rows.push({n,text:spelling?(before.split(' ').pop()+'('+n+')'+after.split(' ')[0]):(before+' ('+n+') '+after),full:(spelling?shown.toUpperCase()+'. ':correct?'Запятая. ':'Без запятой. ')+why});
    if(correct)answer.push(n);
    return '('+n+')';
  });
  restored.push(source.slice(previous));
  const solution=restored.join('').replace(/ +,/g,',').replace(/ {2,}/g,' ');
  if(rows.length) rows[rows.length-1].full += ' Полный текст: '+solution;
  return {id,num,tag:expertTag,prompt:spelling?'Укажите цифры, на месте которых пишется '+(wantDouble?'НН.':'одна буква Н.'):'Укажите все цифры, на месте которых должны стоять запятые.',sentence,maxDigit:rows.length,answer,rows};
}

const exactBanks = {};
for(const num of [15,17,18]) {
  const bank=[];
  for(const [g,lines] of groupsOf(pairedPassages[num]).entries()){
    for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
      const task=markedTask(num,lines[i]+' '+lines[j], 'pair-'+num+'-'+g+'-'+i+'-'+j, (g+i+j)%2===0);
      if(task.maxDigit<=9 && task.answer.length>=2 && task.answer.length<task.maxDigit){
        task.parts=[num+'-'+g+'-'+i,num+'-'+g+'-'+j];
        bank.push(task);
      }
    }
  }
  exactBanks[num]=bank;
}
for(const num of [19,20]) exactBanks[num]=syntaxSettings.flatMap((setting,i)=>
  syntaxPatterns(num,setting).map((text,j)=>({...markedTask(num,text,'syntax-'+num+'-'+i+'-'+j),parts:['setting-'+i,'structure-'+j]})));
for(const [number,source] of Object.entries(longCases)){
  const num=Number(number);
  exactBanks[num].push(...linesOf(source).map((text,i)=>markedTask(num,text,'case-'+num+'-'+i,i%2===0)));
}
exactBanks[21]=groupsOf(analysisTexts).map(analysisTask);
const expertRows=Object.fromEntries(Object.entries(spellingChallenges).map(([num,source])=>[num,linesOf(source).map(line=>{
  const [template,reason]=line.split('|'), letters=[];
  const text=template.replace(/\[([а-яё])\]/g,(_,letter)=>{letters.push(letter.toUpperCase());return '..'});
  const full=template.replace(/[\[\]]/g,'')+'. '+reason;
  return {text,letters,full};
})]));
const contextBanks=Object.fromEntries(Object.entries(contextRows).map(([num,source])=>[num,linesOf(source).map(line=>{
  const [kind,text,full]=line.split('|');return {kind,text,full};
})]));

// Prefer the least recently encountered rows, with a seeded tiebreaker for numbered papers.
function hardRowTask(num, rng, id, usage = {}) {
  const ordered = bank => seededShuffle(bank,rng).sort((a,b)=>(usage[a.text]||0)-(usage[b.text]||0));
  if(num<=12){
    const target = 2 + Math.floor(rng()*3);
    const chosen = [];
    const usedWords = new Set();
    const equal = row => row.letters.every(letter=>letter===row.letters[0]);
    for (const row of ordered(expertRows[num])) {
      const matches = equal(row);
      const limit = matches ? target : 5-target;
      if (chosen.filter(item=>equal(item)===matches).length >= limit) continue;
      const forms = row.text.split(', ').map(rowBlankKey);
      if (forms.some(word=>usedWords.has(word))) continue;
      chosen.push(row);
      forms.forEach(word=>usedWords.add(word));
      if (chosen.length===5) break;
    }
    if(chosen.length!==5)return null;
    const rows=seededShuffle(chosen,rng).map((row,i)=>({...row,n:i+1}));
    const answer=rows.filter(equal).map(row=>row.n);
    const scope=num<=10?'во всех словах':'в обоих словах';
    return {id,num,tag:expertTag,rows,answer,maxDigit:5,
      prompt:'Укажите варианты ответов, в которых '+scope+' одного ряда пропущена одна и та же буква.'};
  }
  const bank=contextBanks[num];
  const kinds=num===13?['S','R']:num===14?['S','R','D']:['1'];
  const want=kinds[Math.floor(rng()*kinds.length)];
  const count=2+Math.floor(rng()*2);
  const matching=ordered(bank.filter(r=>r.kind===want)).slice(0,count);
  const other=ordered(bank.filter(r=>r.kind!==want)).slice(0,5-count);
  const rows=seededShuffle([...matching,...other],rng).map((r,i)=>({...r,n:i+1}));
  const writing={S:'слитно',R:'раздельно',D:'через дефис'}[want];
  const prompt=num===16?'Укажите предложения, в которых нужно поставить одну запятую.':
    num===13?'Укажите варианты, в которых НЕ (НИ) с выделенным словом пишется '+writing+'.':
    'Укажите варианты, в которых оба выделенных слова пишутся '+writing+'.';
  return {id,num,tag:expertTag,rows,maxDigit:5,prompt,answer:rows.filter(r=>r.kind===want).map(r=>r.n)};
}

// Use the content, not the shuffled order or the generated ID, as the identity of an exercise.
function exerciseKey(task) {
  return task.num+'|'+practiceTaskContent(task);
}

let fixedPapers;
function fixedExpertPapers(){
  if(fixedPapers) return fixedPapers;
  const decks=Object.fromEntries(Object.entries(exactBanks).map(([num,bank])=>[num,seededShuffle(Number(num)===21 ? bank : bank.filter(t=>t.id.startsWith('case-')),mulberry32(Number(num)*3391))]));
  const taken=new Set();
  const usage={};
  fixedPapers=Array.from({length:fixedExpertCount},(_,i)=>expertNumbers.map(num=>{
    if(decks[num]) return decks[num][i];
    const rng=mulberry32(1031*(i+1)+93539*num);
    for(let j=0;j<200;j++){
      const t=hardRowTask(num,rng,'fixed-'+(i+1)+'-'+num,usage);
      if(t && !taken.has(exerciseKey(t))){
        taken.add(exerciseKey(t));
        for (const row of t.rows) usage[row.text]=(usage[row.text]||0)+1;
        return t;
      }
    }
    throw Error('Не удалось подготовить задание '+num);
  }));
  return fixedPapers;
}
const reservedKeys=new Map();
function reservedFor(num){
  if(!reservedKeys.has(num))reservedKeys.set(num,new Set(fixedExpertPapers().map(tasks=>exerciseKey(tasks[num-9]))));
  return reservedKeys.get(num);
}

let deckDatabase;
function openDeckDatabase(){
  if(!deckDatabase)deckDatabase=new Promise((resolve,reject)=>{
    const req=indexedDB.open('orfo-exercise-decks',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('topics');
    req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();deckDatabase=null};resolve(db)};
    req.onerror=()=>reject(req.error);
  }).catch(error=>{deckDatabase=null;throw error});
  return deckDatabase;
}

function freshExercise(num,level,record,rng){
  const used=new Set(record.used);
  const blocked=reservedFor(num);
  const legacy=new Set(record.legacyHashes||[]);
  const allowed=t=>t && !used.has(exerciseKey(t)) && !blocked.has(exerciseKey(t)) &&
    (!legacy.size || !legacy.has(practiceTaskKey(t)));
  const bank=level==='expert'?exactBanks[num]:existingByNumber[num];
  let selected;
  if(bank){
    const candidates=seededShuffle(bank.filter(allowed),rng);
    const count=t=>(t.parts||[]).reduce((sum,key)=>sum+(record.parts[key]||0),0);
    selected=candidates.sort((a,b)=>count(a)-count(b))[0];
  } else {
    for(let i=0;i<150&&!selected;i++){
      const t=level==='expert'?hardRowTask(num,rng,'extra-'+crypto.randomUUID(),i<25 ? record.parts : {}):generateTaskForNum(num);
      if(allowed(t))selected=t;
    }
  }
  if(!selected)return null;
  record.used.push(exerciseKey(selected));
  const parts = selected.parts || (level==='expert' && !bank ? selected.rows.map(r=>r.text) : []);
  for(const part of parts)record.parts[part]=(record.parts[part]||0)+1;
  return {...selected,level,tag:level==='ordinary'?'ОБЫЧНАЯ · №'+num:selected.tag};
}

// All thirteen reservations commit together. Read/write transactions also serialize two open tabs.
async function drawExercises(numbers,level,{one=false,valid=()=>true}={}){
  const db=await openDeckDatabase();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('topics','readwrite'), store=tx.objectStore('topics');
    const output=[], pending=new Map();let reason;
    function next(i){
      if(!valid()){reason='exhausted';tx.abort();return}
      if(i===numbers.length || (one && output.length)){
        if(!output.length || (!one && output.length!==numbers.length)){reason='exhausted';tx.abort();return}
        for(const [n,record] of pending)store.put(record,n);
        return;
      }
      const n=numbers[i];
      const process=record=>{
        try{
          const picked=freshExercise(n,level,record,Math.random);
          if(picked){output.push(picked);pending.set(n,record)}
          else if(!one){reason='exhausted';tx.abort();return}
          next(i+1);
        }catch(error){reason=error;tx.abort()}
      };
      if(pending.has(n)){process(pending.get(n));return}
      const get=store.get(n);
      get.onsuccess=()=>process(get.result||{
        used:existingByNumber[n] ? (seenPractice[n]||[]).map(sentence=>n+'|'+sentence) : [],
        legacyHashes:[...(seenPractice['task-'+n]||[])],parts:{}
      });
    }
    tx.oncomplete=()=>resolve(output);
    tx.onabort=()=>reason==='exhausted'?resolve(null):reject(reason||tx.error||Error('Хранилище недоступно'));
    next(0);
  });
}

function analysisParagraphs(task) {
  return '<div class="analysis-passage">'+task.rows.map(row=>'<p><b>('+row.n+')</b> '+escapeHtml(row.text)+'</p>').join('')+'</div>';
}
