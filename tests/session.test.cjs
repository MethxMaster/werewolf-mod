/* DOM/storage regression harness; run from any cwd: node tests/session.test.cjs */
const fs = require('node:fs');
const WWRules = require('../rules.js');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
const key='ww-active-session-v1';
function launch(extra,m,failWrite=false){
 const els={}, listeners={};
 const el=()=>({innerHTML:'',textContent:'',value:'',style:{},dataset:{},classList:{toggle(){}},setAttribute(){},showModal(){},close(){},disabled:false});
 const doc={getElementById(id){if(!ids.has(id))throw Error('Missing id '+id);return els[id]??=el()},querySelectorAll(){return []},body:el(),documentElement:el(),addEventListener(n,f){listeners[n]=f}};
 const ls={getItem:k=>m.get(k)||null,setItem:(k,v)=>{if(failWrite)throw Error('quota');m.set(k,v)}};
 const win={scrollTo(){},addEventListener(n,f){listeners[n]=f}};
 return new Function('WWRules','document','localStorage','matchMedia','structuredClone','clearInterval','setInterval','confirm','window','alert','listeners',code+'\nfunction assert(ok,msg){if(!ok)throw Error(msg)}\n'+extra )(WWRules,doc,ls,()=>({matches:false,addEventListener(){}}),x=>JSON.parse(JSON.stringify(x)),()=>{},()=>1,()=>true,win,()=>{},listeners);
}
const map=new Map([['ww-user-roster-v4',JSON.stringify(['Old A','Old B'])]]);
const first=launch(`
 assert(players.length===2,'old roster migration');
 reset(['A','B','C','D','E']);
 deck=[['มนุษย์หมาป่า','w',-6,1],['หมอดู','v',7,1],['ชาวบ้าน','v',1,3]];
 players.forEach((p,i)=>p.role=i===0?'มนุษย์หมาป่า':i===1?'หมอดู':'ชาวบ้าน');
 render();$('play').onclick();
 assert(gameStarted&&gameId&&startedAt,'game initialized');
 $('next').onclick();target=3;render();
 assert($('saveStatus').textContent.includes('บันทึก'),'save indicator');
 return {id:gameId,ids:players.map(p=>p.id),step,round,phase,target,events:events.length};
`,map);
launch(`
 const first=${JSON.stringify(first)};
 assert(gameId===first.id,'game ID persisted');
 assert(players.map(p=>p.id).join()===first.ids.join(),'stable player IDs');
 assert(step===first.step&&round===first.round&&phase===first.phase&&target===first.target&&events.length===first.events,'night reload');
 assert(activeTab==='game'&&gameStarted&&undoStack.length>0,'resume and undo');
 $('next').onclick();undo();assert(target===first.target&&step===first.step,'undo restores target');
 phase='day';timerPreset=2;resetClock();seconds=79;players[2].dead=true;players[3].vote=2;showRoles=false;render();
`,map);
launch(`
 assert(phase==='day'&&seconds===79&&timerPreset===2,'timer persisted');
 assert(players[2].dead&&players[3].vote===2&&!showRoles,'day state and privacy');
 assert(!$('players').innerHTML.includes('team-'),'role tags hidden');
 $('startTimer').onclick();assert(timerDeadline>Date.now(),'timer deadline');
`,map);
const active=JSON.parse(map.get(key));active.timerDeadline=Date.now()-1000;map.set(key,JSON.stringify(active));
launch(`
 assert(seconds===0&&timerDeadline===null&&tick===null,'expired clock restores paused');
 assert(gameStarted&&phase==='day','phase persisted');
 const old=players[3].vote;listeners.click({target:{closest:()=>({dataset:{vote:'3',delta:'1'}})}});assert(players[3].vote===old+1,'vote increase');undo();assert(players[3].vote===old,'vote undo');
`,map);
launch(`
 const latest=JSON.stringify({...JSON.parse(localStorage.getItem(SESSION_KEY)),round:9});localStorage.setItem(SESSION_KEY,latest);phase='night';render();
 assert(localStorage.getItem(SESSION_KEY)===latest,'prevent conflict overwrite');
 assert(storageConflict&&$('saveStatus').textContent.includes('อีกแท็บ'),'conflict warning');
`,map);
launch(`
 assert(gameStarted,'active restore');$('headerReset').onclick();
 assert(!gameStarted&&gameId===null&&events.length===0&&players.length===5&&players.every(x=>x.role===''),'new game retains roster');
`,map);
launch(`
 assert(players.length===1&&players[0].n==='Fallback','fallback roster');
 assert(localStorage.getItem(SESSION_KEY+'-recovery')==='{broken','backup broken record');
`,new Map([[key,'{broken'],['ww-user-roster-v4',JSON.stringify(['Fallback'])]]));
launch(`
 assert($('saveStatus').textContent.includes('บันทึกไม่สำเร็จ'),'storage failure warning');
`,new Map(),true);
console.log('PASS: session regression (migration, reload, IDs, undo, privacy, countdown, voting, conflicts, reset, corrupt storage, quota failure).');
