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

const map=new Map();
launch(`
 reset(['A','B','C','D','E','F']);
 deck=[['มนุษย์หมาป่า','w',-6,1],['หมอดู','v',7,1],['ชาวบ้าน','v',1,4]];
 players.forEach((p,i)=>p.role=i===0?'มนุษย์หมาป่า':i===1?'หมอดู':'ชาวบ้าน');render();
 $('firstNightKill').checked=true;engine.firstKill=true;render();$('play').onclick();
 assert(gameStarted&&engine.plan.length===4,'night plan sleep/wolf/seer/dawn');
 $('next').onclick();assert(currentStep().kind==='wolf','wolf step');
 onTarget(2);$('next').onclick();assert(currentStep().kind==='seer','seer step');
 onTarget(0);assert($('actionInfo').textContent.includes('เป็นหมาป่า'),'seer result');
`,map);
launch(`
 assert(gameStarted&&currentStep().kind==='seer'&&target===0,'resume exact selected action');
 $('next').onclick();assert(currentStep().kind==='dawn','dawn');
 assert(engine.morningOverride.deaths[0]===players[2].id,'predicted wolf casualty');
 toggleDawn(2);assert(!engine.morningOverride.deaths.length,'manual override');
 toggleDawn(2);$('next').onclick();
 assert(phase==='day'&&players[2].dead,'dawn applied');
 voteChange(0,1);voteChange(1,1);assert(WWRules.tally(players).length===2,'tie');
 startRunoff();assert(engine.voteRound===2&&engine.runoff.length===2,'runoff candidates');
 voteChange(3,1);assert(players[3].vote===0,'outside runoff cannot be voted');
 voteChange(0,1);voteChange(0,1);voteChange(1,1);decideVote();
 assert(players[0].dead&&engine.voteResolved&&WWRules.winCandidate(selectedVersion,deck,players,engine)==='v','vote elimination and win');
 endGame('v');
 assert(engine.winner==='v'&&readArchive().length===1,'finished game archived');
 changeTab('history');assert($('historyStats').innerHTML.includes('1 เกม'),'history stats');
`,map);
launch(`
 assert(engine.winner==='v'&&readArchive().length===1,'archive + winner after reload');
 undo();assert(!engine.winner&&readArchive().length===0,'undo end removes its own archive');
 endGame('v');startFresh();assert(!gameStarted&&players.length===6&&readArchive().length===1,'start new preserves archive and roster');
`,map);
launch(`
 let checked=0;
 for(const v of Object.keys(presets)){selectedVersion=v;deck=readDeckFor(v);
  for(let n=1;n<=30;n++)for(const level of ['beginner','balanced','advanced']){
   const rec=getRecommendation(n,level);assert(rec&&rec.cards.reduce((a,r)=>a+r[3],0)===n,'exact counts '+v+' '+n+' '+level);
   assert(rec.cards.every(r=>Number.isInteger(r[3])&&r[3]>=0),'nonnegative');
   if(n>=5)assert(rec.cards.some(r=>r[1]==='w'&&r[3]>0)&&rec.cards.some(r=>r[1]==='v'&&r[3]>0),'both factions');checked++;
  }
 }
 assert(checked===360,'360 configurations');console.log('PASS 360 recommendations for 1–30 players, 4 versions, 3 levels.');
`,new Map());
const migrated=new Map();
launch(`
 reset(['A','B','C','D','E']);deck=[['มนุษย์หมาป่า','w',-6,1],['ชาวบ้าน','v',1,4]];
 players.forEach((p,i)=>p.role=i===0?'มนุษย์หมาป่า':'ชาวบ้าน');render();$('play').onclick();$('next').onclick();
`,migrated);
let old=JSON.parse(migrated.get(key));delete old.engine;migrated.set(key,JSON.stringify(old));
launch(`assert(gameStarted&&engine.migrated&&currentStep().kind==='dawn','old v0.7 game manually resumes current night without inventing actions');assert(engine.morningOverride.deaths.length===0,'no guessed casualties');`,migrated);
console.log('PASS app flow: game start, exact night reload, selected actions, review/override, dawn, tie, runoff, vote, ending, archive, undo, and v0.7 migration.');
