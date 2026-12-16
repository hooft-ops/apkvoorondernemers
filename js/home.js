(()=>{const slots=[...document.querySelectorAll('.slot')],t=document.getElementById('clk'),l=document.getElementById('clkl'),b=document.getElementById('clkb');
if(!slots.length||!t)return;
function set(s,i){slots.forEach(x=>x.classList.toggle('on',x===s));const [h,m]=s.dataset.t.split(':');t.innerHTML=h+'<span>:</span>'+m;l.textContent=s.dataset.l;b.style.setProperty('--p',(i+1)/slots.length);t.parentNode.classList.toggle('late',s.classList.contains('late'))}
/* The clock follows the slot being read: the last slot whose top has passed a line just below the sticky clock. */
let cur=-1;function pick(){const c=t.parentNode.getBoundingClientRect(),line=(getComputedStyle(t.parentNode).position==='sticky'&&c.width>innerWidth*.6?c.bottom:0)+innerHeight*.25;let k=0;slots.forEach((x,j)=>{if(x.getBoundingClientRect().top<=line)k=j});if(k!==cur){cur=k;set(slots[k],k)}}
let raf=0;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;pick()})},{passive:true});addEventListener('resize',pick);
/* The day starts at the visitor's own time. Client-side only: no cookies, nothing stored or sent. */
const L=(document.documentElement.lang||'nl').startsWith('en')?'en':'nl';
const T={nl:{now:'nu',btn:t=>'Wat gebeurt er om '+t+'?',read:t=>'Je leest dit om <b>'+t+'</b>. ',m:{'08:00':'Om deze tijd zit hij meestal aan het ontbijt met de organisatie.','09:30':'Om deze tijd loopt de zaal meestal vol, en is hij al onder de gasten.','12:30':'Om deze tijd zit hij meestal aan tafel met de belangrijkste gasten.','15:00':'Om deze tijd staat hij meestal op het podium, of zijn de vragen net begonnen.','16:30':'Om deze tijd signeert hij meestal boeken.','19:30':'Om deze tijd zit hij meestal aan het diner.','23:30':'Om deze tijd staat hij soms nog in de DJ-booth.'}},
en:{now:'now',btn:t=>'What happens at '+t+'?',read:t=>'You are reading this at <b>'+t+'</b>. ',m:{'08:00':'Around now he is usually at breakfast with the organisers.','09:30':'Around now the room is usually filling up, and he is already among the guests.','12:30':'Around now he is usually at the table with the key guests.','15:00':'Around now he is usually on stage, or the questions have just begun.','16:30':'Around now he is usually signing books.','19:30':'Around now he is usually at dinner.','23:30':'Around now he is sometimes still in the DJ booth.'}}}[L];
const d=new Date(),hh=String(d.getHours()).padStart(2,'0'),mm=String(d.getMinutes()).padStart(2,'0'),now=hh+':'+mm,mins=d.getHours()*60+d.getMinutes();
const key=mins<300?'23:30':mins<540?'08:00':mins<720?'09:30':mins<870?'12:30':mins<990?'15:00':mins<1140?'16:30':mins<1350?'19:30':'23:30';
const i=slots.findIndex(x=>x.dataset.t===key),nu=slots[i]||slots[0];
nu.id='nu';const tag=document.createElement('span');tag.className='nowtag';tag.textContent=T.now;nu.querySelector('.mono').append(tag);
pick();
const btn=document.getElementById('nowbtn');if(btn){btn.textContent=T.btn(now);btn.href='#nu'}
const e=document.getElementById('echo');if(e){e.innerHTML=T.read(now)+T.m[key];e.hidden=false}
})();
/* remember an explicit language choice (only used to send returning visitors to /en/) */
document.querySelectorAll('.langsw a[data-lang],.bkdots a[data-lang]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('lang',a.dataset.lang)}catch(e){}}));
/* Book carousel: the other edition peeks beside the cover; choosing it swaps the book and the whole site's language. */
(function(){const car=document.querySelector('.bkcar');if(!car)return;const cur=car.dataset.cur;
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(a){const l=a.dataset.lang;if(!l||l===cur)return false;try{localStorage.setItem('lang',l);sessionStorage.setItem('bkswap','1')}catch(e){}
  if(rm){location.href=a.getAttribute('href');return true}car.classList.add('swapping');setTimeout(()=>{location.href=a.getAttribute('href')},560);return true}
document.querySelectorAll('.bkcar a[data-lang],.bkalso .bkswap').forEach(a=>a.addEventListener('click',ev=>{if(ev.metaKey||ev.ctrlKey||ev.shiftKey)return;if(a.dataset.lang===cur){ev.preventDefault();return}ev.preventDefault();go(a)}));
let x0=null,y0=0;car.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
car.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){const alt=car.querySelector('.bk.alt');if(alt)go(alt)}},{passive:true});
})();
/* Showreel: YouTube loads only after a click, via youtube-nocookie. */
document.querySelectorAll('.facade[data-yt]').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.title=b.getAttribute('aria-label')||'Showreel';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;b.replaceWith(f)}));
/* De generale repetitie: the organiser builds the day, then plays it back through the guests' eyes.
   Built on Sebastiaan's intake questions. Heuristic and indicative. Runs in the browser only;
   a shared link carries the plan in the #hash. */
