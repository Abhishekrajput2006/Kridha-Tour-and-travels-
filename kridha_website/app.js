document.addEventListener('DOMContentLoaded',()=>{
const here=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.links a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')});
const sl=document.querySelector('.slider');
if(sl){const S=[...sl.querySelectorAll('.slide')],D=[...sl.querySelectorAll('.dots button')];let n=0,timer,x0=null;
const auto=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const go=i=>{n=(i+S.length)%S.length;S.forEach((s,k)=>{s.classList.toggle('on',k===n);s.inert=k!==n});D.forEach((d,k)=>{d.classList.remove('on');if(k===n){void d.offsetWidth;d.classList.add('on')}});clearTimeout(timer);if(auto)timer=setTimeout(()=>go(n+1),6000)};
D.forEach((d,k)=>d.onclick=()=>go(k));sl.querySelector('.prev').onclick=()=>go(n-1);sl.querySelector('.next').onclick=()=>go(n+1);
sl.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
sl.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(n+(d<0?1:-1))});go(0)}
const all=q=>[...document.querySelectorAll(q)];
all('[data-day]').forEach(b=>b.onclick=()=>{all('[data-day]').forEach(x=>x.setAttribute('aria-pressed',x===b));all('[data-dayp]').forEach(p=>p.hidden=p.dataset.dayp!==b.dataset.day)});
const toggle=b=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
all('.flips button').forEach(b=>b.onclick=()=>toggle(b));
all('.adds button').forEach(b=>b.onclick=()=>{toggle(b);const c=all('.adds [aria-pressed=true]').map(x=>x.textContent);document.getElementById('addSend').href='https://wa.me/916260537027?text='+encodeURIComponent('Hello Kridha, I want add-ons for my trip'+(c.length?': '+c.join(', '):'.'))});
const qf=document.getElementById('quick');
if(qf)qf.onsubmit=e=>{e.preventDefault();window.open('https://wa.me/916260537027?text='+encodeURIComponent(`Hello Kridha, I am ${qf.n.value}. ${qf.m.value}`),'_blank','noopener')};
const cp=document.getElementById('copyNote');
if(cp)cp.onclick=()=>{const t=document.querySelector('.postcard>div').innerText;navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>cp.textContent='Copied',()=>cp.textContent='Select the note to copy')};
const pd=document.getElementById('planDate');
if(pd){const li=all('#planOut li b'),lab=li.map(x=>x.textContent);pd.onchange=()=>{[45,15,3,0].forEach((n,i)=>{if(!pd.value){li[i].textContent=lab[i];return}const d=new Date(pd.value+'T12:00');d.setDate(d.getDate()-n);li[i].textContent=(d<new Date(new Date().setHours(0,0,0,0))?'Do now':d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}))})}}
// scroll-in from left and right
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
const sel='.posts>*,.polas>*,.comf>*,.shead,.two>*,.grid>*,.pair>*,.trio>*,.mosaic>*,.why>*,.strip,.dirs,.bento>*,.cards3d>*,.trail>*,.ring>*,.zig article>*,.staygrid>*,.adds>*,.flips>*,.months>*,.waygrid>*,.asklist>*,.pledges>*,.routes>*,.timeline>*,.steps>*,.bubbles>*,.rounds>*,.layers>*,#checklist>*,.faqgrid>*,.regions .row,.scroll,.pick,.pane,.panels,.postcard,.collage,.collage+div,.symimg,.symtext,.winter .wrap>div,.safe .wrap>div,.panel,.bars';
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;io.unobserve(el);el.classList.add('in');setTimeout(()=>el.classList.remove('rv','in','rv-l','rv-r'),1200)}}),{threshold:.08});
setTimeout(()=>document.querySelectorAll(sel).forEach(el=>{const i=[...el.parentNode.children].indexOf(el);el.classList.add('rv',i%2?'rv-r':'rv-l');io.observe(el)}),0)}
document.querySelectorAll('.c3d').forEach(c=>c.addEventListener('click',e=>{if(matchMedia('(hover:none)').matches&&!c.classList.contains('flip')){e.preventDefault();c.classList.add('flip')}}));
const dk=document.querySelector('.dock');
if(dk)dk.querySelectorAll('a').forEach((a,i)=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||matchMedia('(prefers-reduced-motion: reduce)').matches)return;e.preventDefault();dk.classList.remove('none','go');void dk.offsetWidth;dk.classList.add('go');dk.style.setProperty('--i',i);dk.querySelectorAll('a').forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page');setTimeout(()=>location.href=a.href,380)}));
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
document.querySelectorAll('[data-hotel]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-hotel]').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=document.getElementById('bookingForm');f.hotel.value=b.dataset.hotel});
const hs=document.querySelector('[name=hotel]');if(hs)hs.addEventListener('change',()=>document.querySelectorAll('[data-hotel]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.hotel===hs.value)));
const money=v=>v?'₹'+v.toLocaleString('en-IN'):'On request';
const box=document.getElementById('pick');
if(box){const B=[...document.querySelectorAll('[data-pick]')];const show=b=>{const [name,d,r,i,places]=PACKAGES[+b.dataset.pick];const im={lachung:'lachung-clean',tsomgo:'tsomgo-clean'}[i]||i;
B.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
box.innerHTML=`<img src="assets/${im}.jpg" alt="${name}"><div><h3>${name}</h3><p>${places}</p><p>${d} days, ${r?'from <b>'+money(r)+'</b> per person':'Price on request'}</p><a class="btn" href="booking.html?package=${encodeURIComponent(name)}">Enquire about this trip</a></div>`};B.forEach(b=>b.onclick=()=>show(b));show(B[0])}
const tabs=[...document.querySelectorAll('[data-tab]')];
tabs.forEach(t=>t.onclick=()=>{tabs.forEach(x=>x.setAttribute('aria-selected',x===t));document.querySelectorAll('[data-pane]').forEach(p=>p.hidden=p.dataset.pane!==t.dataset.tab)});
const tb=document.getElementById('compare');
if(tb){PACKAGES.forEach(([n,d,r])=>tb.insertAdjacentHTML('beforeend',`<tr><td><a href="booking.html?package=${encodeURIComponent(n)}">${n}</a></td><td>${d}</td><td>${money(r)}</td><td>${money(Math.round(r/d))}</td></tr>`));
const t=document.getElementById('cTrip'),p=document.getElementById('cPeople');PACKAGES.forEach(x=>t.add(new Option(x[0])));
const calc=()=>{const x=PACKAGES[t.selectedIndex];document.getElementById('cN').textContent=p.value;document.getElementById('cOut').textContent=x[2]?money(x[2]*p.value)+' starting estimate':'On request';document.getElementById('cGo').href='booking.html?package='+encodeURIComponent(x[0])};t.oninput=p.oninput=calc;calc()}
const cl=[...document.querySelectorAll('#checklist input')];
if(cl.length){const c=()=>document.getElementById('docCount').textContent=cl.filter(i=>i.checked).length+' of '+cl.length+' ready';cl.forEach(i=>i.onchange=c);c()}
const $=id=>document.getElementById(id),rs=n=>'₹'+n.toLocaleString('en-IN');
document.querySelectorAll('[data-packages]').forEach(g=>{g.innerHTML=PACKAGES.slice(0,+g.dataset.packages||99).map(([n,d,r,i,t])=>`<article class="package"><img src="assets/${({tsomgo:'tsomgo-clean',lachung:'lachung-clean'})[i]||i}.jpg" alt="${n}"><div><h3>${n}</h3><p>${d-1} ${d===2?"night":"nights"} / ${d} days<br>${t}</p><p class="rate">${r?'From '+rs(r)+' <small>per person</small>':'Price on request'}</p><a class="btn" href="booking.html?package=${encodeURIComponent(n)}">Book now</a></div></article>`).join('')});
const f=$('bookingForm');if(!f)return;const s=$('packageSelect');
PACKAGES.forEach(p=>s.add(new Option(p[0])));s.add(new Option('Custom itinerary'));
const q=new URLSearchParams(location.search).get('package');if(q){if(![...s.options].some(o=>o.value===q))s.add(new Option(q));s.value=q}
const t=new Date();f.date.min=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const est=()=>{const p=PACKAGES.find(p=>p[0]===s.value);return p&&p[2]?rs(p[2]*(+f.people.value||1))+' (starting estimate)':'On request'};
const show=()=>$('estimate').textContent=s.value?'Estimated cost: '+est():'';f.addEventListener('input',show);show();
f.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));
const m=`Kridha booking request KR-${Date.now().toString().slice(-6)}
Name: ${d.name}
Mobile: ${d.phone}
Email: ${d.email||'-'}
Package: ${d.package}
Travel date: ${d.date}
Travellers: ${d.people}
Pickup: ${d.pickup}
Hotel: ${d.hotel}
Estimate: ${est()}
Requirements: ${d.message||'None'}`;
$('summary').textContent=m;$('wa').href='https://wa.me/916260537027?text='+encodeURIComponent(m);
$('mail').href='mailto:pv814870@gmail.com?subject=Booking request&body='+encodeURIComponent(m);
f.hidden=true;$('review').hidden=false;$('review').focus()});
$('edit').onclick=()=>{$('review').hidden=true;f.hidden=false}});
