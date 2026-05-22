/* ================================================
   100 DAYS WITH YOU — main.js
   ================================================

   🔧 SETTING UTAMA — EDIT BAGIAN INI DULU!
================================================ */

// ─── TANGGAL MULAI BERSAMA ───────────────────────
// Format: new Date('YYYY-MM-DDTHH:MM:SS')
// Contoh: new Date('2024-10-08T20:00:00')
const START_DATE = new Date(Date.now() - 100 * 24 * 60 * 60 * 1000);
// ↑ Saat ini diset otomatis 100 hari yang lalu.
//   Ganti dengan tanggal asli kalian, contoh:
//   const START_DATE = new Date('2024-10-08T20:00:00');

// ─── JUMLAH FIRE PARTICLE (hero section) ─────────
const FIRE_PARTICLE_COUNT = 40;

// ─── JUMLAH TRAIL CURSOR ──────────────────────────
const TRAIL_COUNT = 12;


/* ================================================
   FIRE CURSOR TRAIL
================================================ */
const cursor = document.getElementById('cursor');
const trails = [];

for (let i = 0; i < TRAIL_COUNT; i++) {
  const t = document.createElement('div');
  t.className = 'trail';
  const size = 8 - i * 0.5;
  t.style.cssText = `
    width:${size}px;
    height:${size}px;
    background: hsl(${20 + i * 3}, 100%, ${60 - i * 3}%);
    opacity: ${(0.8 - i * 0.06).toFixed(2)};
  `;
  document.body.appendChild(t);
  trails.push({ el: t, x: 0, y: 0 });
}

let mx = 0, my = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

function animCursor() {
  let px = mx, py = my;
  trails.forEach(t => {
    const ox = t.x, oy = t.y;
    t.x += (px - ox) * 0.35;
    t.y += (py - oy) * 0.35;
    t.el.style.left = t.x + 'px';
    t.el.style.top  = t.y + 'px';
    px = ox; py = oy;
  });
  requestAnimationFrame(animCursor);
}
animCursor();