(()=>{const box=document.getElementById('quiz');if(!box)return;
const EN=(document.documentElement.lang||'nl').startsWith('en'),SITE='https://www.apkvoorondernemers.nl'+(EN?'/en/dress-rehearsal/':'/generale-repetitie/');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=EN?{
 aud:['Founders and entrepreneurs','Directors and boards','Employees','Partners and clients','Students','Government and policy'],
 per:['Founder, 44','Director, 52','Employee, 31','Partner, 47','Student, 22','Policy officer, 39'],per2:['Founder, 29','Board member, 61','Team lead, 38','Client, 55','Student, 25','Civil servant, 46'],per3:['Starter, 34','Non-exec, 58','Colleague, 27','Supplier, 50','Master student, 24','Alderman, 51'],fee:'From € 2,500, excluding travel and accommodation. You book him directly, with no agency fee.',demoName:'Sample day',
 fam:['They barely know us','They know our name','They already work with us','They know us inside out'],
 why:['To meet each other','To learn something','Because they have to','To be inspired','To be seen'],
 str:['Growth that moves too fast','Pressure and balance','A choice to make','People and team','Money and resources'],
 B:{c:'Host opens the day',w:'Welcome by the director',o:'Presentation about our organisation',j:'Tour: getting to know us',k:'Keynote',p:'Panel',i:'Pitches',x:'Workshops',r:'Break-out sessions',n:'Networking',t:'Table conversations',l:'Lunch',q:'Coffee break',u:'Award ceremony',m:'Performance',a:'Closing words',b:'Drinks',d:'Dinner',s:'Sebastiaan: story and questions'},
 q1:'Who is in the room?',q2:'How well do they know you?',q3:'Why do they really come?',q4:'What are they up against?',q5:'Build your programme.',
 multi:'Choose everything that fits.',next:'Next →',back:'← Back',toRes:'Back to the rehearsal →',step:i=>'Step '+i+' of 5',
 start:'Start with your own day →',demo:'Play an example first',demoNote:'This was an example day.',yours:'Now your own day →',
 q5s:'Tap blocks to add them. In the day: move with ↑ ↓, tap the minutes to change the length.',std:'Start from a typical day',clear:'Clear',startAt:'Starts at',
 play:'Play the day ▶',min3:'Add at least three blocks.',name:'Event name (optional)',up:'Move up',down:'Move down',del:'Remove',len:'Change length',
 watch:'Through the eyes of your guests',plan:'Your plan',withS:'With Sebastiaan',att:'Attention in the room',
 lvl:['the room drifts off','the room is on and off','the room stays with you','the room stays wide awake'],
 sum:(a,b,d)=>a===b?'Your plan: <b>'+a+'</b>. With Sebastiaan: <b>another '+d+' points</b> on top.':'Your plan: <b>'+a+'</b>. With Sebastiaan: <b>'+b+'</b> (+'+d+' points).',
 ind:'Indicative: rules of thumb from experience with events, not a measurement.',
 ins:'What the rehearsal shows',fit:'Where Sebastiaan fits',tryit:'Try this',undo:'Undo',applied:'Applied. The day has been replayed.',
 I:{FAM:t=>['Your guests already know you.','At '+t+' you tell them what they already know. Give that time to them: let them tell each other something.'],
  TOUR:t=>['A tour to get to know you, for guests who already know you.','At '+t+' the room walks along politely. Let them show each other what they do.'],
  CHAIN:(t,m)=>['At '+t+' the room has been listening for '+m+' minutes.','After that, little sticks. Break it up with a conversation at the table.'],
  LUNCH:t=>['The first block after lunch is the heaviest of the day.','At '+t+' put something that moves first: a conversation at the table.'],
  MEET:m=>['They come to meet each other, and the programme gives them '+m+' minutes for it.','Make the meeting part of the programme.'],
  MUST:()=>['Whoever comes because they must decides in ten minutes whether it is worth it.','Open with something they do not expect.'],
  END:t=>['The day ends with listening.','What people hear last is what they take home. End with something that stays.'],
  BAL:()=>['Their struggle is pressure and balance, and the day has no breathing space.','Put a pause in the middle of the programme.'],
  OK:()=>['Your day is well balanced.','The curve stays high. His story makes the peak.']},
 say:{FAM:'"I know all this already."',TOUR:'"I have been here ten times."',CHAIN:'"When is the break?"',LUNCH:'"Just checking my mail."',MUST:'"Why am I here?"',END:'"Is it over yet?"'},
 fitTxt:(t,b)=>'At '+t+', in place of "'+b+'": twenty minutes of story, then the questions.',
 fitDay:'And the rest of the day: lunch with your key guests, and at the table at dinner.',
 send:'Email a colleague',ask:'Email Sebastiaan',img:'Save as image',cLink:'Copy link',cText:'Copy text',copied:'Copied',again:'Start again',shared:'A colleague sent you this rehearsal.',edit:'Change:',ed:['Audience','How well they know you','Why they come','Struggles','Programme'],
 ev:'our event',
 mailSubj:n=>'Rehearsal of '+n,
 mailBody:(n,r,u)=>'Hi,\n\nI ran a rehearsal of '+n+' through the eyes of our guests. This came out:\n\n'+r+'\nSee it yourself (and adjust it): '+u+'\n\nSebastiaan Hooft can be booked directly from € 2,500, with no agency fee. I think we should invite him.\n\nSebastiaan Hooft is in cc, for bookings.\n',
 askSubj:n=>'Invitation: '+n,askBody:(n,r)=>'Hello Sebastiaan,\n\nWe ran the rehearsal for '+n+'.\n\n'+r+'\nDate and place: \n\nKind regards,\n',
 progLbl:'Programme',note:'We never see your answers: everything stays in your own browser. Nothing reaches us unless you email it yourself.'
}:{
 aud:['Ondernemers en founders','Directie en bestuur','Medewerkers','Partners en klanten','Studenten','Overheid en beleid'],
 per:['Ondernemer, 44','Directeur, 52','Medewerker, 31','Partner, 47','Student, 22','Beleidsmaker, 39'],per2:['Founder, 29','Bestuurder, 61','Teamleider, 38','Klant, 55','Student, 25','Ambtenaar, 46'],per3:['Starter, 34','Commissaris, 58','Collega, 27','Leverancier, 50','Masterstudent, 24','Wethouder, 51'],fee:'Vanaf € 2.500, exclusief reis en verblijf. Je boekt hem rechtstreeks, zonder bureaufee.',demoName:'Voorbeelddag',
 fam:['Kennen ons nauwelijks','Kennen onze naam','Werken al met ons','Kennen ons door en door'],
 why:['Om elkaar te ontmoeten','Om iets te leren','Omdat het moet','Om geïnspireerd te raken','Om gezien te worden'],
 str:['Groei die te snel gaat','Druk en balans','Een keuze die gemaakt moet worden','Mensen en team','Geld en middelen'],
 B:{c:'Dagvoorzitter opent',w:'Welkom door de directeur',o:'Presentatie over onze organisatie',j:'Rondleiding: maak kennis met ons',k:'Keynote',p:'Panel',i:'Pitches',x:'Workshops',r:'Break-outsessies',n:'Netwerken',t:'Tafelgesprekken',l:'Lunch',q:'Koffiepauze',u:'Uitreiking',m:'Optreden',a:'Afsluitend woord',b:'Borrel',d:'Diner',s:'Sebastiaan: verhaal en vragen'},
 q1:'Wie zitten er in de zaal?',q2:'Hoe goed kennen ze jullie?',q3:'Waarom komen ze echt?',q4:'Waar lopen ze tegenaan?',q5:'Bouw je programma.',
 multi:'Kies alles wat klopt.',next:'Verder →',back:'← Terug',toRes:'Terug naar de repetitie →',step:i=>'Stap '+i+' van 5',
 start:'Begin met je eigen dag →',demo:'Speel eerst een voorbeeld',demoNote:'Dit was een voorbeelddag.',yours:'Nu je eigen dag →',
 q5s:'Tik blokken aan om ze toe te voegen. In de dag: verschuif met ↑ ↓, tik op de minuten om de duur te veranderen.',std:'Begin met een standaarddag',clear:'Leegmaken',startAt:'Begint om',
 play:'Speel de dag af ▶',min3:'Zet minstens drie blokken neer.',name:'Naam van het evenement (mag leeg)',up:'Omhoog',down:'Omlaag',del:'Weghalen',len:'Duur veranderen',
 watch:'Door de ogen van je gasten',plan:'Jullie plan',withS:'Met Sebastiaan',att:'Aandacht in de zaal',
 lvl:['de zaal haakt af','de zaal is wisselend bij de les','de zaal blijft goed bij de les','de zaal blijft klaarwakker'],
 sum:(a,b,d)=>a===b?'Jullie plan: <b>'+a+'</b>. Met Sebastiaan: <b>nog eens '+d+' punten</b> erbij.':'Jullie plan: <b>'+a+'</b>. Met Sebastiaan: <b>'+b+'</b> (+'+d+' punten).',
 ind:'Indicatief: vuistregels uit ervaring met evenementen, geen meting.',
 ins:'Wat de generale repetitie laat zien',fit:'Waar Sebastiaan past',tryit:'Probeer dit',undo:'Ongedaan maken',applied:'Toegepast. De dag is opnieuw afgespeeld.',
 I:{FAM:t=>['Je gasten kennen jullie al.','Om '+t+' vertel je ze wat ze al weten. Geef die tijd aan hen: laat ze elkaar iets vertellen.'],
  TOUR:t=>['Een kennismakingsreis, voor gasten die jullie al kennen.','Om '+t+' lopen ze beleefd mee. Laat ze liever elkaar laten zien wat ze doen.'],
  CHAIN:(t,m)=>['Om '+t+' heeft de zaal al '+m+' minuten geluisterd.','Daarna blijft er weinig hangen. Breek het op met een gesprek aan tafel.'],
  LUNCH:t=>['Het eerste blok na de lunch is het zwaarste van de dag.','Zet om '+t+' eerst iets wat beweegt: een gesprek aan tafel.'],
  MEET:m=>['Ze komen om elkaar te ontmoeten, en het programma geeft ze daar '+m+' minuten voor.','Maak de ontmoeting een deel van het programma.'],
  MUST:()=>['Wie komt omdat het moet, beslist in tien minuten of het de moeite waard is.','Open met iets wat ze niet verwachten.'],
  END:t=>['De dag eindigt met luisteren.','Wat men het laatst hoort, neemt men mee naar huis. Eindig met iets wat blijft.'],
  BAL:()=>['Ze worstelen met druk en balans, en de dag heeft geen ademruimte.','Zet een pauze midden in het programma.'],
  OK:()=>['Jullie dag is goed in balans.','De curve blijft hoog. Zijn verhaal maakt de piek.']},
 say:{FAM:'"Dit weet ik allemaal al."',TOUR:'"Hier ben ik al tien keer geweest."',CHAIN:'"Hoe laat is de pauze?"',LUNCH:'"Even mijn mail checken."',MUST:'"Waarom zit ik hier?"',END:'"Is het al klaar?"'},
 fitTxt:(t,b)=>'Om '+t+', op de plek van "'+b+'": twintig minuten verhaal, dan de vragen.',
 fitDay:'En de rest van de dag: de lunch met je belangrijkste gasten, en aan tafel bij het diner.',
 send:'Mail een collega',ask:'Mail Sebastiaan',img:'Bewaar als afbeelding',cLink:'Kopieer link',cText:'Kopieer tekst',copied:'Gekopieerd',again:'Opnieuw',shared:'Een collega stuurde je deze generale repetitie.',edit:'Aanpassen:',ed:['Publiek','Bekendheid','Waarom ze komen','Uitdagingen','Programma'],
 ev:'ons evenement',
 mailSubj:n=>'Generale repetitie van '+n,
 mailBody:(n,r,u)=>'Hoi,\n\nIk heb '+n+' één keer afgespeeld door de ogen van onze gasten. Dit kwam eruit:\n\n'+r+'\nBekijk het zelf (en schuif ermee): '+u+'\n\nSebastiaan Hooft is rechtstreeks te boeken vanaf € 2.500, zonder bureaufee. Ik denk dat we hem moeten uitnodigen.\n\nSebastiaan Hooft staat in de cc, voor boekingen.\n',
 askSubj:n=>'Uitnodiging: '+n,askBody:(n,r)=>'Hallo Sebastiaan,\n\nWe hebben de generale repetitie gedaan voor '+n+'.\n\n'+r+'\nDatum en plaats: \n\nMet vriendelijke groet,\n',
 progLbl:'Programma',note:'We zien je antwoorden niet: alles blijft in je eigen browser. Er gaat niets naar ons, tenzij je zelf mailt.'};
/* blocks: default minutes, attention effect, listening? */
const DUR={c:15,w:15,o:45,j:90,k:30,p:45,i:45,x:60,r:45,n:30,t:45,l:60,q:15,u:30,m:20,a:15,b:60,d:120,s:45};
const LEN=[15,20,30,45,60,90,120];
const LISTEN=new Set(['c','w','o','k','p','i','a']);
const STD=['w','o','k','p','l','x','a','b'].map(c=>({c,m:DUR[c]}));
const DEMO={a:[1,3],f:2,r:[0],s:[1],p:STD.map(b=>({...b})),t:570,n:''};
let S={a:[],f:-1,r:[],s:[],p:[],t:570,n:''},step=-1,shared=false,demo=false,ret=false,prev=null,C=null,cleared=null,fresh=-1;
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hm=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
/* the model */
function sim(prog){const R=S.r,A=S.a;let e=R.includes(2)?52:68,t=S.t,chain=0,after=false;const pts=[[t,e]],ev=[],blocks=[];
 prog.forEach((b,i)=>{const c=b.c,dur=b.m,L=LISTEN.has(c);let d=0;
  const k=dur/30; // longer blocks weigh more
  ({c:()=>d=-1,w:()=>d=-3,o:()=>{d=S.f>=2?-22:S.f===0?2:-9;if(S.f>=2)ev.push({k:'FAM',t,i})},j:()=>{d=S.f>=2?-18:6;if(S.f>=2)ev.push({k:'TOUR',t,i})},
   k:()=>d=8+(R.includes(3)?6:0),p:()=>d=-10+(R.includes(1)?4:0),i:()=>d=-4+(A.includes(0)?6:0),x:()=>d=6+(R.includes(1)?8:0),r:()=>d=6+(R.includes(1)?6:0),
   n:()=>d=8+(R.includes(0)?8:0),t:()=>d=14+(A.includes(1)?4:0),l:()=>d=12,q:()=>d=9,u:()=>d=4+(R.includes(4)?6:0),m:()=>d=12,a:()=>d=-2,
   b:()=>d=10+(R.includes(0)?6:0),d:()=>d=10,s:()=>d=18})[c]();
  if(L&&d<0)d=Math.round(d*Math.max(.7,Math.min(1.6,k)));
  if(L){chain+=dur;if(chain>90){d-=12;if(!ev.some(x=>x.k==='CHAIN'))ev.push({k:'CHAIN',t:t+dur,i,m:chain})}}else chain=0;
  if(after){if(L){d-=14;ev.push({k:'LUNCH',t,i})}else if(c!=='s')d-=4;after=false}
  if(c==='l')after=true;
  const first=prog.findIndex(x=>!'cw'.includes(x.c));if(i===first&&R.includes(2)&&L)ev.push({k:'MUST',t,i});
  const e0=e;e=Math.max(6,Math.min(96,e+d));e=Math.round(e+(62-e)*.22);blocks.push({c,lab:T.B[c],t,dur,d,e0,e});t+=dur;pts.push([t,e])});
 const real=blocks.filter(b=>!'bdl'.includes(b.c)),last=real[real.length-1];
 if(last&&LISTEN.has(last.c))ev.push({k:'END',t:last.t,i:blocks.indexOf(last)});
 if(R.includes(0)){const m=Math.round(blocks.reduce((a,b)=>a+('ntb'.includes(b.c)?b.dur:'ld'.includes(b.c)?b.dur/2:0),0));if(m<60)ev.push({k:'MEET',t:S.t,i:-1,m})}
 if(S.s.includes(1)&&t-S.t>420&&!prog.some(b=>'qt'.includes(b.c)))ev.push({k:'BAL',t:S.t,i:-1});
 const avg=Math.round(blocks.reduce((a,b)=>a+(b.e0+b.e)/2*b.dur,0)/Math.max(1,t-S.t));
 return{pts,ev,blocks,end:t,avg}}
function withSeb(prog,R){let worst=-1,lo=1e9;R.blocks.forEach((b,i)=>{if((LISTEN.has(b.c)||b.c==='j')&&b.d<lo&&!'cw'.includes(b.c)){lo=b.d;worst=i}});
 if(worst<0){const li=prog.findIndex(b=>b.c==='l');worst=li>=0&&li+1<prog.length?li+1:Math.min(1,prog.length-1)}
 const p2=prog.map(b=>({...b}));p2[worst]={c:'s',m:45};return{p2,worst}}
/* fixes the organiser can apply themselves */
const ins=(p,i,c,m)=>{p.splice(i,0,{c,m:m||DUR[c]});return p};
const FIX={FAM:(p,e)=>{p[e.i]={c:'t',m:45};return p},TOUR:(p,e)=>{p[e.i]={c:'t',m:60};return p},
 CHAIN:(p,e)=>ins(p,e.i,'t',30),LUNCH:(p,e)=>ins(p,e.i,'t',30),
 MEET:p=>{const li=p.findIndex(b=>b.c==='l');return ins(p,li>=0?li+1:p.length,'n',45)},
 MUST:p=>ins(p,p[0]&&'cw'.includes(p[0].c)?1:0,'m',20),
 END:(p,e)=>ins(p,e.i+1,'m',20),
 BAL:p=>ins(p,Math.ceil(p.length/2),'q',15)};
function evs(){const o=['FAM','TOUR','LUNCH','CHAIN','MEET','MUST','END','BAL'],seen=new Set();
 return C.R.ev.slice().sort((a,b)=>o.indexOf(a.k)-o.indexOf(b.k)).filter(e=>!seen.has(e.k)&&seen.add(e.k)).slice(0,3)}
const lvl=a=>T.lvl[a<50?0:a<64?1:a<78?2:3],r5=x=>Math.max(5,Math.round(x/5)*5);
/* rendering */
const chips=(arr,sel,multi)=>'<div class="qopts'+(multi?' multi':'')+'">'+arr.map((o,i)=>'<button type="button" class="qopt'+(sel.includes(i)?' sel':'')+'" aria-pressed="'+sel.includes(i)+'" data-i="'+i+'"><kbd class="mono">'+(i+1)+'</kbd>'+esc(o)+'</button>').join('')+'</div>';
const head=()=>'<div class="qhead mono"><span>'+T.step(step+1)+'</span>'+(ret?'<button type="button" class="qret">'+T.toRes+'</button>':step?'<button type="button" class="qback">'+T.back+'</button>':'')+'</div><div class="qbar"><i style="--p:'+(step/5)+'"></i></div>';
const nextBtn=ok=>'<div class="qacts"><button type="button" class="btn qnext"'+(ok?'':' disabled')+'>'+(ret?T.toRes:T.next)+'</button></div>';
function render(){let h='';
 if(step===-1){const s0=S;S=JSON.parse(JSON.stringify(DEMO));const tz=curve().svg.replace(/<ol class="says">.*$/,'').replace('<svg class="gr"','<svg class="gr done"').replace(/class="mk"/g,'class="mk on"');S=s0;
  h='<div class="qintro"><button type="button" class="btn qdemo">'+T.demo+' ▶</button><button type="button" class="btn ghost qbegin">'+T.start+'</button></div><button type="button" class="qtease qdemo" aria-hidden="true" tabindex="-1">'+tz+'</button>'}
 else if(step===0)h=head()+'<h3 class="qq">'+T.q1+'</h3><p class="qsub mono">'+T.multi+'</p>'+chips(T.aud,S.a,1)+nextBtn(S.a.length);
 else if(step===1)h=head()+'<h3 class="qq">'+T.q2+'</h3>'+chips(T.fam,[S.f],0)+(ret?nextBtn(1):'');
 else if(step===2)h=head()+'<h3 class="qq">'+T.q3+'</h3><p class="qsub mono">'+T.multi+'</p>'+chips(T.why,S.r,1)+nextBtn(S.r.length);
 else if(step===3)h=head()+'<h3 class="qq">'+T.q4+'</h3><p class="qsub mono">'+T.multi+'</p>'+chips(T.str,S.s,1)+nextBtn(S.s.length);
 else if(step===4)h=builder();
 else h=result();
 box.innerHTML=h;wire();try{if(!demo&&!shared&&step>=0)sessionStorage.setItem('gr',JSON.stringify({S,step:Math.min(step,4)}))}catch(e){}}
function builder(){let t=S.t,opts='';for(let m=420;m<=1200;m+=30)opts+='<option value="'+m+'"'+(m===S.t?' selected':'')+'>'+hm(m)+'</option>';
 const day='<div class="dayl"><label class="mono dstart">'+T.startAt+' <select class="qstart">'+opts+'</select></label><ol>'+S.p.map((b,i)=>{const r='<li class="drow k-'+b.c+(i===fresh?' new':'')+'"><b class="mono">'+hm(t)+'</b><span class="dlab">'+esc(T.B[b.c])+'</span><select class="dlen mono" data-i="'+i+'" aria-label="'+T.len+'">'+LEN.map(v=>'<option value="'+v+'"'+(v===b.m?' selected':'')+'>'+v+'′</option>').join('')+'</select><button type="button" class="dmv" data-i="'+i+'" data-d="-1" aria-label="'+T.up+'"'+(i?'':' disabled')+'>↑</button><button type="button" class="dmv" data-i="'+i+'" data-d="1" aria-label="'+T.down+'"'+(i<S.p.length-1?'':' disabled')+'>↓</button><button type="button" class="ddel" data-i="'+i+'" aria-label="'+T.del+'">×</button></li>';t+=b.m;return r}).join('')+'</ol>'+
  (S.p.length?'<p class="mono dend">'+hm(t)+'</p>':'<button type="button" class="qstd">'+T.std+'</button>')+'</div>';
 const pal='<div class="pal">'+Object.keys(T.B).filter(c=>c!=='s').map(c=>'<button type="button" class="blk" data-c="'+c+'">+ '+esc(T.B[c])+' <span class="mono">'+DUR[c]+'′</span></button>').join('')+'</div>';
 return head()+'<h3 class="qq">'+T.q5+'</h3><p class="qsub mono">'+T.q5s+'</p><div class="pb">'+day+pal+'</div>'+
 '<label class="qnl mono" for="qn">'+T.name+'</label><input id="qn" class="qni" maxlength="60" autocomplete="off" value="'+esc(S.n)+'">'+
 '<div class="qacts playbar"><button type="button" class="btn qplay"'+(S.p.length<3?' disabled':'')+'>'+T.play+'</button>'+(S.p.length?'<button type="button" class="qclear">'+T.clear+'</button>':cleared?'<button type="button" class="qunclear">'+T.undo+'</button>':'')+'<span class="mono qmin">'+(S.p.length<3?T.min3:'')+'</span></div><p class="qnote mono">'+T.note+'</p>'}
function curve(){const R=sim(S.p),W2=withSeb(S.p,R),R2=sim(W2.p2),end=Math.max(R.end,R2.end),X=m=>40+(m-S.t)/(end-S.t)*720,Y=e=>262-Math.max(0,e-30)*3.5;
 const path=pts=>pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(' ');
 const hours=[];for(let h=Math.ceil(S.t/60)*60;h<=end;h+=60)hours.push(h);const every=hours.length>(matchMedia('(max-width:700px)').matches?5:9)?2:1;
 const ME=R.ev.filter(e=>e.i>=0&&T.say[e.k]).slice(0,3),aud=S.a.length?S.a:[0];
 const dd=b=>((b.t+b.dur/2-S.t)/(end-S.t)).toFixed(3);
 const marks=ME.map((e,j)=>{const b=R.blocks[e.i],x=X(b.t+b.dur/2),y=Y((b.e0+b.e)/2);return '<g class="mk" style="--d:'+dd(b)+'"><circle cx="'+x+'" cy="'+y+'" r="13"/><text x="'+x+'" y="'+(y+5)+'">'+(j+1)+'</text></g>'}).join('');
 const says='<ol class="says">'+ME.map((e,j)=>{const b=R.blocks[e.i];return '<li class="mk" style="--d:'+dd(b)+'"><b class="mono">'+(j+1)+'</b><span><span class="mono">'+hm(b.t+Math.round(b.dur/10)*5)+'</span> '+esc([T.per,T.per2,T.per3][Math.floor(j/aud.length)%3][aud[j%aud.length]])+': <i>'+esc(T.say[e.k])+'</i></span></li>'}).join('')+'</ol>';
 return{R,R2,W2,svg:'<svg class="gr" viewBox="0 0 800 300" role="img" aria-label="'+T.att+'"><g class="grid">'+hours.map((h,i)=>'<line x1="'+X(h)+'" x2="'+X(h)+'" y1="20" y2="272"/>'+(i%every?'':'<text x="'+X(h)+'" y="292">'+hm(h)+'</text>')).join('')+'</g>'+
  '<text class="yl" x="40" y="14">'+T.att+'</text><path class="c1" pathLength="1" d="'+path(R.pts)+'"/><path class="c2" pathLength="1" d="'+path(R2.pts)+'"/>'+marks+'</svg>'+says}}
function fitLine(){const b=C.R.blocks[C.W2.worst];return T.fitTxt(hm(b.t),b.lab)}
function insightsTxt(){const E=evs();return E.length?E.map(e=>T.I[e.k](hm(e.t),e.m)):[T.I.OK()]}
function summary(){const d=r5(C.R2.avg-C.R.avg);return T.progLbl+' ('+hm(S.t)+'): '+S.p.map(b=>T.B[b.c]+' '+b.m+'′').join(' → ')+'\n\n'+insightsTxt().map(x=>'· '+x[0]+' '+x[1]).join('\n')+'\n\n'+T.fit+': '+fitLine()+'\n'+T.sum(lvl(C.R.avg),lvl(C.R2.avg),d).replace(/<\/?b>/g,'')+'\n'}
function result(){C=curve();const n=demo?T.demoName:S.n||T.ev,u=link(),E=evs(),d=r5(C.R2.avg-C.R.avg);
 return (shared?'<p class="qshared mono">'+T.shared+'</p>':'')+(demo?'<div class="qdemobar"><span class="mono">'+T.demoNote+'</span><button type="button" class="btn qyours">'+T.yours+'</button></div>':'')+
 (prev?'<p class="qapplied mono" role="status">'+T.applied+' <button type="button" class="qundo">'+T.undo+'</button></p>':'')+
 '<div class="rehe"><header class="mono"><span>'+T.watch+'</span><span class="clk" id="rclk">'+hm(S.t)+'</span></header>'+
 '<h3 class="qq">'+esc(S.n||(EN?'Your event':'Jouw evenement'))+'</h3><div class="leg mono"><span class="l1">'+T.plan+'</span><span class="l2">'+T.withS+'</span></div>'+C.svg+
 '<p class="avg">'+T.sum(lvl(C.R.avg),lvl(C.R2.avg),d)+'</p><p class="mono ind">'+T.ind+'</p></div>'+
 '<div class="rout"><div><h4 class="mono">'+T.ins+'</h4><ol class="insl">'+(E.length?E.map((e,j)=>{const x=T.I[e.k](hm(e.t),e.m);return '<li><b>'+esc(x[0])+'</b> '+esc(x[1])+(FIX[e.k]?' <button type="button" class="qfix" data-j="'+j+'">'+T.tryit+' →</button>':'')+'</li>'}).join(''):'<li><b>'+esc(T.I.OK()[0])+'</b> '+esc(T.I.OK()[1])+'</li>')+'</ol></div>'+
 '<div class="rfit"><h4 class="mono">'+T.fit+'</h4><p>'+esc(fitLine())+'</p><p>'+T.fitDay+'</p></div></div>'+
 (demo?'':'<p class="qedit mono">'+T.edit+' '+T.ed.map((x,i)=>'<button type="button" class="qed" data-s="'+i+'">'+x+'</button>').join('')+'</p>')+
 '<div class="qacts"><a class="btn" href="mailto:?cc=info@apkvoorondernemers.nl&subject='+encodeURIComponent(T.mailSubj(n))+'&body='+encodeURIComponent(T.mailBody(n,mailSum(),u))+'">'+T.send+'</a>'+
 '<a class="btn ghost" href="mailto:info@apkvoorondernemers.nl?subject='+encodeURIComponent(T.askSubj(n))+'&body='+encodeURIComponent(T.askBody(n,mailSum()))+'">'+T.ask+'</a>'+
 '<button type="button" class="qcl" data-w="l">'+T.cLink+'</button><button type="button" class="qcl" data-w="t">'+T.cText+'</button><button type="button" class="qimg">'+T.img+'</button><button type="button" class="qagain">'+T.again+'</button></div><p class="mono qfee">'+T.fee+'</p>'}
function mailSum(){const r=summary();return encodeURIComponent(r).length<1200?r:T.sum(lvl(C.R.avg),lvl(C.R2.avg),r5(C.R2.avg-C.R.avg)).replace(/<\/?b>/g,'')+'\n'+insightsTxt().map(x=>'· '+x[0]).join('\n')+'\n'}
function wire(){const q=s=>box.querySelector(s),qa=s=>box.querySelectorAll(s),go=(s,f)=>()=>{if(f)f();step=s;render();focusQ()};
 q('.qbegin')&&(q('.qbegin').onclick=go(0));
 qa('.qdemo').forEach(b=>b.onclick=()=>{S=JSON.parse(JSON.stringify(DEMO));demo=true;toResult()});
 q('.qyours')&&(q('.qyours').onclick=go(0,()=>{S={a:[],f:-1,r:[],s:[],p:[],t:570,n:''};demo=false;prev=null;history.replaceState(null,'',location.pathname)}));
 q('.qback')&&(q('.qback').onclick=go(step-1));
 q('.qret')&&(q('.qret').onclick=()=>{if(S.p.length>=3)toResult()});
 q('.qnext')&&(q('.qnext').onclick=()=>{ret&&S.p.length>=3?toResult():go(step+1)()});
 qa('.qopt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,key=['a','f','r','s'][step];
  if(key==='f'){S.f=i;b.classList.add('sel');setTimeout(()=>{ret&&S.p.length>=3?toResult():go(2)()},220);return}
  const a=S[key],k=a.indexOf(i);k<0?a.push(i):a.splice(k,1);b.classList.toggle('sel');b.setAttribute('aria-pressed',k<0);q('.qnext').disabled=!a.length});
 const keepName=()=>{const n=q('#qn');if(n)S.n=n.value.slice(0,60)};
 const re=f=>()=>{keepName();f();render()};
 qa('.blk').forEach(b=>b.onclick=()=>{keepName();if(S.p.length>=16)return;const c=b.dataset.c,END='abd';let k=S.p.length;if(!END.includes(c))while(k>0&&END.includes(S.p[k-1].c))k--;S.p.splice(k,0,{c,m:DUR[c]});cleared=null;fresh=k;render();fresh=-1;const r=box.querySelector('.drow.new');if(r&&matchMedia('(max-width:900px)').matches)r.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'})});
 qa('.ddel').forEach(b=>b.onclick=re(()=>S.p.splice(+b.dataset.i,1)));
 qa('.dmv').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=i+ +b.dataset.d;keepName();[S.p[i],S.p[j]]=[S.p[j],S.p[i]];render();const f=box.querySelectorAll('.dmv[data-i="'+j+'"]')[b.dataset.d<0?0:1];f&&!f.disabled&&f.focus()});
 qa('.dlen').forEach(b=>b.onchange=()=>{const i=+b.dataset.i;keepName();S.p[i].m=+b.value;render();box.querySelector('.dlen[data-i="'+i+'"]').focus()});
 q('.qstart')&&(q('.qstart').onchange=e=>{keepName();S.t=+e.target.value;render();box.querySelector('.qstart').focus()});
 q('.qstd')&&(q('.qstd').onclick=re(()=>S.p=STD.map(b=>({...b}))));
 q('.qclear')&&(q('.qclear').onclick=re(()=>{cleared=S.p;S.p=[]}));q('.qunclear')&&(q('.qunclear').onclick=re(()=>{S.p=cleared;cleared=null}));
 q('#qn')&&(q('#qn').oninput=e=>S.n=e.target.value.slice(0,60));
 q('.qplay')&&(q('.qplay').onclick=()=>{keepName();S.n=S.n.trim();prev=null;toResult()});
 qa('.qfix').forEach(b=>b.onclick=()=>{const e=evs()[+b.dataset.j];prev=JSON.parse(JSON.stringify(S.p));S.p=FIX[e.k](S.p.map(x=>({...x})),e);toResult()});
 q('.qundo')&&(q('.qundo').onclick=()=>{S.p=prev;prev=null;toResult()});
 qa('.qed').forEach(b=>b.onclick=()=>{ret=true;prev=null;step=+b.dataset.s;render();focusQ()});
 qa('.qcl').forEach(b=>b.onclick=()=>{const v=b.dataset.w==='l'?link():summary()+'\n'+link();(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>{b.textContent=T.copied}).catch(()=>{prompt('',v)})});
 q('.qagain')&&(q('.qagain').onclick=go(4,()=>{shared=false;demo=false;prev=null;history.replaceState(null,'',location.pathname)}));
 q('.qimg')&&(q('.qimg').onclick=png)}
function toResult(){ret=false;step=5;if(!demo)history.replaceState(null,'',location.pathname+'#gr='+enc()+(S.n?'&n='+encodeURIComponent(S.n):''));render();play();focusQ()}
function play(){const g=box.querySelector('.gr'),clk=box.querySelector('#rclk'),rh=box.querySelector('.rehe');if(!g)return;
 if(RM){g.classList.add('done');rh.classList.add('done');return}
 const end=Math.max(C.R.end,C.R2.end),t0=performance.now(),D1=3400,c1=g.querySelector('.c1'),mk=[...box.querySelectorAll('.mk')];c1.style.strokeDasharray='1 1';
 const tick=now=>{const p=Math.min(1,(now-t0)/D1);clk.textContent=hm(Math.round((S.t+(end-S.t)*p)/5)*5);c1.style.strokeDashoffset=1-p;mk.forEach(m=>m.classList.toggle('on',p>=+m.style.getPropertyValue('--d')));
  if(p<1)requestAnimationFrame(tick);else{c1.style.strokeDasharray='';c1.style.strokeDashoffset='';g.classList.add('done');rh.classList.add('done')}};requestAnimationFrame(tick)}
const enc=()=>[S.a.join(''),S.f,S.r.join(''),S.s.join(''),S.t,S.p.map(b=>b.c+(b.m!==DUR[b.c]?b.m:'')).join('-')].join('.');
const link=()=>SITE+'#gr='+enc()+(S.n?'&n='+encodeURIComponent(S.n):'');
function focusQ(){const h=box.querySelector('.qq');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}const r=box.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)box.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}
document.addEventListener('keydown',e=>{if(step<0||step>3||e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||''))return;const r=box.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const b=box.querySelectorAll('.qopt')[+e.key-1];if(b){e.preventDefault();b.click()}else if(e.key==='Enter'){const n=box.querySelector('.qnext');if(n&&!n.disabled){e.preventDefault();n.click()}}});
function png(){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),P=80,cs=getComputedStyle(document.documentElement),BL=cs.getPropertyValue('--blue').trim()||'#71C7F1';
 const wrap=(t,f,lh,y)=>{x.font=f;let l='';for(const w of t.split(' ')){const tt=l?l+' '+w:w;if(x.measureText(tt).width>W-2*P&&l){x.fillText(l,P,y);y+=lh;l=w}else l=tt}x.fillText(l,P,y);return y+lh};
 x.fillStyle=BL;x.fillRect(0,0,W,H);x.fillStyle='#fff';x.fillRect(40,40,W-80,H-80);x.fillStyle='#0B0B0C';x.fillRect(40,40,W-80,70);
 x.fillStyle='#fff';x.font='500 24px "JetBrains Mono",monospace';x.fillText(T.watch.toUpperCase(),P,84);
 x.fillStyle='#0B0B0C';let y=wrap(demo?T.demoName:S.n||(EN?'Your event':'Jouw evenement'),'800 64px Inter,sans-serif',70,200);
 const gx=P,gy=y+10,gw=W-2*P,gh=380,end=Math.max(C.R.end,C.R2.end),X=m=>gx+(m-S.t)/(end-S.t)*gw,Y=e=>gy+gh-Math.max(0,e-20)/80*gh;
 x.strokeStyle='#E2E2E4';x.lineWidth=2;x.strokeRect(gx,gy,gw,gh);
 const line=(pts,col,w,dash)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(X(p[0]),Y(p[1])):x.moveTo(X(p[0]),Y(p[1])));x.strokeStyle=col;x.lineWidth=w;x.setLineDash(dash||[]);x.stroke();x.setLineDash([])};
 line(C.R.pts,'#9A9AA0',5,[14,10]);line(C.R2.pts,BL,8);
 x.font='500 20px "JetBrains Mono",monospace';x.fillStyle='#5C5C60';x.fillText(hm(S.t),gx,gy+gh+30);x.textAlign='right';x.fillText(hm(end),gx+gw,gy+gh+30);x.textAlign='left';
 y=gy+gh+80;x.fillStyle='#0B0B0C';y=wrap(T.sum(lvl(C.R.avg),lvl(C.R2.avg),r5(C.R2.avg-C.R.avg)).replace(/<\/?b>/g,''),'700 30px Inter,sans-serif',40,y)+12;
 for(const i of insightsTxt().slice(0,3)){if(y>H-200)break;x.fillStyle='#0B0B0C';y=wrap(i[0],'700 28px Inter,sans-serif',38,y);x.fillStyle='#3D3D40';y=wrap(i[1],'400 24px Inter,sans-serif',34,y)+12}
 x.fillStyle='#0B0B0C';x.font='600 26px "JetBrains Mono",monospace';x.fillText('Sebastiaan Hooft · apkvoorondernemers.nl',P,H-90);
 c.toBlob(b=>{const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download=(EN?'rehearsal':'generale-repetitie')+'-sebastiaan-hooft.png';document.body.append(l);l.click();setTimeout(()=>{URL.revokeObjectURL(l.href);l.remove()},500)},'image/png')}
