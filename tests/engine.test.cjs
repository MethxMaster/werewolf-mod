'use strict';
const assert=require('node:assert/strict'), W=require('../rules');
const p=(id,role,team)=>({id,n:id,role,dead:false,vote:0,...(team?{teamOverride:team}:{})});
const deckOf=(v,players)=>[...new Set(players.map(p=>p.role))].map(name=>{const r=W.roleFor(v,name);return [name,r?.team||'i',r?.score||0,players.filter(p=>p.role===name).length]});
function setup(v,players,round=2,st=W.newState()){const deck=deckOf(v,players);st.plan=W.planNight(v,deck,players,round,st);return {v,players,deck,round,st}}
function doAction(g,id,targets){const s=g.st.plan.find(s=>s.id===id);assert.ok(s,id+' exists');assert.equal(W.addAction(g.v,g.deck,g.players,g.round,g.st,s,targets),true,id+' valid')}
function resolve(g){return W.resolveNight(g.v,g.deck,g.players,g.round,g.st)}
const basic=[p('W','มนุษย์หมาป่า'),p('S','หมอดู'),p('G','บอดี้การ์ด'),p('B','ชาวบ้าน'),p('C','ชาวบ้าน'),p('X','แม่มด')];
{
 const g=setup('deluxe',structuredClone(basic));doAction(g,'guard',['B']);doAction(g,'wolf',['B']);doAction(g,'seer',['W']);
 let result=resolve(g);assert.deepEqual(result.deaths,[],'guard protects wolf victim');
 assert.equal(result.state.guardLast.G.id,'B');
 const n=setup('deluxe',g.players,3,result.state);n.st.actions={};
 const guard=n.st.plan.find(s=>s.kind==='guard');assert.equal(W.eligible(n.v,n.deck,n.players,n.round,n.st,guard).some(p=>p.id==='B'),false,'no consecutive same target');
 assert.equal(W.eligible(n.v,n.deck,n.players,n.round,n.st,guard).some(p=>p.id==='G'),false,'no self defense in Ultimate profile');
}
{
 const g=setup('deluxe',structuredClone(basic));doAction(g,'guard',['C']);doAction(g,'wolf',['B']);doAction(g,'heal-X',['B']);doAction(g,'poison-X',['W']);
 const res=resolve(g);assert.deepEqual(res.deaths,['W']);assert.deepEqual(res.state.healUsed,['X']);assert.deepEqual(res.state.poisonUsed,['X']);
 let next=setup('deluxe',g.players,3,res.state);next.st.actions={};assert.equal(W.eligible(next.v,next.deck,next.players,3,next.st,next.st.plan.find(s=>s.kind==='poison')).length,0,'once-per-game poison');
}
{
 const g=setup('pact',[p('W','มนุษย์หมาป่า'),p('G','บอดี้การ์ด (Defender)'),p('S','หมอดู'),p('X','แม่มด'),p('V','ชาวบ้าน')],1);
 doAction(g,'guard',['G']);doAction(g,'wolf',['V']);doAction(g,'poison-X',['G']);let res=resolve(g);assert.deepEqual(new Set(res.deaths),new Set(['V','G']),'Pact guard blocks wolf, not poison');
}
{
 const g=setup('deluxe',[p('W','มนุษย์หมาป่า'),p('C','ผู้ต้องคำสาป'),p('D','ผู้ป่วยติดเชื้อ (Diseased)'),p('V','ชาวบ้าน')],2);
 doAction(g,'wolf',['C']);let res=resolve(g);assert.deepEqual(res.converts,['C']);assert.deepEqual(res.deaths,[]);
 g.st.actions={};doAction(g,'wolf',['D']);res=resolve(g);assert.equal(res.state.skipWolfRound,3);assert.deepEqual(res.deaths,['D']);
 const n=setup('deluxe',g.players,3,res.state);assert.equal(n.st.plan.find(s=>s.kind==='wolf').max,0,'diseased skips attack');
}
{
 const g=setup('pact',[p('W','มนุษย์หมาป่า'),p('P','คิวปิด'),p('H','นายพราน'),p('V','ชาวบ้าน'),p('X','ชาวบ้าน')],1);
 doAction(g,'cupid',['H','V']);doAction(g,'wolf',['H']);const res=resolve(g);assert.deepEqual(res.state.lovers,['H','V']);
 const killed=W.eliminate('pact',g.deck,g.players,1,res.state,res.deaths,'night');assert.deepEqual(killed,['H','V']);assert.deepEqual(res.state.pendingHunters,['H']);assert.equal(W.winCandidate('pact',g.deck,g.players,res.state),null,'Hunter resolves first');
}
{
 const g=setup('deluxe',[p('W','มนุษย์หมาป่า'),p('C','ลูกหมาป่า (Wolf Cub)'),p('S','หมอดู'),p('V','ชาวบ้าน'),p('X','ชาวบ้าน')],1);
 assert.equal(g.st.plan.find(s=>s.kind==='wolf').max,0,'default first night introductions only');
 W.eliminate('deluxe',g.deck,g.players,1,g.st,['C'],'vote');assert.equal(g.st.bonusWolfRound,2);
 const n=setup('deluxe',g.players,2,g.st);assert.equal(n.st.plan.find(s=>s.kind==='wolf').max,2);
}
{
 const g=setup('pact',[p('W','มนุษย์หมาป่า'),p('I','มนุษย์หมาป่าขาว'),p('V','ชาวบ้าน'),p('X','ชาวบ้าน')],2);
 assert.ok(g.st.plan.find(s=>s.kind==='whitewolf'));assert.equal(W.winCandidate('pact',g.deck,g.players,g.st),null,'independent needs manual check');
 doAction(g,'wolf',['V']);doAction(g,'whitewolf',['W']);assert.deepEqual(new Set(resolve(g).deaths),new Set(['W','V']));
}
{
 const g=setup('custom',[p('W','มนุษย์หมาป่า'),p('V','ชาวบ้าน'),p('X','Custom')],2);
 doAction(g,'wolf',['V']);assert.deepEqual(resolve(g).deaths,[],'custom is review-only');
 assert.ok(g.st.plan.find(s=>s.kind==='manual'&&s.role==='Custom'));
}
{
 const g=setup('deluxe',[p('W','มนุษย์หมาป่า'),p('V','ชาวบ้าน'),p('S','หมอดู')]);
 assert.equal(W.winCandidate('deluxe',g.deck,g.players,g.st),null);
 W.eliminate('deluxe',g.deck,g.players,2,g.st,['W'],'vote');assert.equal(W.winCandidate('deluxe',g.deck,g.players,g.st),'v');
 const n=setup('deluxe',[p('W','มนุษย์หมาป่า'),p('V','ชาวบ้าน')]);assert.equal(W.winCandidate('deluxe',n.deck,n.players,n.st),'w');
 const pact=setup('pact',[p('W','มนุษย์หมาป่า'),p('V','ชาวบ้าน')]);assert.equal(W.winCandidate('pact',pact.deck,pact.players,pact.st),null,'Pact no parity claim');
}
{
 const ps=[p('A','ชาวบ้าน'),p('B','ชาวบ้าน'),p('C','มนุษย์หมาป่า')];ps[0].vote=1;ps[1].vote=1;assert.deepEqual(W.tally(ps),['A','B']);ps[2].vote=3;assert.deepEqual(W.tally(ps,['A','B']),['A','B']);
 for(const v of Object.keys(W.profiles)){const unique=new Set(W.profile(v).roles.map(r=>r.name));assert.equal(unique.size,W.profile(v).roles.length,'no duplicate role names');for(let n=1;n<=30;n++)assert.ok(W.thresholds(n)>=0&&W.thresholds(n)<n)}
}
console.log('PASS pure engine: guard, witch, Pact/Ultimate differences, Cupid, Hunter, Cursed, Diseased, Wolf Cub, White Werewolf, manual mode, win conditions, votes, catalog.');
