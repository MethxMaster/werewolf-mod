/* Original moderator assistance rules. No copied card text or art.
   Supported actions are intentionally conservative; manual roles require review. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.WWRules=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const R=(name,english,team,kind,desc,score=0,verified=false)=>({name,english,team,kind,desc,score,verified});
const common=[
 R('มนุษย์หมาป่า','Werewolf','w','wolf','รวมกลุ่มเลือกเป้าหมายในคืนที่อนุญาต',-6,true),
 R('หมอดู','Seer','v','seer','ตรวจผู้เล่นหนึ่งคน; Ultimate ตรวจว่าเป็นหมาป่าหรือไม่; The Pact ดูบทบาท',7,true),
 R('บอดี้การ์ด','Bodyguard','v','guard','เลือกคนป้องกัน; ตรวจเงื่อนไขการป้องกันซ้ำและป้องกันตนเองตามฉบับ',3,true),
 R('นายพราน','Hunter','v','hunter','เมื่อตายอาจเลือกยิงผู้เล่นที่ยังอยู่ ต้องยืนยันผลก่อนดำเนินเกม',3,true),
 R('แม่มด','Witch','v','witch','จัดการยาช่วยชีวิตและยาพิษอย่างละหนึ่งครั้งต่อเกมในชุดกติกาพื้นฐาน',4,true),
 R('ชาวบ้าน','Villager','v','passive','หารือและลงคะแนนในช่วงกลางวัน',1,true),
 R('เมสัน','Mason','v','mason','รู้จักสมาชิกกลุ่มเดียวกันในคืนแรก',2,true),
 R('ผู้ต้องคำสาป','Cursed','v','cursed','อาจเปลี่ยนฝ่ายหากถูกหมาป่าโจมตีโดยไม่ถูกป้องกัน',-3,true),
 R('ผู้ป่วยติดเชื้อ (Diseased)','Diseased','v','diseased','การถูกหมาป่ากำจัดอาจทำให้ฝูงงดโจมตีคืนถัดไป',3,true),
 R('เจ้าชาย (Prince)','Prince','v','prince','เงื่อนไขรอดจากการโหวตครั้งแรกใช้ตามการ์ดจริง',3,true),
 R('ลูกหมาป่า (Wolf Cub)','Wolf Cub','w','wolfcub','เมื่อถูกกำจัด ฝูงอาจได้สิทธิ์โจมตีพิเศษในคืนถัดไป',-8,true),
 R('คิวปิด','Cupid','v','cupid','เลือกคู่รักในคืนแรก; การตายของคู่รักมีผลตามกติกาชุด',-3,true),
 R('ผู้ช่วยหมอดู','Apprentice Seer','v','manual','อาจรับความสามารถเมื่อหมอดูตาย; Moderator จัดการตามการ์ดจริง',4,true),
 R('แม่มดฝ่ายหมาป่า (Sorceress)','Sorceress','w','manual','ฝ่ายหมาป่าที่มีการตรวจสอบเฉพาะตัว ไม่ถือเป็นหมาป่าที่ตื่นร่วมฝูง'),
 R('คนใบ้ (Spellcaster)','Spellcaster','v','manual','กำหนดผู้ได้รับผลการจำกัดการพูดตามการ์ด'),
 R('คนโง่ประจำหมู่บ้าน','Village Idiot','v','manual','มีเงื่อนไขการลงคะแนนหรือรอดชีวิตเฉพาะตัว'),
 R('ท่านผู้ไม่หลับ','Insomniac','v','manual','รับข้อมูลเกี่ยวกับผู้ตื่นกลางคืนตามการ์ด'),
 R('แทนเนอร์','Tanner','i','manual','มีเงื่อนไขชนะเป็นของตนเองจากการถูกกำจัด'),
 R('ชูปาคาบรา','Chupacabra','i','manual','มีลักษณะการโจมตีและชัยชนะเฉพาะตัว')
];
/* Extreme (2021) playable role headings from the publisher's role reference.
   Moderator is not a player and Ivory Tower is a token, so neither is dealt. */