const m=location.hash.match(/gr=([0-5]*)\.([0-3])\.([0-4]*)\.([0-4]*)\.(\d{3,4})\.([a-z0-9-]{1,120})(?:&n=([^&]*))?/);
if(m){const p=m[6].split('-').map(x=>({c:x[0],m:+x.slice(1)||DUR[x[0]]})).filter(b=>b.c in DUR&&b.c!=='s'&&LEN.includes(b.m)).slice(0,16);
 if(p.length>=3){S={a:[...m[1]].map(Number),f:+m[2],r:[...m[3]].map(Number),s:[...m[4]].map(Number),t:Math.min(1200,Math.max(420,+m[5])),p,n:''};try{S.n=decodeURIComponent(m[7]||'').slice(0,60)}catch(e){}
  shared=true;step=5;render();setTimeout(()=>{box.closest('section').scrollIntoView();play()},60);return}}
try{const g=JSON.parse(sessionStorage.getItem('gr')||'null');if(g&&g.S&&Array.isArray(g.S.p)&&g.step>=0&&g.step<=4){S=g.S;step=g.step}}catch(e){}
render()})();
/* De APK: ten questions from the book. Each answer lights a lamp on a dashboard (the five facets
   of the book); the result names the chapter to read first. Browser only; a shared link carries
   the answers in the #hash. */
