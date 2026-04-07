'use strict';

/* ══════════════════════════════════════════
   STATE
══════════════════════════════════════════ */
const S = {
  theme: localStorage.getItem('sa-theme') || 'dark',
  filter: 'all',
  projects: [
    {
      id:1, title:'Vue Admin Dashboard', icon:'⚡', cat:'fullstack', featured:true,
      desc:'Dynamic admin dashboard with Vue.js & Quasar. Features Chart.js analytics, role-based auth, and RESTful API integration with a clean, responsive layout.',
      tags:['Vue.js','Quasar','Chart.js','Laravel','REST API'],
      gh:'https://github.com/sohail-dev006', demo:''
    },
    {
      id:2, title:'Laravel E-Commerce API', icon:'🛒', cat:'backend', featured:false,
      desc:'Full-featured backend built with Laravel & MySQL. Includes product management, cart system, JWT authentication, order tracking, and admin panel.',
      tags:['Laravel','PHP','MySQL','JWT','REST API'],
      gh:'https://github.com/sohail-dev006', demo:''
    },
    {
      id:3, title:'Responsive Portfolio UI', icon:'🎨', cat:'frontend', featured:false,
      desc:'Pixel-perfect responsive portfolio template using TailwindCSS & vanilla JS. Smooth scroll animations, dark mode, and blazing-fast performance.',
      tags:['HTML5','TailwindCSS','JavaScript','CSS3'],
      gh:'https://github.com/sohail-dev006', demo:''
    }
  ]
};

/* ══════════════════════════════════════════
   LOADER
══════════════════════════════════════════ */
(function(){
  const el = document.getElementById('loader');
  const bar = document.getElementById('loaderBar');
  const pct = document.getElementById('loaderPct');
  document.body.style.overflow = 'hidden';
  let p = 0;
  const t = setInterval(() => {
    p += Math.random() * 15 + 5;
    if (p >= 100) { p = 100; clearInterval(t); }
    bar.style.width = p + '%';
    pct.textContent = Math.round(p) + '%';
    if (p >= 100) setTimeout(() => {
      el.classList.add('out');
      document.body.style.overflow = '';
      initReveal();
      animCounters();
    }, 350);
  }, 70);
})();

/* ══════════════════════════════════════════
   CURSOR
══════════════════════════════════════════ */
(function(){
  const c = document.getElementById('cur');
  const r = document.getElementById('curRing');
  if (!c) return;
  let mx=0,my=0;
  document.addEventListener('mousemove', e => {
    mx=e.clientX; my=e.clientY;
    c.style.left=mx+'px'; c.style.top=my+'px';
    setTimeout(()=>{ r.style.left=mx+'px'; r.style.top=my+'px'; }, 90);
  });
  document.querySelectorAll('a,button,.pc,.sk-chip,.pf,.edu-card').forEach(el=>{
    el.addEventListener('mouseenter', ()=>{ c.classList.add('big'); r.classList.add('big'); });
    el.addEventListener('mouseleave', ()=>{ c.classList.remove('big'); r.classList.remove('big'); });
  });
})();

/* ══════════════════════════════════════════
   THEME
══════════════════════════════════════════ */
applyTheme(S.theme);
document.getElementById('themeBtn')?.addEventListener('click', ()=>{
  S.theme = S.theme==='dark' ? 'light' : 'dark';
  applyTheme(S.theme);
  localStorage.setItem('sa-theme', S.theme);
});
function applyTheme(t){
  document.body.setAttribute('data-theme', t);
}

