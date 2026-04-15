// ============================
// IRON FIST GYM — SCRIPT.JS
// ============================

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// --- Burger menu ---
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// --- Animated counters ---
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current);
  }, 16);
}

// --- Schedule data ---
const scheduleData = {
  lundi: [
    { time: '07:00', name: 'Kick Boxing Matinal', coach: 'Karim Alaoui', level: 'mixte' },
    { time: '10:00', name: 'Muay Thaï Technique', coach: 'Salma Benali', level: 'debutant' },
    { time: '17:30', name: 'Full Contact Junior', coach: 'Youssef Mansour', level: 'debutant' },
    { time: '19:00', name: 'Kick Boxing Avancé', coach: 'Karim Alaoui', level: 'avance' },
    { time: '20:30', name: 'Muay Thaï Sparring', coach: 'Salma Benali', level: 'competition' },
  ],
  mardi: [
    { time: '09:00', name: 'Muay Thaï Débutants', coach: 'Salma Benali', level: 'debutant' },
    { time: '11:00', name: 'Full Contact Technique', coach: 'Youssef Mansour', level: 'avance' },
    { time: '18:00', name: 'Kick Boxing Cardio', coach: 'Karim Alaoui', level: 'mixte' },
    { time: '19:30', name: 'Full Contact Compétition', coach: 'Youssef Mansour', level: 'competition' },
  ],
  mercredi: [
    { time: '07:00', name: 'Muay Thaï Matinal', coach: 'Salma Benali', level: 'mixte' },
    { time: '10:00', name: 'Kick Boxing Débutants', coach: 'Karim Alaoui', level: 'debutant' },
    { time: '14:00', name: 'Full Contact Juniors', coach: 'Youssef Mansour', level: 'debutant' },
    { time: '17:30', name: 'Muay Thaï Avancé', coach: 'Salma Benali', level: 'avance' },
    { time: '19:00', name: 'Kick Boxing Compétition', coach: 'Karim Alaoui', level: 'competition' },
  ],
  jeudi: [
    { time: '09:00', name: 'Full Contact Débutants', coach: 'Youssef Mansour', level: 'debutant' },
    { time: '11:00', name: 'Muay Thaï Cardio', coach: 'Salma Benali', level: 'mixte' },
    { time: '18:00', name: 'Kick Boxing Avancé', coach: 'Karim Alaoui', level: 'avance' },
    { time: '19:30', name: 'Muay Thaï Compétition', coach: 'Salma Benali', level: 'competition' },
  ],
  vendredi: [
    { time: '07:00', name: 'Full Contact Matinal', coach: 'Youssef Mansour', level: 'mixte' },
    { time: '10:00', name: 'Kick Boxing Mixte', coach: 'Karim Alaoui', level: 'mixte' },
    { time: '17:30', name: 'Muay Thaï Technique', coach: 'Salma Benali', level: 'avance' },
    { time: '19:00', name: 'Full Contact Avancé', coach: 'Youssef Mansour', level: 'avance' },
    { time: '20:30', name: 'Sparring Libre', coach: 'Tous coaches', level: 'competition' },
  ],
  samedi: [
    { time: '08:00', name: 'Kick Boxing Débutants', coach: 'Karim Alaoui', level: 'debutant' },
    { time: '09:30', name: 'Muay Thaï Débutants', coach: 'Salma Benali', level: 'debutant' },
    { time: '11:00', name: 'Full Contact Open', coach: 'Youssef Mansour', level: 'mixte' },
    { time: '14:00', name: 'Préparation Compétition', coach: 'Tous coaches', level: 'competition' },
  ],
};

const levelLabel = { debutant: 'Débutant', avance: 'Avancé', competition: 'Compétition', mixte: 'Mixte' };

function renderSchedule(day) {
  const content = document.getElementById('scheduleContent');
  const sessions = scheduleData[day] || [];
  content.innerHTML = sessions.map(s => `
    <div class="schedule-item">
      <div class="sch-time">${s.time}</div>
      <div class="sch-info">
        <div class="sch-name">${s.name}</div>
        <div class="sch-coach">Coach : ${s.coach}</div>
      </div>
      <span class="sch-badge ${s.level}">${levelLabel[s.level]}</span>
    </div>
  `).join('');
}

document.querySelectorAll('.day-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderSchedule(tab.dataset.day);
  });
});

renderSchedule('lundi');

// --- Intersection Observer for reveals & counters & bars ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    // Reveal animation
    if (entry.target.classList.contains('reveal')) {
      entry.target.classList.add('visible');
    }

    // Counter animation
    if (entry.target.classList.contains('stat-num')) {
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    }

    // Progress bar animation
    if (entry.target.classList.contains('disc-card')) {
      const bar = entry.target.querySelector('.disc-bar span');
      if (bar) {
        setTimeout(() => { bar.style.width = bar.parentElement.querySelector('span').style.getPropertyValue('--w') || bar.style.cssText.match(/--w:\s*(\S+)/)?.[1] || '80%'; }, 300);
      }
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.stat-num').forEach(el => observer.observe(el));
document.querySelectorAll('.disc-card').forEach(el => observer.observe(el));

// Reveal on scroll
document.querySelectorAll('.disc-card, .coach-card, .tarif-card, .info-block, .schedule-container').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Animate disc bars when visible
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const spans = entry.target.querySelectorAll('.disc-bar span');
    spans.forEach(span => {
      const match = span.getAttribute('style') && span.getAttribute('style').match(/--w:\s*(\d+%)/);
      if (match) {
        setTimeout(() => { span.style.width = match[1]; }, 400);
      }
    });
    barObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });
document.querySelectorAll('.disc-card').forEach(el => barObserver.observe(el));

// --- Contact form (JS fallback when no PHP) ---
const form = document.getElementById('contactForm');
const successMsg = document.getElementById('formSuccess');

form.addEventListener('submit', function (e) {
  // If PHP is available, let the form submit normally.
  // For a pure JS demo, uncomment the block below:
  /*
  e.preventDefault();
  successMsg.style.display = 'block';
  form.reset();
  setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
  */
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? 'var(--white)' : '';
  });
});