(()=>{const box=document.getElementById('akgame');if(!box)return;
const EN=(document.documentElement.lang||'nl').startsWith('en'),SITE='https://www.apkvoorondernemers.nl'+(EN?'/en/check-up/':'/apk-test/'),
 SEC=EN?'#check-up':'#apk',BOOK=EN?'https://www.amazon.com/dp/1544501366':'https://www.atlascontact.nl/boek/apk-voor-ondernemers/';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* q: [question, [[option, score 0-3]...], facet]  facets: I idea, T team, P planning, R resources, H health; '' = pyramid */
const T=EN?{
 F:{I:'Idea',T:'Team',P:'Planning',R:'Resources',H:'Health'},
 Q:[['What do you have right now?',[['An idea I think about a lot',0],['A business that sells, and I still do much of it myself',1],['A business that runs when I am away for a week',2]],''],
  ['Who knows what you are working on?',[['Anyone who wants to hear it',3],['My team and a few mentors',2],['A couple of confidants',1],['Nobody, until it is finished',0]],'I'],
  ['Tomorrow you are away for a month. What happens?',[['It simply carries on',3],['It carries on, with a few phone calls',2],['A lot comes to a halt',1],['A month away? That is not possible',0]],'T'],
  ['How many people could you call this week with one difficult question?',[['More than five',3],['Two or three',2],['One',1],['I prefer to solve it myself',0]],'T'],
  ['How did your last good hire come in?',[['We first worked on something together',3],['Through someone in my network',2],['CV, interview, contract',1],['A friend, family, or the cheapest option',0]],'T'],
  ['Can you tell in one minute where you come from, where you are and where you are going?',[['Yes, and my team tells the same story',3],['Yes, though my team would tell it differently',2],['The first part, yes',1],['I have not got round to that yet',0]],'P'],
  ['How does your working day start?',[['With the three things that must move forward today',3],['With a quick look at the week',2],['With the inbox',1],['With the first fire to put out',0]],'P'],
  ['Do you know what you are missing to take the next step?',[['Yes, on paper, with a plan to get it',3],['Yes, the plan is still to come',2],['Mostly money, I think',1],['I have not thought about it yet',0]],'R'],
  ['How many hours do you work in a normal week?',[['Fewer than 45',3],['45 to 55',2],['55 to 70',1],['I stopped counting',0]],'H'],
  ['You are the CEO of your own life. What mark do you give yourself this year?',[['8 out of 10 or higher',3],['7 out of 10',2],['6 out of 10',1],['Lower than 6',0]],'H']],
 st:['In order','Advice','Needs attention'],off:'Not checked yet',
 layer:['The base: the dreamers. This is where ideas are born. The pitfall: believing the idea is everything.','The middle: a real business, and you still do a lot yourself. Here it is about your team and the right DNA.','The top: a business that runs sustainably. The pitfall here: believing you have to wear yourself out for it.'],
 lay:['Idea','Business','Sustainable'],pyr:'The Entrepreneur\'s Pyramid',
 ch:{I:['Chapter: Idea','An idea alone is never enough. The book shows why you should share it, and how to gather the right people around it.'],
  T:['Chapter: Team','First mentors, then professionals, then employees. How to ask a mentor for fifteen minutes, why revenue per employee matters, and why hiring is like dating.'],
  P:['Chapter: Planning','A time line instead of a business plan: where you come from, where you are, where you are going. Strategic twice a year, tactical every month, operational every day.'],
  R:['Chapter: Resources','The difference between dreamers and doers: knowing what you are missing, and a plan to get it.'],
  H:['Chapter: Health','The book calls health the most important facet. Start with what keeps you healthy and happy, and fit your business goals into that.']},
 allok:['All lights green.','The five facets shift with every phase of a business. The book helps you keep it this way.'],
 stamp:['Approved','Approved with advice','To the workshop'],rep:'Inspection report',readFirst:'Read first',also:'Then',
 q:i=>'Question '+i+' of 10',back:'← Back',start:'Start the check-up →',again:'Again',copy:'Copy link',copied:'Copied',send:'Email a colleague',order:'Order the book ↗',
 shared:'A colleague sent you this check-up.',sh2:'Shared report',li:'Share on LinkedIn',yours:'Do your own check-up →',
 guests:'For your guests: the organiser orders the book from the publisher, and Sebastiaan signs it on the day.',
 p1k:'For yourself',p1h:'The whole workshop, in one book.',p1t:'Every light on your dashboard has its own chapter in Redesign. Print, e-book and audiobook.',
 p2k:'For your event',p2h:'Let your guests do this check-up.',p2t:'Sebastiaan tells the story behind the book, every guest takes home a signed copy, and the conversation carries on over lunch and dinner.',
 invite:'Invite Sebastiaan',fee:'From € 2,500, excluding travel and accommodation. You book him directly, with no agency fee. Books for guests through the publisher.',
 invSubj:'Invitation: the book and the story at our event',invBody:r=>'Hello Sebastiaan,\n\nI did the check-up from Redesign. My dashboard:\n\n'+r+'\nWe would like the book and your story at our event.\n\nEvent: \nDate and place: \nNumber of guests: \n\nKind regards,\n',
 mailSubj:'An idea for our event: Redesign',
 mailBody:(r,u)=>'Hi,\n\nI did the check-up from Redesign by Sebastiaan Hooft. My dashboard:\n\n'+r+'\nDo your own, ten questions: '+u+'\n\nAn idea for our event: let our guests do this check-up, invite Sebastiaan to tell the story behind the book, and give every guest a signed copy. He can be booked directly from € 2,500, with no agency fee.\n\nSebastiaan Hooft is in cc, for bookings.\n',
 note:'We never see your answers: everything stays in your own browser. Nothing reaches us unless you email it yourself.'
}:{
 F:{I:'Idee',T:'Team',P:'Planning',R:'Middelen',H:'Gezondheid'},
 Q:[['Wat heb je op dit moment?',[['Een idee waar ik veel over nadenk',0],['Een bedrijf dat verkoopt, en ik doe nog veel zelf',1],['Een bedrijf dat draait als ik een week weg ben',2]],''],
  ['Wie weet waar je mee bezig bent?',[['Iedereen die het wil horen',3],['Mijn team en een paar mentoren',2],['Een paar vertrouwelingen',1],['Niemand, tot het af is',0]],'I'],
  ['Je bent morgen een maand weg. Wat gebeurt er?',[['Het loopt gewoon door',3],['Het loopt, met wat telefoontjes',2],['Veel ligt stil',1],['Een maand weg? Dat kan niet',0]],'T'],
  ['Hoeveel mensen kun je deze week bellen met één lastige vraag?',[['Meer dan vijf',3],['Twee of drie',2],['Eén',1],['Ik los het liever zelf op',0]],'T'],
  ['Hoe kwam je laatste goede kracht binnen?',[['We werkten eerst samen aan iets',3],['Via iemand uit mijn netwerk',2],['Cv, gesprek, contract',1],['Een vriend, familie of de goedkoopste optie',0]],'T'],
  ['Kun je in één minuut vertellen waar je vandaan komt, waar je staat en waar je heen gaat?',[['Ja, en mijn team vertelt hetzelfde verhaal',3],['Ja, al zou mijn team het anders vertellen',2],['Het eerste deel wel',1],['Daar ben ik nog niet aan toegekomen',0]],'P'],
  ['Hoe begint je werkdag?',[['Met de drie dingen die vandaag vooruit moeten',3],['Met een korte blik op de week',2],['Met de inbox',1],['Met het eerste brandje',0]],'P'],
  ['Weet je wat je mist om de volgende stap te zetten?',[['Ja, op papier, met een plan om het te krijgen',3],['Ja, het plan komt nog',2],['Vooral geld, denk ik',1],['Daar heb ik nog niet bij stilgestaan',0]],'R'],
  ['Hoeveel uur werk je in een gewone week?',[['Minder dan 45',3],['45 tot 55',2],['55 tot 70',1],['Ik tel het niet meer',0]],'H'],
  ['Je bent de CEO van je eigen leven. Welk cijfer geef je jezelf dit jaar?',[['8 of hoger',3],['7',2],['6',1],['Een onvoldoende',0]],'H']],
 st:['In orde','Advies','Aandacht nodig'],off:'Nog niet gekeurd',
 layer:['De basis: de dromers. Hier ontstaan ideeën. De valkuil: denken dat het idee alles is.','Het midden: een echt bedrijf, en je doet nog veel zelf. Hier gaat het om je team en het juiste DNA.','De top: een bedrijf dat duurzaam draait. De valkuil hier: denken dat je jezelf ervoor moet uitputten.'],
 lay:['Idee','Bedrijf','Duurzaam'],pyr:'De piramide van de ondernemer',
 ch:{I:['Hoofdstuk Idee','Een idee alleen is nooit genoeg. Het boek laat zien waarom je het juist deelt, en hoe je de juiste mensen eromheen verzamelt.'],
  T:['Hoofdstuk Team','Eerst mentoren, dan professionals, dan medewerkers. Hoe je een mentor om een kwartier vraagt, waarom omzet per medewerker telt, en waarom aannemen op daten lijkt.'],
  P:['Hoofdstuk Planning','Een tijdlijn in plaats van een ondernemingsplan: waar je vandaan komt, waar je staat, waar je heen gaat. Strategisch twee keer per jaar, tactisch per maand, operationeel per dag.'],
  R:['Hoofdstuk Middelen','Het verschil tussen dromers en doeners: weten wat je mist, en een plan om het te krijgen.'],
  H:['Hoofdstuk Gezondheid','Het boek noemt gezondheid het belangrijkste facet. Begin bij wat je gezond en gelukkig houdt, en pas je zakelijke doelen daarin.']},
 allok:['Alle lampjes groen.','De vijf facetten verschuiven met elke fase van een bedrijf. Het boek helpt je om het zo te houden.'],
 stamp:['Goedgekeurd','Goedgekeurd met advies','Naar de werkplaats'],rep:'Keuringsrapport',readFirst:'Lees eerst',also:'Daarna',
 q:i=>'Vraag '+i+' van 10',back:'← Terug',start:'Start de APK →',again:'Opnieuw',copy:'Kopieer link',copied:'Gekopieerd',send:'Mail een collega',order:'Bestel het boek ↗',
 shared:'Een collega stuurde je deze APK.',sh2:'Gedeeld rapport',li:'Deel op LinkedIn',yours:'Doe je eigen APK →',
 guests:'Voor je gasten: de organisatie bestelt het boek bij de uitgever, en Sebastiaan signeert het op de dag zelf.',
 p1k:'Voor jezelf',p1h:'De hele werkplaats, in één boek.',p1t:'Elk lampje op je dashboard heeft een eigen hoofdstuk in APK voor ondernemers.',
 p2k:'Voor je evenement',p2h:'Laat je gasten deze APK doen.',p2t:'Sebastiaan vertelt het verhaal achter het boek, iedere gast gaat naar huis met een gesigneerd exemplaar, en het gesprek gaat verder aan de lunch en het diner.',
 invite:'Nodig Sebastiaan uit',fee:'Vanaf € 2.500, exclusief reis en verblijf. Je boekt hem rechtstreeks, zonder bureaufee. Boeken voor gasten via de uitgever.',
 invSubj:'Uitnodiging: het boek en het verhaal op ons evenement',invBody:r=>'Hallo Sebastiaan,\n\nIk deed de APK uit APK voor ondernemers. Mijn dashboard:\n\n'+r+'\nWe willen het boek en jouw verhaal graag op ons evenement.\n\nEvenement: \nDatum en plaats: \nAantal gasten: \n\nMet vriendelijke groet,\n',
 mailSubj:'Idee voor ons evenement: APK voor ondernemers',
 mailBody:(r,u)=>'Hoi,\n\nIk deed de APK uit het boek APK voor ondernemers van Sebastiaan Hooft. Mijn dashboard:\n\n'+r+'\nDoe hem zelf, tien vragen: '+u+'\n\nIdee voor ons evenement: laat onze gasten deze APK doen, nodig Sebastiaan uit om het verhaal achter het boek te vertellen, en geef iedere gast een gesigneerd exemplaar. Hij is rechtstreeks te boeken vanaf € 2.500, zonder bureaufee.\n\nSebastiaan Hooft staat in de cc, voor boekingen.\n',
 note:'We zien je antwoorden niet: alles blijft in je eigen browser. Er gaat niets naar ons, tenzij je zelf mailt.'};
const FK=['I','T','P','R','H'],esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let A=[],step=-1,shared=false;
const score=()=>{const s={},n={};FK.forEach(k=>{s[k]=0;n[k]=0});A.forEach((a,i)=>{const q=T.Q[i],f=q[2];if(f&&a!=null){s[f]+=q[1][a][1];n[f]++}});
 const o={};FK.forEach(k=>o[k]=n[k]?s[k]/n[k]:null);return o};
const lv=v=>v==null?-1:v>=2?0:v>=1?1:2;
const layer=()=>{if(A[0]==null)return -1;const l=T.Q[0][1][A[0]][1],s=score();return l===1&&s.T>=2.5&&s.P>=2.5?2:l};
function dash(big){const s=score(),L=layer();
 return '<div class="akd'+(big?' big':'')+'" aria-live="polite"><div class="akl">'+FK.map(k=>{const v=lv(s[k]);return '<div class="lamp l'+v+'"><i aria-hidden="true"></i><b>'+T.F[k]+'</b><span class="mono">'+(v<0?T.off:T.st[v])+'</span></div>'}).join('')+'</div>'+
 '<div class="akp"><svg viewBox="0 0 240 150" role="img" aria-label="'+T.pyr+'">'+[0,1,2].map(i=>{const yb=140-i*42,yt=yb-40,w=y=>Math.max(0,(y-14)/126*110),P=(x,y)=>x.toFixed(1)+','+y;
  const pts=[P(120-w(yt),yt),P(120+w(yt),yt),P(120+w(yb),yb),P(120-w(yb),yb)].join(' ');
  return '<polygon class="'+(i===L?'on':'')+'" points="'+pts+'"/><text x="120" y="'+(yb-(i===2?9:15))+'">'+T.lay[i]+'</text>'}).join('')+'</svg><span class="mono">'+T.pyr+'</span></div></div>'}
function render(){let h;
 if(step<0)h='<div class="akgrid"><div><p class="akintro">'+(EN?'Five facets, one pyramid. Takes two minutes.':'Vijf facetten, één piramide. Duurt twee minuten.')+'</p><div class="qacts"><button type="button" class="btn akgo">'+T.start+'</button></div><p class="qnote mono">'+T.note+'</p></div>'+dash()+'</div>';
 else if(step<10){const q=T.Q[step];h='<div class="akgrid"><div><div class="qhead mono"><span>'+T.q(step+1)+'</span>'+(step?'<button type="button" class="qback akback">'+T.back+'</button>':'')+'</div><div class="qbar"><i style="--p:'+(step/10)+'"></i></div>'+
  '<h3 class="qq" tabindex="-1">'+esc(q[0])+'</h3><div class="qopts akopts">'+q[1].map((o,i)=>'<button type="button" class="qopt'+(A[step]===i?' sel':'')+'" data-i="'+i+'"><kbd class="mono">'+(i+1)+'</kbd>'+esc(o[0])+'</button>').join('')+'</div></div>'+dash()+'</div>'}
 else h=result();
 box.innerHTML=h;wire()}
function order(){const s=score();return FK.filter(k=>lv(s[k])>0).sort((a,b)=>s[a]-s[b]||(a==='H'?-1:b==='H'?1:0))}
function summary(){const s=score();return FK.map(k=>T.F[k]+': '+T.st[lv(s[k])]).join('\n')+'\n'+(order().length?T.readFirst+': '+T.ch[order()[0]][0]+'\n':'')}
const link=()=>SITE+'#apk='+A.join('');
function result(){const s=score(),O=order(),worst=Math.max(...FK.map(k=>lv(s[k]))),L=layer(),
 first=O[0],rest=O.slice(1);
 if(!shared){try{sessionStorage.setItem('apkr',JSON.stringify({o:O,w:worst}))}catch(e){}}
 return (shared?'<div class="qdemobar"><span class="mono">'+T.shared+'</span><button type="button" class="btn akmine">'+T.yours+'</button></div>':'')+
 '<div class="akres"><div class="akrep"><div class="akhd mono"><span>'+T.rep+'</span><span>'+(shared?T.sh2:new Date().toLocaleDateString(EN?'en-GB':'nl-NL',{day:'numeric',month:'long',year:'numeric'}))+'</span></div>'+
 '<p class="stamp s'+worst+'"><span>'+T.stamp[worst]+'</span></p>'+dash(1)+(L>=0?'<p class="aklay">'+esc(T.layer[L])+'</p>':'')+'</div>'+
 '<div class="akadv">'+(first?'<h4 class="mono">'+T.readFirst+'</h4><div class="akch"><b>'+T.ch[first][0]+'</b><p>'+T.ch[first][1]+'</p></div>'+
 (rest.length?'<h4 class="mono">'+T.also+'</h4>'+rest.slice(0,2).map(k=>'<div class="akch sm"><b>'+T.ch[k][0]+'</b><p>'+T.ch[k][1]+'</p></div>').join(''):''):'<div class="akch"><b>'+T.allok[0]+'</b><p>'+T.allok[1]+'</p></div>')+
 '</div></div>'+paths()}
function paths(){const cov=(document.querySelector('.books img')||{}).src||box.dataset.cover||'';
 return '<div class="akpaths"><div class="akpath"><p class="mono">'+T.p1k+'</p>'+(cov?'<img src="'+cov+'" alt="" width="120" loading="lazy">':'')+'<h4>'+T.p1h+'</h4><p>'+T.p1t+'</p><a class="btn" href="'+BOOK+'" target="_blank" rel="noopener">'+T.order+'</a></div>'+
 '<div class="akpath ev"><p class="mono">'+T.p2k+'</p><h4>'+T.p2h+'</h4><p>'+T.p2t+'</p><div class="qacts"><a class="btn" href="mailto:info@apkvoorondernemers.nl?subject='+encodeURIComponent(T.invSubj)+'&body='+encodeURIComponent(T.invBody(summary()))+'">'+T.invite+'</a>'+
 '<a class="btn ghost" href="mailto:?cc=info@apkvoorondernemers.nl&subject='+encodeURIComponent(T.mailSubj)+'&body='+encodeURIComponent(T.mailBody(summary(),link()))+'">'+T.send+'</a></div><p class="mono qfee">'+T.fee+'</p></div></div>'+
 (EN?'<p class="bkreview">Read it already? One honest review on Amazon helps the next entrepreneur find it. <a href="https://www.amazon.com/review/create-review?asin=1544501366" target="_blank" rel="noopener">Write a review ↗</a></p>':'')+'<div class="qacts akmore"><a href="https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(SITE)+'" target="_blank" rel="noopener" class="akli">'+T.li+' ↗</a><button type="button" class="akcopy">'+T.copy+'</button><button type="button" class="akagain">'+T.again+'</button></div>'}
function focus(){const h=box.querySelector('.qq');if(h)h.focus({preventScroll:true});const r=box.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)box.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}
function finish(){step=10;history.replaceState(null,'',location.pathname+'#apk='+A.join(''));render();focus()}
function wire(){const q=s=>box.querySelector(s);
 q('.akgo')&&(q('.akgo').onclick=()=>{step=0;render();focus()});
 q('.akback')&&(q('.akback').onclick=()=>{step--;render();focus()});
 box.querySelectorAll('.akopts .qopt').forEach(b=>b.onclick=()=>{A[step]=+b.dataset.i;A.length=Math.max(A.length,step+1);
  box.querySelectorAll('.akopts .qopt').forEach(x=>x.classList.toggle('sel',x===b));
  const d=box.querySelector('.akd');if(d)d.outerHTML=dash();
  setTimeout(()=>{if(step<9){step++;render();focus()}else finish()},RM?60:420)});
 q('.akcopy')&&(q('.akcopy').onclick=e=>{const b=e.currentTarget,v=link();(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>{b.textContent=T.copied}).catch(()=>{prompt('',v)})});
 q('.akagain')&&(q('.akagain').onclick=()=>{A=[];shared=false;step=0;history.replaceState(null,'',location.pathname);render();focus()});
 q('.akmine')&&(q('.akmine').onclick=()=>{A=[];shared=false;step=0;history.replaceState(null,'',location.pathname);render();focus()})}
document.addEventListener('keydown',e=>{if(step<0||step>9||e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||''))return;const r=box.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const b=box.querySelectorAll('.akopts .qopt')[+e.key-1];if(b){e.preventDefault();b.click()}});
const m=location.hash.match(/apk=([0-3]{10})/);
if(m){A=[...m[1]].map(Number);if(A[0]<=2){shared=true;step=10;render();setTimeout(()=>box.closest('section').scrollIntoView(),60);return}A=[]}
render()})();

