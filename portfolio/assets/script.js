const PAGES=[['index.html','Home'],['about.html','About'],['experience.html','Experience'],['projects.html','Projects'],['skills.html','Skills'],['contact.html','Contact']];
const here=location.pathname.split('/').pop()||'index.html';
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const saved=(()=>{try{return localStorage.getItem('theme')}catch(e){return null}})();
document.documentElement.dataset.theme=saved||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
document.body.insertAdjacentHTML('afterbegin',`<div id="progress"></div><header><div class="wrap bar"><a class="logo" href="index.html"><b>PV</b>Pavitra Vanipenta</a>
<nav id="nav" aria-label="Main">${PAGES.map(([h,t])=>`<a href="${h}" class="${h===here?'active':''}">${t}</a>`).join('')}</nav>
<div class="row"><button class="icon-btn" id="theme" aria-label="Toggle dark mode">◐</button><button class="icon-btn burger" id="burger" aria-label="Open menu">☰</button></div></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<button class="icon-btn" id="top" aria-label="Back to top">↑</button><footer><div class="wrap">© ${new Date().getFullYear()} Pavitra Vanipenta · Bengaluru, India</div></footer>`);
$('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
$('#burger').onclick=()=>$('#nav').classList.toggle('open');
$('#top').onclick=()=>scrollTo({top:0});
addEventListener('scroll',()=>{const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);$('#progress').style.width=p*100+'%';$('#top').style.display=h.scrollTop>500?'block':'none'});
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||a.target||e.metaKey||e.ctrlKey)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,220)});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
// typing
const typed=$('#typed');
if(typed){const w=['machine learning models','Python applications','clean web interfaces','data dashboards'];let i=0,j=0,d=false;
(function t(){const s=w[i];typed.textContent=s.slice(0,j);if(!d&&j===s.length){d=true;return setTimeout(t,1400)}if(d&&j===0){d=false;i=(i+1)%w.length}j+=d?-1:1;setTimeout(t,d?35:70)})()}
// counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,end=+el.dataset.count,dec=+(el.dataset.dec||0),suf=el.dataset.suf||'',t0=performance.now();
(function f(n){const p=Math.min((n-t0)/1200,1);el.textContent=(end*p).toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)})(t0)}));
$$('[data-count]').forEach(el=>io.observe(el));
// network canvas
const c=$('#net');
if(c){const x=c.getContext('2d');let W,H,P=[],m={x:-999,y:-999};
const size=()=>{W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;P=Array.from({length:Math.min(70,Math.floor(W/16))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4}))};
size();addEventListener('resize',size);
c.parentElement.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top}});
c.parentElement.addEventListener('mouseleave',()=>m={x:-999,y:-999});
const draw=()=>{x.clearRect(0,0,W,H);const col=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();x.fillStyle=col;x.strokeStyle=col;
P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<110){p.x+=dx/d*1.2;p.y+=dy/d*1.2}
x.globalAlpha=.6;x.beginPath();x.arc(p.x,p.y,2,0,7);x.fill();
for(let k=i+1;k<P.length;k++){const q=P[k],l=Math.hypot(p.x-q.x,p.y-q.y);if(l<120){x.globalAlpha=(1-l/120)*.3;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)requestAnimationFrame(draw)};draw()}
// project filters
$$('[data-filter]').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
$$('[data-tags]').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&!c.dataset.tags.split(' ').includes(b.dataset.f)))}));
// accordion
$$('.acc-head').forEach(h=>h.addEventListener('click',()=>{const it=h.closest('.acc-item'),o=it.classList.toggle('open');h.setAttribute('aria-expanded',o)}));
// project modal
const dlg=$('#pdialog');
if(dlg&&typeof PROJECTS!=='undefined'){
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>{const p=PROJECTS[b.dataset.open];
dlg.innerHTML=`<div class="modal"><button class="icon-btn x" aria-label="Close">✕</button><div><h2>${p.title}</h2><div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></div>
<div><h4>What it is</h4><p>${p.overview}</p></div>
${p.attacks?`<div><h4>The attacks it detects</h4><ul class="pts">${p.attacks.map(a=>`<li><b>${a[0]}:</b> ${a[1]}</li>`).join('')}</ul></div>`:''}
<div><h4>How it works (click each step)</h4><div class="steps">${p.steps.map((s,i)=>`<button class="${i?'':'on'}" data-s="${i}" aria-label="Step ${i+1}">${i+1}</button>`).join('')}</div><div class="stepbox"><strong>${p.steps[0][0]}</strong><span>${p.steps[0][1]}</span></div></div>
<div><h4>Key points</h4><ul class="pts">${p.points.map(x=>`<li>${x}</li>`).join('')}</ul></div>
<div><h4>Outcome</h4><p>${p.result}</p></div><div><h4>What I learned</h4><p>${p.learned}</p></div>
${p.link?`<div><a class="btn primary" href="${p.link}" target="_blank" rel="noopener">View code on GitHub</a></div>`:''}</div>`;
dlg.querySelector('.x').onclick=()=>dlg.close();
dlg.querySelector('.steps').onclick=e=>{const s=e.target.closest('button');if(!s)return;dlg.querySelectorAll('.steps button').forEach(z=>z.classList.toggle('on',z===s));const st=p.steps[s.dataset.s];dlg.querySelector('.stepbox').innerHTML=`<strong>${st[0]}</strong><span>${st[1]}</span>`};
dlg.showModal()}));
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})}
// skills
const sk=$('#skillinfo');
if(sk&&typeof SKILLS!=='undefined'){
Object.entries(SKILLS).forEach(([id,items])=>{$('#'+id).innerHTML=Object.keys(items).map(k=>`<button class="skill" data-k="${k}">${k}</button>`).join('')});
$('#skillpanels').addEventListener('click',e=>{const b=e.target.closest('.skill');if(!b)return;$$('.skill').forEach(z=>z.classList.toggle('on',z===b));const g=b.parentElement.id;sk.innerHTML=`<strong>${b.dataset.k}</strong><br>${SKILLS[g][b.dataset.k]}`});
$$('[data-tabs]').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$$('.panel').forEach(p=>p.classList.toggle('on',p.id===b.dataset.t));$$('.skill').forEach(z=>z.classList.remove('on'));sk.textContent='Click a skill to see where I have used it.'}))}
// copy email + form
const cp=$('#copy');if(cp)cp.onclick=()=>navigator.clipboard.writeText('pavitrav636@gmail.com').then(()=>{cp.textContent='Copied';setTimeout(()=>cp.textContent='Copy email',1800)});
const f=$('#contact-form');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);location.href=`mailto:pavitrav636@gmail.com?subject=${encodeURIComponent('Portfolio message from '+d.get('name'))}&body=${encodeURIComponent(d.get('message')+'\n\nReply to: '+d.get('email'))}`});
