'use strict';

const expertNumbers = Array.from({length:26}, (_, i) => i + 1);
const expertTag = 'ЭКСТРА · АВТОРСКИЙ ПРОТОТИП';
const fixedExpertCount = 10;
const expertEdition = 4;
const existingByNumber = {15:TASKS_15, 17:TASKS_17, 18:TASKS_18, 19:TASKS_19, 20:TASKS_20, 21:TASKS_21};
const signRules = {
  R:'Запятые выделяют обращение.',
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
  const sentences = [];
  const rows = linesWithRules.map((line,i) => {
    const [rule, sentence, bases] = line.split('|');
    const n=i+1;
    sentences.push('('+n+') '+sentence);
    const reason = rule==='A' && sign==='запятая' ? 'Обособлено приложение при имени собственном: дано второе название того же лица.' :
      rule==='B' ? signRules.B+(sign==='тире'?' Найди две основы. Проверь, можно ли передать связь словами «если… то», «когда… то» или «поэтому».':' Найди две основы. Подставь «потому что» для причины или «а именно» для пояснения.') : signRules[rule];
    return {n,rule,text:sentence,bases,full:reason};
  });
  const groups=groupByRule(rows);
  if(!groups.length || rows.length>9) throw Error('Проверь разметку текста '+index);
  return {id:'analysis-'+index,num:21,tag:expertTag,maxDigit:rows.length,
    prompt:'Найдите предложения, в которых '+sign+' ставится в соответствии с одним и тем же правилом пунктуации. Запишите номера этих предложений.',
    sentence:sentences.join(' '),rows,answer:groups[0]};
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
  return task.num+'|'+(task.reading31?'archive31':practiceTaskContent(task));
}

extendExpertBanks();
// Published texts are shared by ID. Keep draft and history records small.
const pools26 = {};
const fixedPapers=Array.from({length:10},()=>[]);
for(const n of expertNumbers){
  let hard=[],normal=[];
  if(n===21){
    hard=seededShuffle(exactBanks[21],mulberry32(21*3391));
    normal=existingByNumber[21];
  }else{
    for(const q of paperBank[n]){
      q.tag=paperSources[q.src][0];
      q.answer=['pick','marks'].includes(q.mode)?[...q.keys[0]].map(Number):[q.keys[0]];
      (q.level==='expert'?hard:normal).push(q);
    }
    // Keep hand-annotated material. A source fragment may occur in only one pair.
    if(exactBanks[n]){
      const taken=new Set();
      for(const q of exactBanks[n]){
        if(q.parts?.some(p=>taken.has(p)))continue;
        if(q.parts)q.parts.forEach(p=>taken.add(p));
        hard.push(q);
      }
    }else if(expertRows[n]||contextBanks[n]){
      const used=new Set(),usage={},rng=mulberry32(1061*n);
      for(let r=0;r<36;r++){
        const q=hardRowTask(n,rng,'annotated-'+n+'-'+r,usage);
        if(!q||q.rows.some(row=>used.has(row.text)))break;
        for(const row of q.rows){used.add(row.text);usage[row.text]=1}
        hard.push(q);
      }
    }
  }
  const unique=new Set();
  const fresh=q=>{const key=exerciseKey(q);if(unique.has(key))return false;unique.add(key);return true};
  hard=hard.filter(fresh);normal=normal.filter(fresh);
  gradePool(n,hard);
  if(n>=4&&n<=22){
    // Leave the numbered exams stable. Move the weakest tail out of random exams.
    const extra=hard.slice(10).sort((a,b)=>challengeScores.get(a)-challengeScores.get(b));
    const drop=new Set(extra.slice(0,Math.max(0,Math.min(extra.length-40,Math.floor(extra.length*.15)))));
    for(const q of drop){q.level='ordinary';normal.push(q)}
    hard=hard.filter(q=>!drop.has(q));
  }
  for(let k=0;k<10;k++)fixedPapers[k].push(hard[k]);
  pools26[n]={expert:hard.slice(10),ordinary:normal};
}
function fixedExpertPapers(){return fixedPapers}
function bankTotals(){return expertNumbers.map(n=>({num:n,expert:pools26[n].expert.length+10,ordinary:pools26[n].ordinary.length}))}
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

// Read the entire group before choosing a common passage. A failed draw consumes nothing.
async function drawExercises(numbers,level,{one=false,valid=()=>true}={}){
 const db=await openDeckDatabase();
 const exam=numbers.length===26 && !one;
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('topics','readwrite'),store=tx.objectStore('topics');
  const records=new Map(),result=[];
  let error;
  tx.onabort=()=>error?reject(error):tx.error?reject(tx.error):resolve(null);
  tx.oncomplete=()=>resolve(result);
  const ids=[...new Set(numbers)];
  for(const id of ids){
   const get=store.get(id);
   get.onsuccess=()=>{
    records.set(id,get.result||{used:[],parts:{}});
    if(records.size!==ids.length)return;
    try{
     if(!valid())return tx.abort();
     const candidates=new Map();
     for(const [n,r] of records){
      const used=new Set(r.used),old=new Set(r.legacyHashes||[]);
      candidates.set(n,pools26[n][level].filter(t=>!used.has(exerciseKey(t))&&(!t.previousPassage31||!used.has(t.previousPassage31))&&(!old.size||!old.has(practiceTaskKey(t)))));
     }
     if(exam)for(const group of [[1,2,3],[23,24,25,26]]){
       const available=candidates.get(group[0]).filter(q=>group.every(n=>candidates.get(n).some(t=>t.src===q.src)));
       if(!available.length)return tx.abort();
       const source=(level==='expert'?strongest(available,group):available[Math.floor(Math.random()*available.length)]).src;
       for(const n of group)candidates.set(n,candidates.get(n).filter(t=>t.src===source));
     }
     const touched=new Set();
     for(const n of numbers){
      const arr=candidates.get(n);
      if(!arr.length){if(one)continue;return tx.abort()}
      const index=level==='expert'?arr.indexOf(strongest(arr)):Math.floor(Math.random()*arr.length);
      const [q]=arr.splice(index,1);
      records.get(n).used.push(exerciseKey(q));touched.add(n);
      result.push({...q,level});
      if(one)break;
     }
     if(!result.length||!valid())return tx.abort();
     for(const n of touched)store.put(records.get(n),n);
    }catch(e){error=e;tx.abort()}
   }
  }
 });
}
