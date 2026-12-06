(()=>{const slots=[...document.querySelectorAll('.slot')],t=document.getElementById('clk'),l=document.getElementById('clkl'),b=document.getElementById('clkb');
function set(s,i){slots.forEach(x=>x.classList.toggle('on',x===s));const [h,m]=s.dataset.t.split(':');t.innerHTML=h+'<span>:</span>'+m;l.textContent=s.dataset.l;b.style.setProperty('--p',(i+1)/slots.length);t.parentNode.classList.toggle('late',s.classList.contains('late'))}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)set(e.target,slots.indexOf(e.target))}),{rootMargin:'-45% 0px -45% 0px'});
slots.forEach(s=>io.observe(s));
/* The day starts at the visitor's own time. Client-side only: no cookies, nothing stored or sent. */
const L=(document.documentElement.lang||'nl').startsWith('en')?'en':'nl';
const T={nl:{now:'nu',btn:t=>'Wat gebeurt er om '+t+'?',read:t=>'Je leest dit om <b>'+t+'</b>. ',m:{'08:00':'Om deze tijd zit hij meestal aan het ontbijt met de organisatie.','09:30':'Om deze tijd loopt de zaal meestal vol, en is hij al onder de gasten.','12:30':'Om deze tijd zit hij meestal aan tafel met de belangrijkste gasten.','15:00':'Om deze tijd staat hij meestal op het podium, of zijn de vragen net begonnen.','16:30':'Om deze tijd signeert hij meestal boeken.','19:30':'Om deze tijd zit hij meestal aan het diner.','23:30':'Om deze tijd staat hij soms nog in de DJ-booth.'}},
en:{now:'now',btn:t=>'What happens at '+t+'?',read:t=>'You are reading this at <b>'+t+'</b>. ',m:{'08:00':'Around now he is usually at breakfast with the organisers.','09:30':'Around now the room is usually filling up, and he is already among the guests.','12:30':'Around now he is usually at the table with the key guests.','15:00':'Around now he is usually on stage, or the questions have just begun.','16:30':'Around now he is usually signing books.','19:30':'Around now he is usually at dinner.','23:30':'Around now he is sometimes still in the DJ booth.'}}}[L];
const d=new Date(),hh=String(d.getHours()).padStart(2,'0'),mm=String(d.getMinutes()).padStart(2,'0'),now=hh+':'+mm,mins=d.getHours()*60+d.getMinutes();
const key=mins<300?'23:30':mins<540?'08:00':mins<720?'09:30':mins<870?'12:30':mins<990?'15:00':mins<1140?'16:30':mins<1350?'19:30':'23:30';
const i=slots.findIndex(x=>x.dataset.t===key),cur=slots[i]||slots[0];
cur.id='nu';const tag=document.createElement('span');tag.className='nowtag';tag.textContent=T.now;cur.querySelector('.mono').append(tag);
set(cur,Math.max(i,0));
const btn=document.getElementById('nowbtn');if(btn){btn.textContent=T.btn(now);btn.href='#nu'}
const e=document.getElementById('echo');if(e){e.innerHTML=T.read(now)+T.m[key];e.hidden=false}
})();
/* remember an explicit language choice (only used to send returning visitors to /en/) */
document.querySelectorAll('.langsw a[data-lang]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('lang',a.dataset.lang)}catch(e){}}));
/* Showreel: YouTube loads only after a click, via youtube-nocookie. */
document.querySelectorAll('.facade[data-yt]').forEach(b=>b.addEventListener('click',()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';f.title=b.getAttribute('aria-label')||'Showreel';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;b.replaceWith(f)}));