const extremeExtra=[
 R('ผู้แปลงร่าง','Doppelgänger','v','manual','เลือกต้นแบบและตรวจเงื่อนไขเปลี่ยนบทเมื่อต้นแบบถูกกำจัด'),
 R('หมอดูออร่า','Aura Seer','v','manual','ตรวจว่าผู้เล่นเป็นบทพิเศษหรือบทพื้นฐาน'),
 R('ผู้เห็นหมอดู','Beholder','v','manual','รู้จักหมอดูที่กำหนดในคืนแรก'),
 R('ปรมาจารย์ลัทธิ','Cult Leader','i','manual','ชักชวนสมาชิกและมีชัยชนะเฉพาะตัว'),
 R('หมาป่าเดียวดาย','Lone Wolf','i','manual','ตื่นร่วมฝูงแต่มีชัยชนะเป็นของตนเอง'),
 R('แวมไพร์','Vampire','i','manual','ฝูงไม่สามารถโจมตีแวมไพร์ให้ตายตอนกลางคืนได้; ต้องจัดการฝ่ายและผลอื่นเอง'),
 R('หมาป่าผูกชีวิต','Dire Wolf','w','manual','ติดตามผู้ที่เลือกในคืนแรกและตรวจเงื่อนไขพิเศษ'),
 R('คนเมา','Drunk','v','manual','เตรียมบทจริงลับและแจ้งให้ทราบในคืนที่สาม'),
 R('อันธพาล','Hoodlum','i','manual','มีเป้าหมายและชัยชนะเฉพาะตัว'),
 R('นักล่าหญิง','Huntress','v','manual','การกำจัดเป้าหมายจำกัดตามการ์ด'),
 R('ไลแคน','Lycan','v','manual','หมอดูตรวจพบว่าเป็นหมาป่าแม้สังกัดชาวบ้าน'),
 R('สมุนหมาป่า','Minion','w','manual','รู้ฝ่ายหมาป่าแต่ไม่ได้เป็นหมาป่าที่ตื่นร่วมฝูง'),
 R('หญิงชรา','Old Woman','v','manual','เลือกผู้ถูกกันออกจากกิจกรรมวันถัดไป; ตรวจข้อห้ามเลือกซ้ำ'),
 R('ผู้รักสันติ','Pacifist','v','manual','เงื่อนไขโหวตตามการ์ด'),
 R('นักสืบเหนือธรรมชาติ','Paranormal Investigator','v','manual','ตรวจกลุ่มผู้เล่นตามการ์ดโดยไม่ระบุตัวคนที่ตรวจพบ'),
 R('นักบวช','Priest','v','manual','ให้พรคุ้มครองจำกัดตามการ์ด'),
 R('ผู้เปิดเผย','Revealer','v','manual','ตรวจความสามารถโจมตีและผลสะท้อนตามการ์ด'),
 R('ผู้สร้างปัญหา','Troublemaker','v','manual','เลือกใช้สิทธิ์ให้วันถัดไปมีการกำจัดเพิ่มเติมตามการ์ด'),
 R('คนทรหด','Tough Guy','v','manual','เวลาเกิดผลการกำจัดอาจเลื่อนไปยังคืนถัดไป'),
 R('มนุษย์หมาป่าปลอมตัว','Wolf Man','w','manual','หมอดูและบทตรวจหมาป่ามองเห็นเป็นชาวบ้าน')
];
const legacyExtra=[
 ...extremeExtra,
 R('นักเวท','Magician','v','manual','เลือกพลังจากรายการที่กำหนด'),
 R('นายกเทศมนตรี','Mayor','v','manual','การโหวตพิเศษตามฉบับ'),
 R('ผี','Ghost','v','manual','การส่งข้อมูลหลังถูกกำจัดตามฉบับ'),
 R('ผู้เสียสละ','Martyr','v','manual','ความสามารถเสียสละตามการ์ด'),
 R('ชายชรา','Old Man','v','manual','เงื่อนไขอายุหรือเวลาการตายตามการ์ด'),
 R('หมาป่าวัยรุ่น','Teenage Werewolf','w','manual','ความสามารถและข้อบังคับพิเศษตามฉบับ'),
 R('ผู้รับสมัครซอมบี้','Zombie','i','manual','มีเงื่อนไขการเปลี่ยนฝ่ายและชนะพิเศษ (ตรวจชุดเสริม)'),
 R('เดอะบล็อบ','The Blob','i','manual','ชักชวนผู้เล่นเข้ากลุ่ม (ตรวจชุดเสริม)')
];
const pact=[
 ...common.filter(r=>['wolf','seer','hunter','witch','passive','cupid'].includes(r.kind)).map(r=>({...r,score:0,verified:false})),
 R('บอดี้การ์ด (Defender)','Defender','v','guard','ป้องกันการกัดหมาป่า เลือกตนเองได้ แต่ไม่เลือกคนเดิมสองคืนติด'),
 R('ผู้อาวุโส','Elder','v','manual','มีการคุ้มครองและผลกระทบต่อความสามารถของหมู่บ้านตามการ์ด'),
 R('มนุษย์หมาป่าขาว','White Werewolf','i','whitewolf','ตื่นพร้อมฝูงและเลือกโจมตีหมาป่าในคืนตามรอบของตน'),
 R('เด็กหญิง','Little Girl','v','manual','อาจแอบดูฝูงและมีผลหากถูกพบ'),
 R('เด็กป่า','Wild Child','v','manual','เลือกต้นแบบและอาจเปลี่ยนฝ่าย'),
 R('หมาป่าหิวโหย','Big Bad Wolf','w','manual','อาจได้โจมตีเพิ่มเติมตามสถานะฝูง'),
 R('จ่าฝูงต้องคำสาป','Cursed Wolf-Father','w','manual','อาจเปลี่ยนเหยื่อให้กลายเป็นหมาป่า'),
 R('ชาวบ้านที่ไว้ใจได้','Trusted Villager','v','passive','ชาวบ้านที่มีตัวตนเปิดเผยตามการ์ด'),
 R('ตัวตลกหมู่บ้าน','Village Idiot','v','manual','ผลการลงคะแนนเฉพาะตัว'),
 R('แพะรับบาป','Scapegoat','v','manual','ผลจากคะแนนเสมอและการกำหนดผู้มีสิทธิ์โหวต'),
 R('คนแพร่ข่าว','Scandalmonger','v','manual','ผลการโหวตเพิ่มเติมตามความสามารถ'),
 R('นักวางเพลิง','Pyromaniac','v','manual','ความสามารถเกี่ยวข้องกับอาคารในชุด Village'),
 R('อัศวินดาบสนิม','Knight with the Rusty Sword','v','manual','ผลการตายกระทบฝูงในเวลาที่กำหนด'),
 R('จิ้งจอก','Fox','v','manual','ตรวจสอบกลุ่มผู้เล่นตามการ์ด'),
 R('สองพี่น้องหญิง','Two Sisters','v','manual','รู้จักกันและประสานงานตามการ์ด'),
 R('สามพี่น้องชาย','Three Brothers','v','manual','รู้จักกันและประสานงานตามการ์ด'),
 R('ผู้พิพากษาพเนจร','Wandering Judge','v','manual','ให้เกิดการลงคะแนนเพิ่มในเงื่อนไขเฉพาะ'),
 R('คนฝึกหมี','Bear Tamer','v','manual','ข้อมูลจากตำแหน่งที่นั่งและหมาป่า'),
 R('โจร','Thief','i','manual','เลือกบทเริ่มต้นและต้องกำหนดฝ่ายจริง'),
 R('นักแสดง','Actor','i','manual','สลับความสามารถเลือกใช้ตามการ์ด'),
 R('หมาบ้านหมาป่า','Wolf-Hound','i','manual','เลือกฝ่ายเริ่มต้นตามการ์ด'),
 R('ผู้รับใช้ผู้ซื่อสัตย์','Devoted Servant','i','manual','อาจเปลี่ยนบทเมื่อผู้เล่นถูกโหวตออก'),
 R('เทวดา','Angel','i','manual','มีเงื่อนไขชัยชนะจากการถูกกำจัดช่วงเริ่มเกม'),
 R('คนเป่าขลุ่ย','Piper','i','manual','สะกดผู้เล่นและมีชัยชนะเฉพาะตัว'),
 R('ผู้บงการลำเอียง','Prejudiced Manipulator','i','manual','ชัยชนะตามกลุ่มเป้าหมายที่กำหนด')
];
const custom=[
 ...common.filter(r=>['wolf','seer','guard','hunter','witch','passive','cursed'].includes(r.kind)),
 R('มนุษย์หมาป่าขาว','White Werewolf','w','manual','ชุดเดิมของกลุ่ม; ฝ่ายและความสามารถให้ยืนยันจากการ์ดจริง',-8,true),
 R('เจ้าหญิง','Princess','v','manual','กติกากลุ่มกำหนดเอง',3,true),
 R('หนุ่มน้อย','Young Boy','v','manual','กติกากลุ่มกำหนดเอง',3,true),
 R('ผู้ป่วยติดเชื้อ','Diseased','v','manual','กติกากลุ่มกำหนดเอง',3,true)
];
const profiles={
 deluxe:{label:'Ultimate Werewolf Deluxe (TH)',source:'https://beziergames.com/products/ultimate-werewolf',description:'รายการอ้างอิง Ultimate/Deluxe และบทเสริมรุ่นเก่า; ตรวจชื่อและฝ่ายจากการ์ดจริง ไม่ใช่รายการของกล่องพิมพ์ใดกล่องหนึ่ง',roles:[...common,...legacyExtra],firstKill:false,guardSelf:false,guardAll:true,parity:true,couple:true},
 extreme:{label:'Ultimate Werewolf Extreme',source:'https://www.rulespal.com/ultimate-werewolf-extreme/rulebook',description:'รายการบทเล่นจาก Extreme Role Cards (2021); ไม่รวม Moderator หรือ Ivory Tower; บทพิเศษ Manual ต้องตรวจการ์ดจริง',roles:[...common,...extremeExtra],firstKill:false,guardSelf:false,guardAll:true,parity:true,couple:true},
 pact:{label:'Miller’s Hollow: The Pact',source:'https://cdn.svc.asmodee.net/production-asmodeeca/uploads/2023/07/WerewolvesThePact_EN_Rules.pdf',description:'บทตามกติกา The Pact; ฝ่ายที่เปลี่ยนได้และบทเสริมต้องยืนยันด้วยตนเอง',roles:pact,firstKill:true,guardSelf:true,guardAll:false,parity:false,couple:true},
 custom:{label:'Meth’s Custom Deck',source:'',description:'กติกากลุ่ม; ค่าเริ่มต้นให้หยิบผลจริงมาใส่ที่ Dawn และไม่อ้างว่าเป็นกติกาทางการ',roles:custom,firstKill:true,guardSelf:true,guardAll:false,parity:false,couple:false}
};
const clone=x=>JSON.parse(JSON.stringify(x));
const profile=v=>profiles[v]||profiles.custom;
const kindFor=(v,p)=>profile(v).roles.find(r=>r.name===p.role)?.kind||'manual';
const teamFor=(deck,p)=>p.teamOverride||deck.find(r=>r[0]===p.role)?.[1]||'i';
const isActualWolf=(v,deck,p)=>{const k=kindFor(v,p),r=roleFor(v,p.role);return (teamFor(deck,p)==='w'&&(['wolf','wolfcub','cursed'].includes(k)||['Dire Wolf','Wolf Man','Teenage Werewolf'].includes(r?.english)))||k==='whitewolf'||r?.english==='Lone Wolf'};
const seerWolf=(v,deck,p)=>roleFor(v,p.role)?.english==='Lycan'?true:roleFor(v,p.role)?.english==='Wolf Man'?false:isActualWolf(v,deck,p);
const newState=()=>({plan:[],actions:{},draft:[],guardLast:{},healUsed:[],poisonUsed:[],lovers:[],skipWolfRound:0,bonusWolfRound:0,princeUsed:[],pendingHunters:[],morning:null,morningOverride:null,voteRound:1,runoff:[],voteResolved:false,winner:null,finishedAt:null,migrated:false,firstKill:null,guardAll:null,manualNight:false,guardsConfirmed:false,notes:[],settings:{wakeDead:false}});
function thresholds(n){return n<5?0:n<=8?1:n<=11?2:n<=15?3:Math.max(3,Math.round(n/5))}
function roleFor(v,n){return profile(v).roles.find(r=>r.name===n)||null}
function planNight(v,deck,players,round,st){
 const cfg=profile(v), steps=[{id:'sleep',kind:'sleep',role:'ทุกคน',actors:[],prompt:'ทุกคนหลับตา เตรียมเริ่มกลางคืน',max:0}];
 const matching=k=>players.filter(p=>kindFor(v,p)===k&&!p.dead);
 const add=(kind,actors,max,prompt,id=kind,role=actors[0]?.role||'ทุกคน')=>{
   if(actors.length)steps.push({id,kind,actors:actors.map(p=>p.id),max,prompt,role});
 };
 const firstKill=st.firstKill??cfg.firstKill;
 const known=v!=='custom'&&!st.manualNight;
 if(round===1){
   add('cupid',matching('cupid'),2,'เลือกคู่รัก 2 คน; ตรวจว่ากติกาชุดนี้มีผลคู่รักอย่างไร');
   add('mason',matching('mason'),0,'ปลุกสมาชิกให้รู้จักกัน');
 }
 const guard=()=>{const a=matching('guard');for(const p of a){add('guard',[p],1,'เลือกเป้าหมายที่จะป้องกันคืนนี้',a.length===1?'guard':'guard-'+p.id);if(a.length>1)steps[steps.length-1].manual=true}};
 const seer=()=>{const a=matching('seer');for(const p of a)add('seer',[p],1,v==='pact'?'เลือกคนที่ต้องการดูบทบาท':'เลือกคนที่ต้องการตรวจว่าเป็นหมาป่าจริงหรือไม่',a.length===1?'seer':'seer-'+p.id)};
 if(v==='pact'){seer();guard()}else if(round>1||firstKill)guard();
 const wolves=players.filter(p=>!p.dead&&isActualWolf(v,deck,p));
 if(wolves.length){
  const max=round===1&&!firstKill||round===st.skipWolfRound?0:round===st.bonusWolfRound?2:1;
  add('wolf',wolves,max,max===0?'ให้ฝูงรู้จักกันหรือข้ามการโจมตีตามกติกาคืนนี้':max===2?'ฝูงเลือกเป้าหมายได้ 2 คนจากสิทธิ์พิเศษ':'ให้ฝูงเลือกเหยื่อหนึ่งคน','wolf','มนุษย์หมาป่า');
 }
 if(v!=='pact'){seer();add('cursed-status',matching('cursed'),0,'แจ้งผู้ต้องคำสาปตามสถานะจริงโดยไม่ให้ผู้เล่นอื่นทราบ');}
 if(round%2===0)add('whitewolf',matching('whitewolf'),1,'หมาป่าขาวเลือกหมาป่าหนึ่งคนหรือข้าม');
 if(round>1||firstKill){const witches=matching('witch');for(const p of witches){add('heal',[p],1,'เลือกเหยื่อหมาป่าที่จะช่วย หรือข้าม','heal-'+p.id,p.role+' · ยาช่วยชีวิต');if(v==='extreme'&&st.poisonUsed.includes(p.id)&&!st.healUsed.includes(p.id)){steps[steps.length-1].manual=true;steps[steps.length-1].prompt='แม่มดเคยใช้พิษแล้ว: ไม่เปิดเผยเหยื่อและให้ Moderator ตรวจการ์ดจริงหากใช้ยาช่วยชีวิต'}add('poison',[p],1,'เลือกใช้ยาพิษหรือข้าม','poison-'+p.id,p.role+' · ยาพิษ')}}
 // Only roles with unknown/unsupported active timing get a separate manual checkpoint.
 const specials=players.filter(p=>{if(p.dead)return false;const row=deck.find(r=>r[0]===p.role),wake=row?.[7];if(wake==='day'||wake==='first'&&round!==1)return false;return kindFor(v,p)==='manual'||v==='custom'&&!['wolf','seer','guard','witch','passive'].includes(kindFor(v,p))});
 for(const p of specials)add('manual',[p],2,'ตรวจการ์ดจริง: หากคืนนี้มีความสามารถให้ดำเนินการเองและจดผล; หากไม่มีให้ข้าม','manual-'+p.id);
 if(!known)steps.forEach(s=>{if(!['sleep','dawn','manual','mason'].includes(s.kind))s.manual=true});
 steps.push({id:'dawn',kind:'dawn',role:'สรุปผลรุ่งเช้า',actors:[],max:0,prompt:'ทบทวนผลและแก้ไขรายชื่อผู้เสียชีวิตก่อนประกาศ'});
 return steps
}
function action(st,id){return st.actions[id]?.targets||[]}
function currentGuard(st){return Object.values(st.actions).filter(a=>a.kind==='guard').flatMap(a=>a.targets)}
function eligible(v,deck,players,round,st,s){
 const alive=players.filter(p=>!p.dead);const actor=s.actors[0],cfg=profile(v);
 if(s.max===0)return [];
 if(s.manual||s.kind==='manual')return alive;
 if(s.kind==='wolf')return alive.filter(p=>!isActualWolf(v,deck,p));
 if(s.kind==='whitewolf')return alive.filter(p=>isActualWolf(v,deck,p)&&p.id!==actor);
 if(s.kind==='guard'){if(s.actors.length!==1)return alive;return alive.filter(p=>(cfg.guardSelf||p.id!==actor)&&!(st.guardLast[actor]?.round===round-1&&st.guardLast[actor]?.id===p.id))}
 if(s.kind==='seer')return alive.filter(p=>p.id!==actor);
 if(s.kind==='heal'){
  if(st.healUsed.includes(actor))return [];
  const victims=action(st,'wolf').filter(id=>!currentGuard(st).includes(id));
  return alive.filter(p=>victims.includes(p.id))
 }
 if(s.kind==='poison'&&st.poisonUsed.includes(actor))return [];
 return alive
}
function validateAction(v,deck,players,round,st,s,ids){
 if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.length>s.max)return false;
 if(s.kind==='cupid'&&ids.length!==0&&ids.length!==2)return false;
 const legal=new Set(eligible(v,deck,players,round,st,s).map(p=>p.id));
 return ids.every(x=>legal.has(x))
}
function addAction(v,deck,players,round,st,s,ids){
 if(!validateAction(v,deck,players,round,st,s,ids))return false;
 st.actions[s.id]={id:s.id,kind:s.kind,role:s.role,actors:[...s.actors],targets:[...ids],manual:!!s.manual};st.draft=[];return true
}
function resolveNight(v,deck,players,round,st){
 const cfg=profile(v),state=clone(st),notes=[],deaths=new Set(),converts=new Set(),alive=new Set(players.filter(p=>!p.dead).map(p=>p.id));
 const all=Object.values(st.actions),guarded=new Set(),healed=new Set(),wolves=new Set();
 const isManual=v==='custom'||st.manualNight||st.migrated;
 for(const a of all){
  if(a.manual)continue;
  if(a.kind==='guard'&&a.actors.length===1&&a.targets[0]){guarded.add(a.targets[0]);state.guardLast[a.actors[0]]={id:a.targets[0],round}}
  if(a.kind==='cupid'&&a.targets.length===2&&cfg.couple){state.lovers=Array.from(new Set(a.targets))}
  if(a.kind==='heal'&&a.targets.length&&a.actors.length===1&&!state.healUsed.includes(a.actors[0])){healed.add(a.targets[0]);state.healUsed.push(a.actors[0])}
  if(a.kind==='wolf'&&a.targets.length){for(const id of a.targets)wolves.add(id)}
 }
 if(!isManual){
  for(const id of wolves){
   if(!alive.has(id))continue;
   if(guarded.has(id)||healed.has(id)){notes.push((players.find(p=>p.id===id)?.n||'ผู้เล่น')+' รอดจากการป้องกันหรือยา');continue}
   const p=players.find(p=>p.id===id);
   if(roleFor(v,p.role)?.english==='Vampire'){notes.push(p.n+' · ตรวจภูมิคุ้มกันการโจมตีของแวมไพร์');continue}
   if(v!=='pact'&&kindFor(v,p)==='cursed'&&teamFor(deck,p)==='v'){converts.add(id);continue}
   deaths.add(id);
   if(v!=='pact'&&kindFor(v,p)==='diseased')state.skipWolfRound=round+1;
  }
  for(const a of all)if(!a.manual&&['poison','whitewolf'].includes(a.kind)&&a.targets.length&&a.actors.length===1){
   if(a.kind==='poison'){if(state.poisonUsed.includes(a.actors[0]))continue;state.poisonUsed.push(a.actors[0])}
   for(const id of a.targets){if(alive.has(id)&&!((st.guardAll??cfg.guardAll)&&guarded.has(id)))deaths.add(id)}
  }
  for(const id of deaths)converts.delete(id);
 }
 if(isManual)notes.push('คืนนี้อยู่ในโหมดตรวจผลเอง ยังไม่มีการนำผลโจมตีมาใช้โดยอัตโนมัติ');
 if(all.some(a=>a.kind==='manual'||a.manual)||players.some(p=>!p.dead&&['manual','whitewolf'].includes(kindFor(v,p))))notes.push('มีบทหรือผลพิเศษที่ต้องตรวจจากการ์ดจริงก่อนยืนยัน');
 if(state.lovers.length===2)notes.push('คู่รักมีผลต่อการกำจัดร่วมกัน; หากต่างฝ่าย ให้ตรวจเงื่อนไขชนะของคู่รักตามฉบับ');
 if(all.some(a=>a.kind==='guard'&&a.actors.length>1))notes.push('มีบอดี้การ์ดหลายคน ต้องตรวจการป้องกันด้วยตนเอง');
 return {deaths:[...deaths],converts:[...converts],notes,state}
}
function eliminate(v,deck,players,round,st,ids,cause){
 const queue=[...ids],died=[];
 for(let i=0;i<queue.length;i++){const p=players.find(p=>p.id===queue[i]);if(!p||p.dead)continue;p.dead=true;died.push(p.id);
  const k=kindFor(v,p);
  if(v!=='custom'&&k==='hunter'&&!st.pendingHunters.includes(p.id))st.pendingHunters.push(p.id);
  if(v!=='custom'&&k==='wolfcub')st.bonusWolfRound=round+1;
  if(profile(v).couple&&st.lovers.includes(p.id))for(const id of st.lovers)if(id!==p.id)queue.push(id)
 }
 return died
}
function winCandidate(v,deck,players,st){
 if(st.pendingHunters.length||!players.length||v==='custom')return null;
 const alive=players.filter(p=>!p.dead);if(alive.length===2&&st.lovers.length===2&&alive.every(p=>st.lovers.includes(p.id))&&alive.some(p=>isActualWolf(v,deck,p))&&alive.some(p=>teamFor(deck,p)==='v'))return 'i';
 const manual=alive.some(p=>kindFor(v,p)==='manual'||teamFor(deck,p)==='i')||st.lovers.some(id=>alive.some(p=>p.id===id));
 if(manual)return null;
 if(!alive.length)return v==='extreme'?'w':'draw';
 const wolves=alive.filter(p=>isActualWolf(v,deck,p));const village=alive.filter(p=>teamFor(deck,p)==='v');
 if(!wolves.length&&village.length)return 'v';
 if(wolves.length&&(!village.length||profile(v).parity&&wolves.length>=village.length))return 'w';
 return null
}
function tally(players,runoff=[]){const allowed=players.filter(p=>!p.dead&&(!runoff.length||runoff.includes(p.id)));const max=Math.max(0,...allowed.map(p=>p.vote));return max>0?allowed.filter(p=>p.vote===max).map(p=>p.id):[]}
function deckStatus(v,deck,n){
 const used=deck.filter(r=>r[3]>0);const counts={v:0,w:0,i:0};let unverified=false,manual=0;
 for(const r of used){counts[r[1]]+=r[3];const role=roleFor(v,r[0]);if(!role||!role.verified&&!r[5])unverified=true;if(!role||role.kind==='manual')manual+=r[3]}
 return {counts,total:counts.v+counts.w+counts.i,unverified,manual,warning:n<5?'1–4 คน: ใช้ทดลองหรือ Custom เท่านั้น':!counts.w?'ยังไม่มีบทฝ่ายหมาป่า':!counts.v?'ยังไม่มีบทฝ่ายชาวบ้าน':null}
}
return {profiles,profile,roleFor,kindFor,teamFor,isActualWolf,seerWolf,newState,planNight,eligible,validateAction,addAction,resolveNight,eliminate,winCandidate,tally,thresholds,deckStatus}
});