/* ================================================
   FIRE PARTICLES (background hero)
================================================ */
function createFireParticles(container, count) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'fire-particle';
    const size     = Math.random() * 6 + 2;
    const x        = Math.random() * 100;
    const duration = Math.random() * 4 + 3;
    const delay    = Math.random() * 5;
    const hue      = Math.random() * 30 + 10;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${x}%;
      bottom: 0;
      background: hsl(${hue}, 100%, 60%);
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      --drift: ${(Math.random() - 0.5) * 80}px;
    `;
    container.appendChild(p);
  }
}

const fireBg = document.getElementById('fireBg');
if (fireBg) createFireParticles(fireBg, FIRE_PARTICLE_COUNT);

const counterFire = document.getElementById('counterFire');
if (counterFire) createFireParticles(counterFire, 20);


/* ================================================
   SCROLL-REVEAL — TIMELINE CARDS
================================================ */
const tlItems = document.querySelectorAll('.tl-item');
const tlObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.2 });
tlItems.forEach(i => tlObserver.observe(i));


/* ================================================
   REAL-TIME COUNTER
================================================ */
function updateCounter() {
  const now  = new Date();
  const diff = now - START_DATE;

  const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs  = Math.floor((diff % (1000 * 60)) / 1000);

  const el = id => document.getElementById(id);
  if (el('cnt-days'))  el('cnt-days').textContent  = days;
  if (el('cnt-hours')) el('cnt-hours').textContent = String(hours).padStart(2, '0');
  if (el('cnt-mins'))  el('cnt-mins').textContent  = String(mins).padStart(2, '0');
  if (el('cnt-secs'))  el('cnt-secs').textContent  = String(secs).padStart(2, '0');
  if (el('nav-day'))   el('nav-day').textContent   = `Day ${days}`;
}
updateCounter();
setInterval(updateCounter, 1000);


/* ================================================
   SMOOTH SCROLL HELPER
================================================ */
function smoothScroll(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}


/* ================================================
   VOICE NOTE — PLAY TOGGLE
================================================ */
let voicePlaying = false;

function playVoiceNote(btn) {
  const txt = document.getElementById('voiceText');
  if (!voicePlaying) {
    voicePlaying = true;
    btn.textContent = '⏸';
    btn.style.background = 'linear-gradient(135deg,#ff8c00,#ffd700)';
    txt.style.display = 'block';
    // trigger fade-in
    requestAnimationFrame(() => txt.classList.add('show'));
  } else {
    voicePlaying = false;
    btn.textContent = '▶';
    btn.style.background = '';
    txt.classList.remove('show');
    setTimeout(() => { txt.style.display = 'none'; }, 600);
  }
}


/* ================================================
   LETTER — OPEN ANIMATION
================================================ */
let letterOpened = false;

function openLetter() {
  if (letterOpened) return;
  letterOpened = true;

  const envWrap = document.getElementById('envelopeWrap');
  const envIcon = document.getElementById('envIcon');
  const content = document.getElementById('letterContent');

  envIcon.textContent = '📬';
  envIcon.style.transform = 'rotate(-15deg) scale(1.2)';

  setTimeout(() => {
    envWrap.style.opacity   = '0';
    envWrap.style.transform = 'scale(0.9)';
    envWrap.style.transition = 'all .5s';

    setTimeout(() => {
      envWrap.style.display = 'none';
      content.style.display = 'block';

      const paras = content.querySelectorAll('.letter-text p');
      paras.forEach((p, i) => {
        setTimeout(() => p.classList.add('revealed'), 300 + i * 450);
      });

      const sig = document.getElementById('letterSig');
      if (sig) {
        setTimeout(() => sig.classList.add('revealed'), 300 + paras.length * 450);
      }
    }, 500);
  }, 400);
}


/* ================================================
   FLOATING HEARTS — on flip card click
================================================ */
function spawnHearts(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top  + rect.height / 2;
  const emojis = ['❤️', '🧡', '💛', '💕', '🔥'];

  for (let i = 0; i < 7; i++) {
    const h = document.createElement('div');
    h.className = 'heart-float';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.cssText = `
      font-size: ${1 + Math.random() * 0.8}rem;
      left: ${cx + (Math.random() - 0.5) * 100}px;
      top:  ${cy}px;
      animation-delay: ${Math.random() * 0.3}s;
      animation-duration: ${1.2 + Math.random() * 0.8}s;
    `;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 2500);
  }
}


/* ================================================
   FIREWORKS FINALE
================================================ */
function triggerFinale() {
  const wrap   = document.getElementById('fwWrap');
  const finale = document.getElementById('finaleMsg');
  const colors = ['#FF4500','#FF6B35','#FFD700','#FF69B4','#00CED1','#FF1493','#FFA500'];

  wrap.style.display = 'block';

  // particle bursts
  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const fw = document.createElement('div');
      fw.className = 'fw';
      fw.style.cssText = `
        left: ${Math.random() * window.innerWidth}px;
        top:  ${Math.random() * window.innerHeight}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        box-shadow: 0 0 6px 2px currentColor;
        animation: heartUp ${0.4 + Math.random() * 1.2}s ease forwards;
      `;
      wrap.appendChild(fw);
      setTimeout(() => fw.remove(), 2000);
    }, i * 40);
  }

  // floating emojis
  const emojis = ['❤️','🧡','💛','✨','🔥','💕','🌟'];
  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'heart-float';
      h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      h.style.cssText = `
        font-size: ${2 + Math.random() * 2}rem;
        left: ${Math.random() * window.innerWidth}px;
        top:  ${window.innerHeight}px;
        animation-duration: ${2 + Math.random() * 2}s;
      `;
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 5000);
    }, i * 80);
  }

  // show finale message
  setTimeout(() => finale.classList.add('show'), 1500);
  setTimeout(() => {
    finale.classList.remove('show');
    wrap.style.display = 'none';
  }, 5500);
}


/* ================================================
   MUSIC TOGGLE
   🔧 Taruh file musik kamu di assets/audio/music.mp3
================================================ */
let musicOn = false;

function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const btn   = document.getElementById('musicBtn');

  if (!musicOn) {
    audio.volume = 0.3;
    audio.play()
      .then(() => {
        musicOn = true;
        btn.textContent = '♫ Playing';
        btn.classList.add('playing');
      })
      .catch(() => {
        alert('Taruh file musik di assets/audio/music.mp3 dulu ya!');
      });
  } else {
    audio.pause();
    musicOn = false;
    btn.textContent = '♫ Music';
    btn.classList.remove('playing');
  }
}
