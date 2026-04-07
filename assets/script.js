/* ============================================================
   SOHAIL AHMED PORTFOLIO — Advanced JavaScript
   ============================================================ */

'use strict';

// ─── STATE ───────────────────────────────────────────────────
const state = {
  projects: [
    {
      id: 1,
      title: 'Vue Admin Dashboard',
      desc: 'A dynamic admin dashboard built with Vue.js and Quasar Framework. Features Chart.js analytics, role-based authentication, and seamless RESTful API integration.',
      tags: ['Vue.js', 'Quasar', 'Chart.js', 'Laravel', 'REST API'],
      icon: '⚡',
      category: 'fullstack',
      featured: true,
      github: 'https://github.com/sohail-dev006',
      demo: ''
    },
    {
      id: 2,
      title: 'Laravel E-Commerce API',
      desc: 'Full-featured RESTful backend API built with Laravel and MySQL. Includes product management, cart system, JWT authentication, and order tracking.',
      tags: ['Laravel', 'PHP', 'MySQL', 'REST API', 'JWT'],
      icon: '🛒',
      category: 'backend',
      featured: false,
      github: 'https://github.com/sohail-dev006',
      demo: ''
    },
    {
      id: 3,
      title: 'Responsive Portfolio UI',
      desc: 'A pixel-perfect responsive portfolio template built with TailwindCSS and vanilla JavaScript. Smooth animations, dark mode, and blazing-fast performance.',
      tags: ['HTML5', 'TailwindCSS', 'JavaScript', 'CSS3'],
      icon: '🎨',
      category: 'frontend',
      featured: false,
      github: 'https://github.com/sohail-dev006',
      demo: ''
    }
  ],
  theme: localStorage.getItem('theme') || 'dark',
  filterActive: 'all'
};

// ─── LOADER ───────────────────────────────────────────────────
(function initLoader() {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hide');
        document.body.style.overflow = '';
        initAnimations();
      }, 300);
    }
    fill.style.width = progress + '%';
  }, 80);
  document.body.style.overflow = 'hidden';
})();

// ─── CUSTOM CURSOR ───────────────────────────────────────────
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');
  if (!cursor || !trail) return;

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    setTimeout(() => {
      trail.style.left = mx + 'px';
      trail.style.top = my + 'px';
    }, 80);
  });

  document.querySelectorAll('a, button, .project-card, .chip, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
  });
})();

// ─── THEME TOGGLE ────────────────────────────────────────────
(function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = toggle?.querySelector('.theme-icon');
  applyTheme(state.theme);

  toggle?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    localStorage.setItem('theme', state.theme);
  });

  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : '');
    if (icon) icon.textContent = t === 'dark' ? '◐' : '◑';
  }
})();

// ─── NAVBAR ──────────────────────────────────────────────────
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    // Sticky style
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');

    // Active link
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });

    // Back to top
    const btt = document.getElementById('backToTop');
    if (btt) btt.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
})();

// ─── HAMBURGER / MOBILE MENU ─────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

// ─── TYPED TEXT ──────────────────────────────────────────────
(function initTyped() {
  const el = document.getElementById('typedText');
  if (!el) return;
  const phrases = [
    'Full Stack Developer',
    'Vue.js Specialist',
    'Laravel Developer',
    'UI/UX Enthusiast',
    'Problem Solver'
  ];
  let pi = 0, ci = 0, deleting = false;

  function type() {
    const word = phrases[pi];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
    let delay = deleting ? 60 : 100;
    if (!deleting && ci > word.length) { deleting = true; delay = 1800; }
    else if (deleting && ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; ci = 0; delay = 400; }
    setTimeout(type, delay);
  }
  type();
})();

// ─── COUNTER ANIMATION ───────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '+';
    let current = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
        el.textContent = target + (target > 1 ? suffix : '+');
      } else {
        el.textContent = Math.floor(current) + '+';
      }
    }, 30);
  });
}

// ─── SCROLL REVEAL ───────────────────────────────────────────
function initAnimations() {
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => observer.observe(el));

  // Counters trigger
  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    const so = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { animateCounters(); so.disconnect(); }
    }, { threshold: 0.5 });
    so.observe(statsSection);
  }
}

// ─── PARTICLES ───────────────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.speedX; this.y += this.speedY;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124,111,247,${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function drawConnections() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(124,111,247,${0.08 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
})();