/* Amazon store per visitor (client-side only, nothing sent) + guest-book calculator (9 Dec 2026) */
(function(){
  var ASIN='1544501366';
  var L=(navigator.languages&&navigator.languages[0]||navigator.language||'en-US').toLowerCase();
  var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  var reg=(L.split('-')[1]||'');
  var map={gb:'co.uk',ie:'co.uk',de:'de',at:'de',ch:'de',fr:'fr',es:'es',it:'it',ca:'ca',au:'com.au',in:'in',se:'se',pl:'pl',mx:'com.mx',br:'com.br',jp:'co.jp'};
  var tld=map[reg];
  if(!tld){var lg=L.split('-')[0];tld={de:'de',fr:'fr',es:'es',it:'it',sv:'se',pl:'pl'}[lg];
    if(!tld&&/^Europe\/London|^Europe\/Dublin/.test(tz))tld='co.uk';
    if(!tld&&/^Europe\/Madrid|^Atlantic\/Canary/.test(tz))tld='es';
    if(!tld&&/^Europe\/Berlin|^Europe\/Vienna|^Europe\/Zurich/.test(tz))tld='de';}
  /* Dutch visitors: Atlas Contact stays the route (his wish); everyone else: their own Amazon store */
  var dutch=reg==='nl'||L.split('-')[0]==='nl'||(!reg&&/^Europe\/Amsterdam/.test(tz));
  if(dutch)tld=null;
  function fix(a){if(tld&&a&&a.href&&a.href.indexOf('amazon.com/')>-1&&a.href.indexOf(ASIN)>-1)a.href=a.href.replace('amazon.com/','amazon.'+tld+'/');}
  document.querySelectorAll('a[href*="amazon.com/"]').forEach(fix);
  /* Audible: the Redesign page in the visitor's own store (author page as fallback) */
  var AUD={'co.uk':'co.uk/pd/B0CV63NDMC','de':'de/pd/B0CV6448SL','fr':'fr/pd/B0CV63V29K','es':'es/pd/B0CV63M1GT','it':'it/pd/B0CV63NDMC','ca':'ca/pd/B0CV63RGL5','com.au':'com.au/pd/B0CV65X2M8','co.jp':'co.jp/pd/B0CV646G2J','com.br':'com.br/pd/B0CV649K94','in':'in/pd/B0CV63NDMC'}[map[reg]||tld];
  if(AUD)document.querySelectorAll('a.aud').forEach(function(a){a.href='https://www.audible.'+AUD});
  document.addEventListener('mousedown',function(e){fix(e.target.closest&&e.target.closest('a'));},true);
  document.addEventListener('keydown',function(e){if(e.key==='Enter')fix(e.target.closest&&e.target.closest('a'));},true);

  document.querySelectorAll('.gcalc').forEach(function(box){
    var NL=box.dataset.lang==='nl',inp=box.querySelector('input'),b=box.querySelector('.gcb'),pr=box.querySelector('.gcp'),m=box.querySelector('.gcmail'),mode='ev',lab=box.querySelector('label'),tabs=box.querySelectorAll('.gctab');
    tabs.forEach(function(t){t.addEventListener('click',function(){mode=t.dataset.m;tabs.forEach(function(x){x.setAttribute('aria-pressed',x===t?'true':'false')});
      lab.textContent=mode==='ev'?(NL?'Aantal gasten':'Number of guests'):(NL?'Aantal mensen in je team':'People in your team');
      if(mode==='team'&&+inp.value>=150)inp.value=25;if(mode==='ev'&&+inp.value<50)inp.value=150;
      m.textContent=mode==='ev'?(NL?'Nodig Sebastiaan uit, met boeken →':'Invite Sebastiaan, with books →'):(NL?'Vraag de boeken voor je team aan →':'Request books for your team →');up();});});
    function fmt(n){return n.toLocaleString(NL?'nl-NL':'en-GB');}
    function up(){var n=Math.max(0,Math.min(5000,parseInt(inp.value,10)||0));
      b.textContent=fmt(n)+(mode==='ev'?(NL?' gesigneerde boeken':' signed books'):(NL?' boeken voor je team':' books for your team'));
      pr.textContent=(NL?'ongeveer € ':'about € ')+fmt(n*15<1000?n*15:Math.round(n*15/50)*50)+(NL?' via de uitgever':' through the publisher');
      if(mode==='team'){var ts=NL?'Boeken voor ons team ('+n+')':'Books for our team ('+n+')';
        var tb=NL?'Beste Sebastiaan,\n\nWe willen APK voor ondernemers graag aan ons team geven: ongeveer '+n+' exemplaren.\n\nBedrijf:\nGewenste leverdatum:\nInteresse in een sessie met jou erbij: ja / nee\n\nGroet,\n'
                 :'Dear Sebastiaan,\n\nWe would like to give Redesign to our team: about '+n+' copies.\n\nCompany:\nPreferred delivery date:\nInterested in a session with you: yes / no\n\nBest regards,\n';
        m.href='mailto:info@apkvoorondernemers.nl?subject='+encodeURIComponent(ts)+'&body='+encodeURIComponent(tb);return;}
      var sub=NL?'Uitnodiging: evenement met '+n+' gasten':'Invitation: event with '+n+' guests';
      var body=NL?'Beste Sebastiaan,\n\nWe organiseren een evenement met ongeveer '+n+' gasten en willen je graag uitnodigen, met een gesigneerd boek voor iedere gast.\n\nDatum:\nPlaats:\nWie zijn de gasten:\n\nGroet,\n'
                 :'Dear Sebastiaan,\n\nWe are organising an event with about '+n+' guests and would like to invite you, with a signed book for every guest.\n\nDate:\nPlace:\nWho the guests are:\n\nBest regards,\n';
      m.href='mailto:info@apkvoorondernemers.nl?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body);}
    inp.addEventListener('input',up);up();
  });
})();

/* book page: remember the visitor's own APK result (session storage only) */
(function(){var y=document.querySelector('.bkyou');if(!y)return;var r=null;try{r=JSON.parse(sessionStorage.getItem('apkr')||'null')}catch(e){}
  if(!r||!r.o||!r.o.length)return;var NL=y.dataset.lang==='nl',k=r.o[0],li=document.querySelector('.bkfacets li[data-k="'+k+'"]');if(!li)return;
  var name=li.querySelector('b').textContent;li.classList.add('you');
  y.querySelector('.bkyh').textContent=NL?'Jouw APK: begin bij '+name+'.':'Your check-up: start with '+name+'.';
  y.querySelector('.bkyt').textContent=NL?'Dat lampje stond bij jou het minst op groen. Dit hoofdstuk is het eerste dat je openslaat.':'That light was furthest from green for you. This is the first chapter to open.';
  y.hidden=false;})();

/* question-guide tools (9 Dec 2026): everything stays in the browser */
(function(){
  function copy(txt,btn){var done=function(){var o=btn.textContent;btn.textContent=btn.dataset.ok||'✓';setTimeout(function(){btn.textContent=o},1600)};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,done);else{var t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();done();}}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

  /* mentor message */
  document.querySelectorAll('.mtool').forEach(function(box){var NL=box.dataset.lang==='nl',out=box.querySelector('.mtout'),btn=box.querySelector('.mtcopy');btn.dataset.ok=NL?'Gekopieerd':'Copied';
    function v(id){return (box.querySelector('#'+id).value||'').trim()}
    function txt(){var who=v('mt-who')||(NL?'[naam]':'[name]'),why=v('mt-why'),q=v('mt-q')||(NL?'[je vraag]':'[your question]'),me=v('mt-me')||(NL?'[jouw naam]':'[your name]');
      return NL?('Beste '+who+',\n\nIk stel een team van mentoren samen om te groeien, als ondernemer en als mens.'+(why?' Ik denk aan jou omdat '+why+'.':'')+'\n\nMag ik vijftien tot dertig minuten van je tijd om één of twee vragen te stellen?\n\n'+q+'\n\nEn daarna mijn derde vraag: wat kan ik voor jou doen?\n\nHartelijke groet,\n'+me)
               :('Dear '+who+',\n\nI am building a team of mentors to help me grow as an entrepreneur and as a person.'+(why?' I thought of you because '+why+'.':'')+'\n\nCould I have fifteen to thirty minutes of your time to ask one or two questions?\n\n'+q+'\n\nAnd then my third question: what can I do for you?\n\nBest regards,\n'+me)}
    function up(){out.innerHTML='<pre>'+esc(txt())+'</pre>'}
    box.addEventListener('input',up);btn.addEventListener('click',function(){copy(txt(),btn)});up();});

  /* idea check */
  document.querySelectorAll('.itool').forEach(function(box){var NL=box.dataset.lang==='nl',out=box.querySelector('.gtout'),qs=box.querySelectorAll('.icq');
    var tips=NL?['Vertel het deze week aan vijf mensen uit je doelgroep.','Vraag door: wat zouden ze missen, wat vinden ze niks?','Zoek via LinkedIn één persoon die in de branche werkt, en vraag om een kwartier.','Begin je team van mentoren: één persoon per kennisgat.','Maak je middelenlijst: wat heb je, wat mis je, wie kan helpen.','Wat houdt je tegen? Het boek laat zien waarom openheid je sterker maakt.']
              :['Tell five people from your audience this week.','Dig deeper: what would they miss, what do they dislike?','Find one person in the industry on LinkedIn and ask for fifteen minutes.','Start your team of mentors: one person per knowledge gap.','Build your resources list: what you have, what you miss, who can help.','What is holding you back? The book shows why openness makes you stronger.'];
    var links=[null,null,null,NL?'../mentor-vragen/':'../ask-a-mentor/',NL?'../middelen-plan/':'../resources-plan/',null];
    function up(){var ans=[].map.call(qs,function(q){var b=q.querySelector('[aria-pressed="true"]');return b?+b.dataset.v:null});
      var n=ans.filter(function(a){return a!==null}).length,y=ans.filter(function(a){return a===1}).length;if(!n){out.innerHTML='';return}
      var miss=ans.map(function(a,i){return a===0?i:-1}).filter(function(i){return i>=0});
      var head=n<6?(NL?'Nog '+(6-n)+' vragen.':(6-n)+' to go.'):(y>=5?(NL?'Je idee staat in goede grond.':'Your idea is in good soil.'):y>=3?(NL?'Een begin. Hier groeit het verder:':'A start. This is where it grows:'):(NL?'Het idee is er, de grond nog niet. Begin hier:':'The idea is there, the soil isn’t yet. Start here:'));
      out.innerHTML='<p class="gth"><b>'+y+(NL?' van 6':' of 6')+'</b> · '+head+'</p>'+(miss.length?'<ul class="gtips">'+miss.map(function(i){return '<li>'+tips[i]+(links[i]?' <a href="'+links[i]+'">→</a>':'')+'</li>'}).join('')+'</ul>':'');}
    qs.forEach(function(q){q.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){q.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});up();})})});});

  /* time line */
  document.querySelectorAll('.ttool').forEach(function(box){var NL=box.dataset.lang==='nl',out=box.querySelector('.gtout'),btn=box.querySelector('.gtcopy'),ta=box.querySelectorAll('textarea'),dots=box.querySelectorAll('.tlline span');btn.dataset.ok=NL?'Gekopieerd':'Copied';
    var lab=NL?['Waar we vandaan komen','Waar we nu staan','Waar we heen gaan']:['Where we come from','Where we are now','Where we are going'];
    function txt(){var a=[].map.call(ta,function(t){return t.value.trim()});
      return lab.map(function(l,i){return l+': '+(a[i]||'…')}).join('\n')+'\n\n'+(NL?'Strategisch: twee keer per jaar · tactisch: elke maand · operationeel: elke dag':'Strategic: twice a year · tactical: every month · operational: every day')}
    function up(){var a=[].map.call(ta,function(t){return t.value.trim()}),w=a.join(' ').split(/\s+/).filter(Boolean).length;
      dots.forEach(function(d,i){d.classList.toggle('on',!!a[i])});
      out.innerHTML='<pre>'+esc(txt())+'</pre><p class="mono gtsec">'+(NL?'Ongeveer '+Math.max(1,Math.round(w/2.5))+' seconden hardop':'About '+Math.max(1,Math.round(w/2.5))+' seconds out loud')+(w/2.5>60?(NL?' · korter maken, het moet in één minuut':' · make it shorter, it should fit in one minute'):'')+'</p>'}
    box.addEventListener('input',up);btn.addEventListener('click',function(){copy(txt(),btn)});up();});

  /* resources list */
  document.querySelectorAll('.rtool').forEach(function(box){var NL=box.dataset.lang==='nl',list=box.querySelector('.rtlist'),out=box.querySelector('.gtout'),btn=box.querySelector('.gtcopy'),go=box.querySelector('.rtgo'),W=box.querySelector('#rt-what'),C=box.querySelector('#rt-cat'),H=box.querySelector('#rt-who'),items=[];btn.dataset.ok=NL?'Gekopieerd':'Copied';
    try{items=JSON.parse(sessionStorage.getItem('rt')||'[]')}catch(e){}
    function save(){try{sessionStorage.setItem('rt',JSON.stringify(items))}catch(e){}}
    function txt(){return items.map(function(it,i){return (i+1)+'. '+it.w+' ('+it.c+')'+(it.h?' · '+(NL?'hulp: ':'help: ')+it.h:'')+(it.d?' ✓':'')}).join('\n')}
    function draw(){list.innerHTML=items.map(function(it,i){return '<li class="'+(it.d?'done':'')+'"><label><input type="checkbox" data-i="'+i+'"'+(it.d?' checked':'')+'> <b>'+esc(it.w)+'</b></label><span class="mono">'+esc(it.c)+(it.h?' · '+esc(it.h):'')+'</span><button type="button" class="rtx" data-i="'+i+'" aria-label="'+(NL?'Verwijder':'Remove')+'">×</button></li>'}).join('');
      var open=items.filter(function(it){return !it.d}),noHelp=open.filter(function(it){return !it.h}).length;
      out.innerHTML=items.length?'<p class="gth"><b>'+open.length+(NL?' open':' open')+'</b> · '+(noHelp?(NL?noHelp+' zonder iemand die helpt. Zoek daar een mentor voor. <a href="../mentor-vragen/">Zo vraag je het →</a>':noHelp+' without anyone to help. Find a mentor for those. <a href="../ask-a-mentor/">How to ask →</a>'):(NL?'Bij alles staat iemand die kan helpen. Dat is een doener.':'Everything has someone who can help. That’s a doer.'))+'</p>':'';save();}
    go.addEventListener('click',function(){var w=W.value.trim();if(!w){W.focus();return}items.push({w:w,c:C.value,h:H.value.trim(),d:false});W.value='';H.value='';W.focus();draw();});
    W.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();go.click()}});
    list.addEventListener('click',function(e){var x=e.target.closest('.rtx');if(x){items.splice(+x.dataset.i,1);draw();}});
    list.addEventListener('change',function(e){var c=e.target;if(c.dataset.i!=null){items[+c.dataset.i].d=c.checked;draw();}});
    btn.addEventListener('click',function(){copy(txt(),btn)});draw();});

  /* week */
  document.querySelectorAll('.wtool').forEach(function(box){var NL=box.dataset.lang==='nl',out=box.querySelector('.gtout'),bar=box.querySelector('.wkbar'),rs=box.querySelectorAll('input[type=range]');
    var col=['var(--deep)','var(--blue)','#A9A9AE','#D5D5D9','#0B0B0C'];
    function up(){var v=[].map.call(rs,function(r){r.nextElementSibling.textContent=r.value;return +r.value}),tot=v.reduce(function(a,b){return a+b},0),free=168-tot,work=v[4];
      bar.innerHTML=v.map(function(x,i){return '<span style="width:'+(Math.max(0,x)/Math.max(168,tot)*100)+'%;background:'+col[i]+'"></span>'}).join('')+(free>0?'<span class="free" style="width:'+(free/168*100)+'%"></span>':'');
      var msg;if(free<0)msg=NL?'Je week heeft '+(-free)+' uur meer nodig dan er zijn. Iets moet eruit, en volgens het boek is dat niet je slaap.':'Your week needs '+(-free)+' hours more than it has. Something has to go, and according to the book that is not your sleep.';
      else if(work>60)msg=NL?work+' uur werk. Wat zou je team of een mentor kunnen overnemen?':work+' hours of work. What could your team or a mentor take over?';
      else msg=NL?free+' uur over voor de rest van je leven. Zet eerst in je agenda wat je gezond houdt, de rest past daarin.':free+' hours left for the rest of your life. Put what keeps you healthy in your calendar first; the rest fits around it.';
      out.innerHTML='<p class="gth"><b>'+tot+' / 168</b> · '+msg+'</p>'}
    box.addEventListener('input',up);up();});
})();