/* ══════════════════════════════════════════
   CANVAS PARTICLES
══════════════════════════════════════════ */
(function(){
  const cv = document.getElementById('bgCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let W,H,pts=[];
  function resize(){ W=cv.width=innerWidth; H=cv.height=innerHeight; }
  resize();
  window.addEventListener('resize', resize, {passive:true});
  class P{
    constructor(){this.r()}
    r(){ this.x=Math.random()*W; this.y=Math.random()*H;
         this.vx=(Math.random()-.5)*.25; this.vy=(Math.random()-.5)*.25;
         this.a=Math.random()*.5+.1; this.s=Math.random()*1.5+.3; }
    u(){ this.x+=this.vx; this.y+=this.vy;
         if(this.x<0||this.x>W||this.y<0||this.y>H) this.r(); }
    d(){ ctx.beginPath(); ctx.arc(this.x,this.y,this.s,0,Math.PI*2);
         ctx.fillStyle=`rgba(108,99,255,${this.a})`; ctx.fill(); }
  }
  for(let i=0;i<70;i++) pts.push(new P());
  function frame(){
    ctx.clearRect(0,0,W,H);
    pts.forEach(p=>{ p.u(); p.d(); });
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.hypot(dx,dy);
      if(d<110){ ctx.beginPath(); ctx.strokeStyle=`rgba(108,99,255,${.07*(1-d/110)})`;
                 ctx.lineWidth=.6; ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(pts[j].x,pts[j].y); ctx.stroke(); }
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

/* ══════════════════════════════════════════
   HEADER SCROLL + ACTIVE LINKS
══════════════════════════════════════════ */
(function(){
  const hd = document.getElementById('header');
  const links = document.querySelectorAll('.h-link');
  const secs = document.querySelectorAll('section[id]');
  const btt = document.getElementById('btt');
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    hd.classList.toggle('stuck', y>20);
    btt.classList.toggle('vis', y>400);
    let cur='';
    secs.forEach(s=>{ if(y>=s.offsetTop-120) cur=s.id; });
    links.forEach(a=> a.classList.toggle('on', a.getAttribute('href')==='#'+cur));
  },{passive:true});
})();

/* ══════════════════════════════════════════
   HAMBURGER / DRAWER
══════════════════════════════════════════ */
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
burger?.addEventListener('click',()=>{
  burger.classList.toggle('open');
  drawer.classList.toggle('open');
  document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
});
function closeDrawer(){
  burger?.classList.remove('open');
  drawer?.classList.remove('open');
  document.body.style.overflow='';
}

/* ══════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════ */
function initReveal(){
  const obs = new IntersectionObserver(entries=>{
    entries.forEach((e,i)=>{
      if(e.isIntersecting){
        setTimeout(()=>e.target.classList.add('in'), i*70);
        obs.unobserve(e.target);
      }
    });
  },{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
}

/* ══════════════════════════════════════════
   COUNTER ANIMATION
══════════════════════════════════════════ */
function animCounters(){
  document.querySelectorAll('.hstat-n[data-target]').forEach(el=>{
    const target=+el.dataset.target;
    let n=0; const step=target/50;
    const t=setInterval(()=>{
      n+=step; if(n>=target){ n=target; clearInterval(t); }
      el.textContent=Math.floor(n)+(target>1?'+':'+');
    },28);
  });
}

/* ══════════════════════════════════════════
   PROJECTS
══════════════════════════════════════════ */
function ghSvg(){ return `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`; }
function extSvg(){ return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`; }

function renderProjects(filter='all'){
  const grid = document.getElementById('projGrid');
  if(!grid) return;
  grid.innerHTML='';
  const list = filter==='all' ? S.projects : S.projects.filter(p=>p.cat===filter);
  list.forEach((p,i)=>{
    const d = document.createElement('div');
    d.className='pc reveal'+(p.featured?' featured':'');
    d.style.transitionDelay=(i*.06)+'s';
    d.innerHTML=`
      ${p.featured?`<div class="pc-feat-badge">Featured</div>`:''}
      <div class="pc-top">
        <div class="pc-icon">${p.icon}</div>
        <div class="pc-links">
          ${p.gh?`<a href="${p.gh}" target="_blank" class="pc-link" title="GitHub">${ghSvg()}</a>`:''}
          ${p.demo?`<a href="${p.demo}" target="_blank" class="pc-link" title="Live Demo">${extSvg()}</a>`:''}
        </div>
      </div>
      <div class="pc-title">${p.title}</div>
      <div class="pc-desc">${p.desc}</div>
      <div class="pc-tags">${p.tags.map(t=>`<span class="pc-tag">${t}</span>`).join('')}</div>
    `;
    grid.appendChild(d);
    setTimeout(()=>d.classList.add('in'), 80+i*70);
  });
  // Empty add card
  // const e = document.createElement('div');
  // e.className='pc-empty';
  // e.innerHTML=`<div class="pc-empty-plus">+</div><div class="pc-empty-lbl">Add your<br>next project</div>`;
  // e.addEventListener('click', openModal);
  // grid.appendChild(e);
}

document.querySelectorAll('.pf').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.pf').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    S.filter=btn.dataset.f;
    renderProjects(S.filter);
  });
});

renderProjects();

/* ══════════════════════════════════════════
   MODAL
══════════════════════════════════════════ */
const modalBg = document.getElementById('modalBg');
document.getElementById('addBtn')?.addEventListener('click', openModal);
document.getElementById('modalX')?.addEventListener('click', closeModal);
modalBg?.addEventListener('click', e=>{ if(e.target===modalBg) closeModal(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

function openModal(){ modalBg?.classList.add('on'); document.body.style.overflow='hidden'; }
function closeModal(){ modalBg?.classList.remove('on'); document.body.style.overflow=''; }

function addProject(){
  const title = document.getElementById('mTitle')?.value.trim();
  const desc  = document.getElementById('mDesc')?.value.trim();
  const tags  = document.getElementById('mTags')?.value.trim();
  const gh    = document.getElementById('mGh')?.value.trim();
  const demo  = document.getElementById('mDemo')?.value.trim();
  const icon  = document.getElementById('mIcon')?.value.trim()||'🚀';
  const cat   = document.getElementById('mCat')?.value||'fullstack';
  const feat  = document.getElementById('mFeatured')?.value==='yes';
  if(!title||!desc){ toast('Please fill in title & description','err'); return; }
  S.projects.unshift({ id:Date.now(), title, desc, icon, cat, featured:feat,
    tags: tags ? tags.split(',').map(t=>t.trim()).filter(Boolean) : [],
    gh: gh||'', demo: demo||'' });
  renderProjects(S.filter);
  closeModal();
  toast('Project added!','ok');
  ['mTitle','mDesc','mTags','mGh','mDemo','mIcon'].forEach(id=>{
    const el=document.getElementById(id); if(el) el.value='';
  });
}

/* ══════════════════════════════════════════
   CONTACT FORM
══════════════════════════════════════════ */
function sendMsg(e){
  e.preventDefault();
  const btn = document.getElementById('cfSubmit');
  const name = document.getElementById('cName')?.value.trim();
  const email= document.getElementById('cEmail')?.value.trim();
  const subj = document.getElementById('cSubj')?.value.trim()||'Portfolio Contact';
  const msg  = document.getElementById('cMsg')?.value.trim();
  if(!name||!email||!msg){ toast('Please fill all fields','err'); return; }
  btn.disabled=true; btn.querySelector('span').textContent='Opening…';
  window.location.href=`mailto:sohaildev006@gmail.com?subject=${encodeURIComponent(subj+' — '+name)}&body=${encodeURIComponent('From: '+name+'\nEmail: '+email+'\n\n'+msg)}`;
  setTimeout(()=>{
    btn.disabled=false; btn.querySelector('span').textContent='Send Message';
    document.getElementById('cForm')?.reset();
    toast('Email client opened!','ok');
  },1800);
}

/* ══════════════════════════════════════════
   TOAST
══════════════════════════════════════════ */
let toastTimer;
function toast(msg, type='ok'){
  const el = document.getElementById('toast');
  if(!el) return;
  el.textContent=msg; el.className='toast show '+(type||'');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('show'),3200);
}

/* ══════════════════════════════════════════
   BACK TO TOP
══════════════════════════════════════════ */
document.getElementById('btt')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* ══════════════════════════════════════════
   SMOOTH ANCHOR
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const t = document.querySelector(a.getAttribute('href'));
    if(t){ e.preventDefault(); window.scrollTo({top:t.getBoundingClientRect().top+scrollY-72,behavior:'smooth'}); }
  });
});
