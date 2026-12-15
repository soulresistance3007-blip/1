'use strict';

// The deck reserves an exercise when it appears. On reload, resume that same reservation.
const pendingKey = 'orfo-training-draft';
function rememberTraining() {
  try {
    if (!currentTask || taskChecked || trainMode !== 'classic' || rematch) {
      sessionStorage.removeItem(pendingKey);
      return;
    }
    sessionStorage.setItem(pendingKey, JSON.stringify({
      version:expertEdition, exerciseLevel, selectedTaskFilter, currentTask, selectedDigits
    }));
  } catch { /* Session storage is optional. */ }
}

function resumeTraining() {
  if (performance.getEntriesByType('navigation')[0]?.type !== 'reload') return false;
  let draft;
  try { draft = JSON.parse(sessionStorage.getItem(pendingKey)); } catch { return false; }
  if (!draft || draft.version !== expertEdition || draft.exerciseLevel !== exerciseLevel ||
      !expertNumbers.includes(draft.currentTask?.num) || !Array.isArray(draft.selectedDigits)) return false;
  currentTask = refreshTask28(draft.currentTask);
  selectedTaskFilter = draft.selectedTaskFilter;
  selectedDigits = draft.selectedDigits;
  syncDifficulty();
  renderTaskCard(false);
  return true;
}

function syncTrainingButtons() {
  document.querySelectorAll('.mode-btn').forEach(button => {
    button.setAttribute('aria-pressed',button.dataset.mode === trainMode);
  });
  document.querySelectorAll('.task-pill').forEach(button => {
    const active = button.dataset.task === String(selectedTaskFilter);
    button.setAttribute('aria-pressed',active);
    button.classList.toggle('bg-red-600',active);
    button.classList.toggle('bg-panel',!active);
  });
  if(trainMode==='mistakes' && !state.mistakeQueue.length){
    document.querySelectorAll('#train-topics .is-current').forEach(b=>b.classList.remove('is-current'));
  }
  const toggle = document.getElementById('btn-train-topics');
  const specific = expertNumbers.includes(Number(selectedTaskFilter));
  toggle.classList.toggle('specific',specific);
  const labels = {mix:"Все темы",mix_orfo:"Орфография",mix_punkt:"Пунктуация"};
  toggle.textContent = (specific ? "№ "+selectedTaskFilter : compactFilters.matches ? labels[selectedTaskFilter] : "Темы");
}

function enhanceQuestion(container) {
  for(const b of numberedFilters){
    b.classList.toggle('is-current',b.dataset.task===String(currentTask.num));
  }
  rememberTraining();
  const reading = container.querySelector(':scope > .bg-obsidian');
  if (reading) {
    reading.classList.add('reading');
    const markers = reading.querySelectorAll('.num-marker, .analysis-passage p > b');
    for (const tag of markers) {
      const digit = Number(tag.textContent.replace(/\D/g,''));
      const selected = selectedDigits.includes(digit);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'num-marker';
      button.textContent = digit;
      button.dataset.mark = digit;
      button.setAttribute('aria-label', (currentTask.num === 21 ? 'Предложение ' : 'Позиция ') + digit);
      button.setAttribute('aria-pressed',selected);
      button.disabled = taskChecked;
      if (taskChecked) {
        const groups=answerGroups(currentTask);
        const match=groups.find(g=>sortedKey(g)===sortedKey(selectedDigits));
        const required=match?match.includes(digit):groups.some(g=>g.includes(digit));
        button.classList.toggle('expected',required);
        button.classList.toggle('missed',groups.length>1 ? selected && !match : selected !== required);
      } else {
        button.onclick = () => toggleDigit(digit);
      }
      tag.replaceWith(button);
    }
  }
  if (!taskChecked) return;
  const result = container.querySelector(':scope > .animate-pop, :scope > .animate-shake');
  if (result) {
    result.classList.add('verdict');
    result.setAttribute('role','status');
    const lessonLink = document.createElement('a');
    lessonLink.href = './index.html?course=route&lesson='+currentTask.num;
    lessonLink.target = '_blank';
    lessonLink.rel = 'noopener';
    lessonLink.textContent = 'Урок №'+currentTask.num;
    result.append(lessonLink);
    container.querySelector(':scope > p').before(result);
  }
  for (const row of container.querySelectorAll('.row-toggle-btn')) {
    row.disabled = true;
    row.classList.add(currentTask.answer.includes(Number(row.dataset.rowNum))?'row-correct':'row-other');
  }
  if (container.getBoundingClientRect().top < 64) container.scrollIntoView({block:'start'});
}

const compactFilters=matchMedia('(max-width: 675px)');
const groupFilters=[...document.querySelectorAll('#study-filters .task-pill')];
function positionFilters(){
  const group=document.querySelector('#study-filters'), topics=document.querySelector('#train-topics');
  (compactFilters.matches?topics:group).prepend(...groupFilters);
  syncTrainingButtons();
}
compactFilters.addEventListener('change',positionFilters);
document.addEventListener('DOMContentLoaded',positionFilters);
const numberedFilters=[...document.querySelectorAll('#train-topics [data-task]')];
for (const button of numberedFilters) button.setAttribute('aria-label',button.textContent);
function labelNumbers(){
  for(const button of numberedFilters){
    button.textContent=compactFilters.matches?button.getAttribute('aria-label'):button.dataset.task;
  }
  setTopicPicker(false);
}
compactFilters.addEventListener('change',labelNumbers);
document.addEventListener('DOMContentLoaded',labelNumbers);
function dockModes(){
  const target=document.querySelector(compactFilters.matches?'#mobile-mode-dock':'.trainer-heading');
  target.append(document.getElementById('study-modes'));
}
compactFilters.addEventListener('change',dockModes);
dockModes();
