/* ==============================
   NAVBAR SCROLL
   ============================== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

/* ==============================
   FALLING PETALS
   ============================== */
const petalsContainer = document.getElementById('petals');
const PETAL_COUNT = 18;

for (let i = 0; i < PETAL_COUNT; i++) {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.style.cssText = `
    left: ${Math.random() * 100}%;
    width: ${6 + Math.random() * 10}px;
    height: ${8 + Math.random() * 14}px;
    animation-duration: ${5 + Math.random() * 8}s;
    animation-delay: ${Math.random() * 8}s;
    opacity: ${0.4 + Math.random() * 0.5};
    border-radius: ${Math.random() > .5 ? '50% 10% 50% 10%' : '10% 50% 10% 50%'};
  `;
  petalsContainer.appendChild(petal);
}

/* ==============================
   COUNTDOWN
   ============================== */
const WEDDING_DATE = new Date('2026-06-14T14:00:00');

function updateCountdown() {
  const now = new Date();
  const diff = WEDDING_DATE - now;

  if (diff <= 0) {
    document.getElementById('countdown').innerHTML = '<p style="font-family:\'Playfair Display\',serif;font-size:1.5rem;color:var(--deep-rose)">Le grand jour est arrivé ! 🎊</p>';
    return;
  }

  const days  = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins  = Math.floor((diff % 3600000)  / 60000);
  const secs  = Math.floor((diff % 60000)    / 1000);

  document.getElementById('cd-days').textContent  = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent  = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent  = String(secs).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ==============================
   SCROLL REVEAL
   ============================== */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, (entry.target.dataset.delay || 0) * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
  el.dataset.delay = i % 4;
  observer.observe(el);
});

/* ==============================
   CORTÈGE TABS
   ============================== */
document.querySelectorAll('.cortege__tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.cortege__tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const id = tab.dataset.tab;
    document.querySelectorAll('.cortege__content').forEach(c => c.classList.add('hidden'));
    const target = document.getElementById(`tab-${id}`);
    if (target) {
      target.classList.remove('hidden');
      target.querySelectorAll('.reveal').forEach(el => {
        el.classList.remove('visible');
        setTimeout(() => el.classList.add('visible'), 50);
      });
    }
  });
});

// Activate initial tab reveals
document.querySelectorAll('#tab-demoiselles .reveal').forEach(el => {
  el.classList.add('visible');
});

/* ==============================
   FAQ ACCORDION
   ============================== */
document.querySelectorAll('.faq__question').forEach(btn => {
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.faq__question').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.classList.remove('open');
    });
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      btn.nextElementSibling.classList.add('open');
    }
  });
});

/* ==============================
   RSVP FORM
   ============================== */
const rsvpForm = document.getElementById('rsvpForm');
const rsvpSuccess = document.getElementById('rsvpSuccess');

rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const required = rsvpForm.querySelectorAll('[required]');
  let valid = true;

  required.forEach(field => {
    field.style.borderColor = '';
    if (!field.value.trim()) {
      field.style.borderColor = '#ff8080';
      valid = false;
    }
  });

  if (!valid) return;

  const submitBtn = rsvpForm.querySelector('.rsvp__submit');
  submitBtn.disabled = true;
  submitBtn.querySelector('.btn__text').textContent = 'Envoi en cours...';

  setTimeout(() => {
    rsvpForm.classList.add('hidden');
    rsvpSuccess.classList.remove('hidden');
  }, 1200);
});

/* ==============================
   SMOOTH SCROLL (polyfill support)
   ============================== */
document.getElementById('scrollDown')?.addEventListener('click', () => {
  document.getElementById('histoire').scrollIntoView({ behavior: 'smooth' });
});

/* ==============================
   GALLERY LIGHTBOX (simple)
   ============================== */
document.querySelectorAll('.gallery__item').forEach(item => {
  item.addEventListener('click', () => {
    const caption = item.querySelector('.gallery__caption')?.textContent || '';
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:9999;
      display:flex;align-items:center;justify-content:center;
      cursor:pointer;
    `;
    overlay.innerHTML = `
      <div style="
        background:${getComputedStyle(item).getPropertyValue('--bg') || '#f5d5c8'};
        width:min(80vw,600px);height:min(70vh,500px);border-radius:12px;
        display:flex;align-items:center;justify-content:center;flex-direction:column;
        position:relative;font-family:'Playfair Display',serif;
      ">
        <span style="font-size:4rem;">📷</span>
        <p style="margin-top:1rem;font-size:1.5rem;font-style:italic;color:#3a2420;">${caption}</p>
        <button style="position:absolute;top:1rem;right:1rem;font-size:1.5rem;background:none;border:none;cursor:pointer;color:#3a2420;">✕</button>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', () => overlay.remove());
  });
});
