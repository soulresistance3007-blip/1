"""Exercise the shipped scripts and IndexedDB in a clean, local browser profile."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os, threading, shutil, sys
os.chdir(sys.argv[1] if len(sys.argv)>1 else Path(__file__).resolve().parents[1])
class Static(SimpleHTTPRequestHandler):
 def log_message(self,*_): pass
server=ThreadingHTTPServer(('127.0.0.1',0),Static)
threading.Thread(target=server.serve_forever,daemon=True).start()
url='http://127.0.0.1:%d/'%server.server_port
with sync_playwright() as automation:
 browser=automation.chromium.launch(executable_path=shutil.which('chromium'))
 p=browser.new_page()
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 # Do not let the initial storm draw consume one of the potential exam tasks.
 p.add_init_script("""document.addEventListener('DOMContentLoaded',()=>{window.pickNextTask=()=>{}},{once:true})""")
 p.goto(url)
 assert not errors,errors
 print(p.evaluate(r"""async()=>{
 const seen=new Map(),papers=[],examples=new Map(),gram=new Map(),signatures=new Set();
 const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-я0-9]/g,'');
 function unique(n,s,t){
  const k=n+'|'+s;
  if(seen.has(k))throw Error(k.slice(0,75)+' '+t.id+' '+seen.get(k));
  seen.set(k,t.id);
 }
 const groups=[[1,2,3],[23,24,25,26]];
 const check=t=>{
  const n=t.num;
  const material=t.options||t.body?.split('\n')||(n===8?t.right:n===22?t.left:null)||t.rows?.map(r=>r.text)||[t.sentence||''];
  if(t.read!=null){
   const text=norm(readingText(t));
   unique('read'+n,text,t);
   if(n===1||n===23){
    const tokens=readingText(t).toLowerCase().match(/[а-яё]+/g);
    for(let i=0;i+18<=tokens.length;i++){
     const k=tokens.slice(i,i+18).join(' ');
     if(gram.has(k)&&gram.get(k)!==t.id)throw Error('shared passage '+k);
     gram.set(k,t.id);
    }
   }
  }
  if(n>3&&n<23)unique('item'+n,material.map(norm).sort().join('|'),t);
  if([2,4,5,7,8,9,10,11,12,13,14,16,21,22].includes(n)){
   for(const v of material)unique('example'+n,norm(v),t);
  }
  if(n===4){
   const words=t.why.split('форм — ').pop().replace(/\.$/,'').split(', ');
   words.forEach((w,i)=>{
     unique('accent',norm(w),t);
     if(t.options[i].includes(w)!==t.answer.includes(i+1))throw Error('accent '+t.id+' '+w);
   });
  }
  if(n>=9&&n<=12){
   const answers=[];
   material.forEach((row,j)=>{
    const letters=t.options?restored28[t.id][j]:t.rows[j].letters;
    if(new Set(letters).size===1)answers.push(j+1);
    let a=0;
    for(const w of row.split(/[,;]/).filter(x=>x.trim())){
     unique('gap'+n,w.toLowerCase().replace(/…|\.{2,}/g,'?').replace(/[^а-яё?]/g,''),t);
     const restored=w.match(/[а-яё́-]*(?:…|\.{2,})[а-яё́-]*/i)[0].replace(/…|\.{2,}/g,()=>letters[a++]);
     unique('form'+n,norm(restored),t);
    }
    if(a!==letters.length)throw Error('letters '+t.id);
   });
   if(answers.join('')!==t.answer.join(''))throw Error('answer '+t.id);
  }
  if(!acceptsAnswer(t,t.answer.join('')))throw Error('key '+t.id);
  if(t.mode)explain26(t);
 };
 for(let n=1;n<=10;n++)papers.push(await buildKimVariant(n));
 for(let i=0;i<20;i++)papers.push(...await Promise.all([buildKimVariant('random'),buildKimVariant('random')]));
 for(let i=0;i<papers.length;i++){
  const paper=papers[i];
  if(paper?.tasks.length!==26)throw Error('early exhaustion '+i);
  for(const group of groups)if(new Set(group.map(n=>readingText(paper.tasks[n-1]))).size!==1)throw Error('reading');
  paper.tasks.forEach(check);
 }
 if(await buildKimVariant('random'))throw Error('recycled after exhaustion');
 const totals=bankTotals();
 for(const n of expertNumbers){
  const used=new Set(papers.map(p=>p.tasks[n-1].id));
  for(const t of pools26[n].expert)if(!used.has(t.id))check(t);
 }
 return {papers:papers.length,bank:totals.reduce((a,b)=>a+b.expert,0),passages:gram.size,checks:seen.size};
}"""))
 p.reload()
 assert p.evaluate("buildKimVariant('random')") is None
 assert not errors,errors
 browser.close()
server.shutdown()
