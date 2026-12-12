// Ordinary exercises predate the annotated corpus. Preserve their original IDs and keys.
const ordinarySyntax=[
 ['SNSESQ',{}],
 ['NBQLBN',{2:'казалось / ответ скрыт',5:'проводили / измеряли / фиксировали'}],
 ['NCDHCP',{2:'гомон затихает / трель нарушает',5:'соловьи будят / кукушка сменяет',6:'лес живёт / солнце просыпается'}],
 ['ABOASA',{2:'огонь зажжётся / корабли войдут'}],
 ['LBQLBL',{2:'проводник предупредил / может занести',5:'никто не отставал / каждый понимал'}],
 ['IDIPIH',{4:'мы остановились / сфотографировать'}],
 ['SBOEBA',{2:'ветер подует / волны вырастают',5:'увидишь / не забудешь'}],
 ['PDIPHP',{1:'мы вышли / заря занималась',4:'рыбаки рассказали / клёв ожидается',6:'хотелось остаться / насладиться'}],
 ['LQBLQB',{3:'я понял / фотография дорога',6:'время летит / больше полувека прошло'}],
 ['GDGHIG',{}]
];
const ruleNames={S:'Подлежащее и сказуемое',A:'Приложение',O:'Обобщающее слово после перечисления',E:'Неполное предложение',B:'БСП',V:'Вставная конструкция',L:'Перечисление',Q:'Прямая речь',D:'Обособленное определение',G:'Деепричастный оборот',U:'Уточнение',I:'Вводная конструкция',P:'СПП',C:'ССП',H:'Однородные члены',N:'Нет искомого знака',R:'Обращение'};
function groupByRule(rows) {
 const buckets=new Map();
 for(const {rule,n} of rows){
  if(!rule || rule==='N')continue;
  if(!buckets.has(rule))buckets.set(rule,[]);
  buckets.get(rule).push(n);
 }
 return [...buckets.values()].filter(g=>g.length>=2);
}
// The stored question can be a previous app version's draft or mistake.
function analysisRows(t){
 const source=exactBanks[21].find(q=>q.id===t.id && q.sentence===t.sentence);
 if(source)return source.rows;
 const legacy=TASKS_21.findIndex(q=>q.id===t.id && q.sentence===t.sentence);
 if(legacy<0)return t.rows;
 const [rules,bases]=ordinarySyntax[legacy];
 const sentences=t.sentence.split(/\(\d\)/).slice(1);
 return t.rows.map((r,i)=>({...r,text:sentences[i].trim(),rule:rules[i],bases:bases[i+1]}));
}
function answerGroups(t){
 if(t.num!==21)return [t.answer];
 const groups=groupByRule(analysisRows(t));
 return groups.length?groups:[t.answer];
}
function sortedKey(input){return [...input].sort().join('')}
function answerLabel(t){if(t.keys)return t.keys.join(" или ");return answerGroups(t).map(sortedKey).join(' или ')}
function acceptsAnswer(t,input){
 if(rawMode(t))return testAnswer(t,input);
 const key=sortedKey(input);
 return key!=='' && answerGroups(t).some(group=>sortedKey(group)===key);
}
function syntaxReason(r){
 const {text,rule,bases}=r;

 const quote=s=>'«'+s.replace(/[.?!]$/,'')+'»';
 if(rule==='E' && bases)return 'На месте тире можно восстановить «'+bases+'». Сравни обе части предложения.';
 if(bases){
  const type={P:'От главной части можно поставить вопрос к придаточной.',C:'Самостоятельные части соединены сочинительным союзом.',B:'Знак разделяет части без союза.'};
  return 'Грамматические основы — '+bases.split(' / ').map(quote).join(', ')+'. '+type[rule];
 }
 const dash=text.split(' — '), comma=text.split(', ');
 switch(rule){
  case 'A':return 'Второе название того же предмета или лица — '+quote(dash[1]||comma[1]||text)+'.';
  case 'D':return 'Оборот '+quote(comma[1]||text)+' стоит после определяемого слова '+quote(comma[0].split(' ').at(-1))+'.';
  case 'V':return 'Вставку '+quote(dash[1]||text)+' можно убрать, сохранив основную фразу.';
  case 'U':return 'Оборот '+quote(comma[1]||text)+' сужает значение слов '+quote(comma[0])+'.';
  case 'I':return 'Слова '+quote(comma.length>2?comma[1]:comma[0])+' передают отношение говорящего, источник или связь мыслей.';
  case 'G':return 'Добавочное действие — '+quote(/^Экскурсовод,|^Мы долго стояли/.test(text)?comma[1]:comma[0])+'. Оно относится к тому же деятелю, что и основное.';
  case 'O':return 'После ряда '+quote(dash[0])+' следует обобщение '+quote(dash[1]||text)+'.';
  case 'L':return 'Слова перед двоеточием указывают на ряд, который далее раскрыт — '+quote(text.split(': ')[1]||text)+'.';
  case 'R':return 'Назван адресат речи — '+quote(comma.length>2?comma[1]:comma[0])+'. Обращение не входит в основу.';
  case 'Q':return text.includes(': ')?'После слов автора '+quote(text.split(': ')[0])+' приведена прямая речь.':'После прямой речи следуют слова автора.';
  case 'E':return r.full;
  case 'S':return 'Тире связывает предмет речи '+quote(dash[0])+' и сказуемое '+quote(dash[1]||text)+'.';
  case 'H':return 'В пределах одной части перечислены равноправные члены. '+text;
  default:return r.full;
 }
}
function analysisReview(t,raw){
 const rows=analysisRows(t),groups=answerGroups(t),input=String(raw),ok=acceptsAnswer(t,input);
 const options=groups.map(g=>'<li><b>'+g.join('')+'</b> '+escapeHtml(ruleNames[rows[g[0]-1]?.rule]||'Верный ответ')+'</li>').join('');
 const mixed=groups.filter(g=>g.some(n=>input.includes(n))).length>1;
 const partial=groups.find(g=>input.length>0 && [...input].every(n=>g.includes(+n)));
 const note=ok?'Группа выбрана верно.':mixed?'Здесь смешаны разные правила. Запиши одну полную группу.':partial?'В выбранной группе не хватает номеров '+partial.filter(n=>!input.includes(n)).join(', ')+'.':groups.length>1?'Достаточно одной полной группы. Порядок цифр любой.':'Укажи все предложения с одним и тем же правилом.';
 return '<section class="syntax-review"><h4>Разбор по предложениям</h4><p>'+note+'</p><ul>'+options+'</ul>'+
  rows.map(r=>{
   const g=groups.find(g=>g.includes(r.n)),picked=input.includes(r.n);
   return '<article><b>'+r.n+'</b><div><strong>'+escapeHtml(ruleNames[r.rule]||r.text)+'</strong>'+
    (g?'<small>Группа '+g.join('')+'</small>':'')+(picked?'<small>Твой выбор</small>':'')+
    '<p>'+escapeHtml(syntaxReason(r))+'</p></div></article>';
  }).join('')+'</section>';
}