// ─── PROJECTS ────────────────────────────────────────────────
function renderProjects(filter = 'all') {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const filtered = filter === 'all'
    ? state.projects
    : state.projects.filter(p => p.category === filter);

  filtered.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'project-card reveal' + (p.featured ? ' featured' : '');
    card.innerHTML = `
      ${p.featured ? '<div class="featured-badge">Featured</div>' : ''}
      <div class="project-card-top">
        <div class="project-icon">${p.icon}</div>
        <div class="project-links-top">
          ${p.github ? `<a href="${p.github}" target="_blank" class="proj-icon-link" title="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
          </a>` : ''}
          ${p.demo ? `<a href="${p.demo}" target="_blank" class="proj-icon-link" title="Live Demo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>` : ''}
        </div>
      </div>
      <div class="project-title">${p.title}</div>
      <div class="project-desc">${p.desc}</div>
      <div class="project-tags">${p.tags.map(t => `<span class="ptag">${t}</span>`).join('')}</div>
    `;
    // Staggered animation
    card.style.transitionDelay = (i * 0.08) + 's';
    grid.appendChild(card);
    setTimeout(() => card.classList.add('visible'), 50 + i * 80);
  });

  // Empty card
  const empty = document.createElement('div');
  empty.className = 'empty-card';
  empty.innerHTML = `
    <div class="empty-plus">+</div>
    <div class="empty-lbl">Add your<br>next project</div>
  `;
  empty.addEventListener('click', openModal);
  grid.appendChild(empty);
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.filterActive = btn.dataset.filter;
    renderProjects(state.filterActive);
  });
});

// ─── MODAL ───────────────────────────────────────────────────
function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('addProjBtn')?.addEventListener('click', openModal);
document.getElementById('modalClose')?.addEventListener('click', closeModal);
document.getElementById('modalOverlay')?.addEventListener('click', e => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});

function addProject() {
  const title = document.getElementById('p-title')?.value.trim();
  const desc = document.getElementById('p-desc')?.value.trim();
  const tags = document.getElementById('p-tags')?.value.trim();
  const github = document.getElementById('p-github')?.value.trim();
  const demo = document.getElementById('p-demo')?.value.trim();
  const icon = document.getElementById('p-icon')?.value.trim() || '🚀';
  const category = document.getElementById('p-category')?.value || 'fullstack';
  const featured = document.getElementById('p-featured')?.value === 'true';

  if (!title || !desc) {
    showToast('Please fill in title & description', 'error');
    return;
  }

  const newProject = {
    id: Date.now(),
    title,
    desc,
    tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [],
    icon,
    category,
    featured,
    github: github || '',
    demo: demo || ''
  };

  state.projects.unshift(newProject);
  renderProjects(state.filterActive);
  closeModal();
  showToast('Project added successfully!', 'success');

  // Clear form
  ['p-title','p-desc','p-tags','p-github','p-demo','p-icon'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
}

// ─── CONTACT FORM ─────────────────────────────────────────────
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('formSubmit');
  const name = document.getElementById('cf-name')?.value.trim();
  const email = document.getElementById('cf-email')?.value.trim();
  const subject = document.getElementById('cf-subject')?.value.trim() || 'Portfolio Contact';
  const msg = document.getElementById('cf-msg')?.value.trim();

  if (!name || !email || !msg) {
    showToast('Please fill all required fields', 'error');
    return;
  }

  btn.disabled = true;
  btn.querySelector('span').textContent = 'Opening...';

  const mailto = `mailto:sohaildev006@gmail.com?subject=${encodeURIComponent(subject + ' from ' + name)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + msg)}`;
  window.location.href = mailto;

  setTimeout(() => {
    btn.disabled = false;
    btn.querySelector('span').textContent = 'Send Message';
    showToast('Email client opened!', 'success');
    document.getElementById('contactForm').reset();
  }, 1500);
}

// ─── TOAST ────────────────────────────────────────────────────
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const msg = document.getElementById('toastMsg');
  if (!toast || !msg) return;

  msg.textContent = message;
  toast.className = 'toast ' + type + ' show';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ─── BACK TO TOP ──────────────────────────────────────────────
document.getElementById('backToTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── SMOOTH ANCHOR SCROLL ────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

// ─── KEYBOARD SHORTCUTS ───────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.ctrlKey && e.key === 'k') { e.preventDefault(); openModal(); }
});

// ─── INIT ─────────────────────────────────────────────────────
renderProjects();
