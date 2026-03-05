/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ===== MOBILE NAV TOGGLE ===== */
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when link clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===== PARTICLES ===== */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['#0066cc', '#00c8a0', '#3399ff', '#66b3ff'];
  const count = 30;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 20;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      bottom: -20px;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
      opacity: 0.3;
    `;

    container.appendChild(particle);
  }
}

createParticles();

/* ===== INTERSECTION OBSERVER (Fade In) ===== */
const fadeElements = document.querySelectorAll(
  '.step-card, .devea-card, .testing-category, .reg-block, .pics-card, .compliance-item, .process-step, .contact-info, .cta-box'
);

fadeElements.forEach((el, i) => {
  el.classList.add('fade-in');
  if (i % 4 === 1) el.classList.add('fade-in-delay-1');
  if (i % 4 === 2) el.classList.add('fade-in-delay-2');
  if (i % 4 === 3) el.classList.add('fade-in-delay-3');
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

fadeElements.forEach(el => observer.observe(el));

/* ===== ACTIVE NAV LINK ===== */
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

    if (navLink) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-links a').forEach(l => l.style.color = '');
        navLink.style.color = 'var(--accent)';
      }
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

/* ===== H2O2 MOLECULE ANIMATION (Canvas) ===== */
function initMoleculeCanvas() {
  const canvas = document.createElement('canvas');
  canvas.id = 'moleculeCanvas';
  canvas.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
    opacity: 0.04;
  `;
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const molecules = [];
  const count = 12;

  for (let i = 0; i < count; i++) {
    molecules.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 30 + 15,
      color: Math.random() > 0.5 ? '#0066cc' : '#00c8a0',
      label: Math.random() > 0.5 ? 'H₂O₂' : 'OH·',
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    molecules.forEach(m => {
      m.x += m.vx;
      m.y += m.vy;

      if (m.x < -50) m.x = canvas.width + 50;
      if (m.x > canvas.width + 50) m.x = -50;
      if (m.y < -50) m.y = canvas.height + 50;
      if (m.y > canvas.height + 50) m.y = -50;

      ctx.beginPath();
      ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = m.color;
      ctx.font = `bold ${m.radius * 0.5}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(m.label, m.x, m.y);
    });

    requestAnimationFrame(draw);
  }

  draw();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

initMoleculeCanvas();

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el, target, duration = 1500) {
  const start = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(update);
}

/* ===== TABLE ROW HOVER ===== */
document.querySelectorAll('.reg-table tbody tr').forEach(row => {
  row.addEventListener('mouseenter', () => {
    row.style.background = 'rgba(0, 102, 204, 0.05)';
  });
  row.addEventListener('mouseleave', () => {
    row.style.background = '';
  });
});

/* ===== PRINT FRIENDLY ===== */
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('.fade-in').forEach(el => {
    el.classList.add('visible');
  });
});
