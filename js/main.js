/* ============================================================
   RUTU SHAH PORTFOLIO — JAVASCRIPT
   ============================================================ */

// ── Year in footer ──────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── Nav scroll effect ───────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Mobile hamburger menu ───────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav__links');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  // Animate spans into X
  const spans = hamburger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});

// ── Scroll-reveal (IntersectionObserver) ───────────────────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('[data-animate], .timeline__item, .project-card, .edu-card').forEach(el => {
  revealObserver.observe(el);
});

// ── Experience tabs ─────────────────────────────────────────
document.querySelectorAll('.exp-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const card     = tab.closest('.timeline__card');
    const targetId = 'tab-' + tab.dataset.tab;

    // Toggle active tab button
    card.querySelectorAll('.exp-tab').forEach(t => t.classList.remove('exp-tab--active'));
    tab.classList.add('exp-tab--active');

    // Toggle active content panel
    card.querySelectorAll('.exp-content').forEach(c => c.classList.remove('exp-content--active'));
    const target = card.querySelector('#' + targetId);
    if (target) target.classList.add('exp-content--active');
  });
});

// ── Active nav link on scroll ───────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--text)' : '';
        });
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach(s => sectionObserver.observe(s));

// ── Smooth stagger for skill cards ─────────────────────────
const skillCards = document.querySelectorAll('.skill-card');
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity    = '1';
          entry.target.style.transform  = 'translateY(0)';
        }, i * 60);
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

skillCards.forEach(card => {
  card.style.opacity   = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.45s ease, transform 0.45s ease, border-color 0.25s ease, box-shadow 0.25s ease';
  skillObserver.observe(card);
});

// ── Project card stagger ────────────────────────────────────
const projectCards = document.querySelectorAll('.project-card');
const projectObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        projectObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

projectCards.forEach(card => projectObserver.observe(card));

// ── Scroll progress bar ─────────────────────────────────────
const scrollProgressEl = document.getElementById('scrollProgress');
if (scrollProgressEl) {
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
    scrollProgressEl.style.width = pct + '%';
  }, { passive: true });
}

// ── Typewriter effect ────────────────────────────────────────
const twPhrases = [
  'React & TypeScript',
  'LangChain & OpenAI',
  'Node.js & Express',
  'AWS & cloud infra',
  'LangGraph agents',
  'RAG pipelines',
];
let twIndex = 0, twChar = 0, twDeleting = false;
const twEl = document.getElementById('tw-text');

function typeStep() {
  if (!twEl) return;
  const phrase = twPhrases[twIndex];
  if (!twDeleting) {
    twEl.textContent = phrase.slice(0, ++twChar);
    if (twChar === phrase.length) {
      setTimeout(() => { twDeleting = true; requestAnimationFrame(typeLoop); }, 2000);
      return;
    }
  } else {
    twEl.textContent = phrase.slice(0, --twChar);
    if (twChar === 0) {
      twDeleting = false;
      twIndex = (twIndex + 1) % twPhrases.length;
    }
  }
}
function typeLoop() {
  typeStep();
  const delay = twDeleting ? 35 : 65;
  setTimeout(() => requestAnimationFrame(typeLoop), delay);
}
setTimeout(() => requestAnimationFrame(typeLoop), 800);

// ── Counter animation ────────────────────────────────────────
function animateCount(el) {
  const target = parseInt(el.dataset.target, 10);
  let n = 0;
  const tick = Math.ceil(target / 25);
  const interval = setInterval(() => {
    n = Math.min(n + tick, target);
    el.textContent = n;
    if (n >= target) clearInterval(interval);
  }, 55);
}
const countEls = document.querySelectorAll('[data-target]');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });
countEls.forEach(el => countObserver.observe(el));
