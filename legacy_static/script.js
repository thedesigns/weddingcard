/* =================================================================
   WEDDING INVITATION — JAVASCRIPT
   Fathima Ashraf & MA Muhammad Riswan | August 16, 2026
   ================================================================= */

'use strict';

/* ================================================================
   1. DOOR STAR FIELD
   ================================================================ */
(function createDoorStars() {
  const container = document.getElementById('doorStars');
  if (!container) return;
  for (let i = 0; i < 180; i++) {
    const s = document.createElement('span');
    const size  = Math.random() * 2.8 + 0.8;
    const dur   = (Math.random() * 3 + 2).toFixed(2);
    const delay = (Math.random() * 4).toFixed(2);
    const gold  = Math.random() > 0.65;
    s.style.cssText = `
      position:absolute;
      left:${(Math.random() * 100).toFixed(2)}%;
      top:${(Math.random() * 100).toFixed(2)}%;
      width:${size}px; height:${size}px;
      border-radius:50%;
      background:${gold ? `rgba(212,175,55,${(Math.random()*.7+.3).toFixed(2)})` : `rgba(255,255,255,${(Math.random()*.5+.2).toFixed(2)})`};
      animation:starTwinkle ${dur}s ease-in-out ${delay}s infinite;
      pointer-events:none;
    `;
    container.appendChild(s);
  }
  // Inject keyframe once
  const st = document.createElement('style');
  st.textContent = `@keyframes starTwinkle{0%,100%{opacity:.15;transform:scale(.7);}50%{opacity:1;transform:scale(1.25);}}`;
  document.head.appendChild(st);
})();


/* ================================================================
   2. DOOR OPEN ANIMATION
   ================================================================ */
const doorSection = document.getElementById('doorSection');
const doorWrapper = document.getElementById('doorWrapper');
const doorPrompt  = document.getElementById('doorPrompt');
const mainContent = document.getElementById('mainContent');
let doorsOpened = false;

function openDoors(e) {
  if (doorsOpened) return;
  doorsOpened = true;

  // Immediately activate audio in direct user gesture
  if (bgMusic) {
    bgMusic.muted = false;
    bgMusic.volume = 0.35;
    bgMusic.play()
      .then(() => setMusicUI(true))
      .catch(err => {
        console.warn('HTML5 audio play blocked, launching synth fallback:', err);
        startSynthNasheed();
      });
  } else {
    startSynthNasheed();
  }

  doorWrapper.classList.add('open');
  if (doorPrompt) { doorPrompt.style.opacity = '0'; doorPrompt.style.pointerEvents = 'none'; }

  // Allow 3D doors to swing open for 1.6s before revealing inner card
  setTimeout(() => {
    doorSection.classList.add('opened');
    mainContent.classList.add('visible');
    initParticles();
    // Trigger hero section animations
    document.querySelectorAll('#heroSection [data-anim]').forEach((el, i) => {
      setTimeout(() => el.classList.add('vis'), i * 180 + 100);
    });
    // Start scroll-observer for the rest
    startScrollObserver();
    // Start falling petals
    startPetals();
  }, 1600);
}

doorSection.addEventListener('click',      openDoors);
doorSection.addEventListener('touchstart', openDoors, { passive: true });


/* ================================================================
   3. PARTICLE CANVAS  (background star field in main)
   ================================================================ */
let pCanvas, pCtx, pList = [];

function initParticles() {
  pCanvas = document.getElementById('particleCanvas');
  if (!pCanvas) return;
  pCtx = pCanvas.getContext('2d');

  function resize() {
    pCanvas.width  = window.innerWidth;
    pCanvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); pList = []; buildParticles(); });
  buildParticles();
  animateParticles();
}

function buildParticles() {
  const count = Math.min(130, Math.floor(window.innerWidth * window.innerHeight / 7500));
  for (let i = 0; i < count; i++) {
    pList.push({
      x: Math.random() * pCanvas.width,
      y: Math.random() * pCanvas.height,
      r: Math.random() * 1.8 + 0.4,
      a: Math.random() * 0.65 + 0.1,
      da: Math.random() > .5 ? 1 : -1,
      sp: Math.random() * 0.004 + 0.002,
      vx:(Math.random() - .5) * .25,
      vy:(Math.random() - .5) * .25,
      gold: Math.random() > .7
    });
  }
}

function animateParticles() {
  if (!pCtx) return;
  pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
  pList.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    p.a += p.sp * p.da;
    if (p.a >= .75) p.da = -1;
    if (p.a <= .08) p.da = 1;
    if (p.x < 0) p.x = pCanvas.width;
    if (p.x > pCanvas.width) p.x = 0;
    if (p.y < 0) p.y = pCanvas.height;
    if (p.y > pCanvas.height) p.y = 0;
    pCtx.beginPath();
    pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    pCtx.fillStyle = p.gold
      ? `rgba(212,175,55,${p.a})`
      : `rgba(255,255,255,${p.a})`;
    pCtx.fill();
  });
  requestAnimationFrame(animateParticles);
}


/* ================================================================
   4. SCROLL OBSERVER  (fade / slide animations)
   ================================================================ */
function startScrollObserver() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  // Observe everything with data-anim (excluding hero which we did manually)
  document.querySelectorAll('[data-anim]:not(#heroSection [data-anim])').forEach(el => {
    obs.observe(el);
  });
}


/* ================================================================
   5. COUNTDOWN TIMER
   ================================================================ */
(function initCountdown() {
  const weddingTime = new Date('2026-08-16T11:00:00+05:30').getTime();

  function tick() {
    const diff = weddingTime - Date.now();
    const pad  = n => String(Math.max(0, n)).padStart(2, '0');

    if (diff <= 0) {
      ['cdDays','cdHrs','cdMin','cdSec'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '00';
      });
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hrs  = Math.floor((diff % 86400000) / 3600000);
    const min  = Math.floor((diff % 3600000)  / 60000);
    const sec  = Math.floor((diff % 60000)    / 1000);

    const d = document.getElementById('cdDays');
    const h = document.getElementById('cdHrs');
    const m = document.getElementById('cdMin');
    const s = document.getElementById('cdSec');

    if (d) d.textContent = pad(days);
    if (h) h.textContent = pad(hrs);
    if (m) m.textContent = pad(min);
    if (s) s.textContent = pad(sec);
  }

  tick();
  setInterval(tick, 1000);
})();


/* ================================================================
   6. BACKGROUND MUSIC  — robust implementation
   ================================================================ */
const bgMusic   = document.getElementById('bgMusic');
const musicBtn  = document.getElementById('musicBtn');
const musicIcon = document.getElementById('musicIcon');
const musicPrompt     = document.getElementById('musicPrompt');
const musicPromptClose= document.getElementById('musicPromptClose');
let musicPlaying = false;
let audioReady   = false;   // true once a source has loaded successfully

/* ── helper: update button state ──────────────────────────────── */
function setMusicUI(playing) {
  musicPlaying = playing;
  if (!musicBtn) return;
  if (playing) {
    musicIcon.textContent = '♪';
    musicBtn.classList.add('playing');
    musicBtn.title = 'Pause nasheed';
    if (musicPrompt) musicPrompt.style.display = 'none';
  } else {
    musicIcon.textContent = '♫';
    musicBtn.classList.remove('playing');
    musicBtn.title = 'Play nasheed';
  }
}

/* ── show the "tap to play" prompt ───────────────────────────── */
function showMusicPrompt() {
  if (musicPrompt) {
    musicPrompt.style.display = 'flex';
    // auto-hide after 8 s
    setTimeout(() => { if (musicPrompt) musicPrompt.style.display = 'none'; }, 8000);
  }
}

/* ================================================================
   WEB AUDIO API FALLBACK SYNTH (Guarantees Sound on All Devices)
   ================================================================ */
let audioCtx = null;
let synthTimer = null;
let synthActive = false;

function startSynthNasheed() {
  if (synthActive) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    synthActive = true;
    setMusicUI(true);

    const notes = [293.66, 329.63, 349.23, 440.00, 523.25, 587.33]; // D-minor pentatonic
    let idx = 0;

    function playChime() {
      if (!synthActive || !audioCtx) return;
      const osc  = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = notes[idx % notes.length];
      idx++;

      gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.5);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 2.6);

      synthTimer = setTimeout(playChime, 1800 + Math.random() * 800);
    }
    playChime();
  } catch (e) {
    console.warn('Synth playback error:', e);
  }
}

function stopSynthNasheed() {
  synthActive = false;
  if (synthTimer) clearTimeout(synthTimer);
  setMusicUI(false);
}

/* ── called after door opens (user gesture → autoplay allowed) ─ */
function tryPlayMusic() {
  if (!bgMusic) {
    startSynthNasheed();
    return;
  }
  bgMusic.volume = 0.35;
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => { setMusicUI(true); })
      .catch(err => {
        console.warn('MP3 playback blocked, starting synth fallback:', err.message);
        startSynthNasheed();
      });
  }
}

/* ── audio event listeners ────────────────────────────────────── */
if (bgMusic) {
  bgMusic.addEventListener('canplaythrough', () => { audioReady = true; });

  bgMusic.addEventListener('error', () => {
    console.warn('MP3 source failed — Web Audio API synth ready on tap');
  });

  bgMusic.addEventListener('ended', () => setMusicUI(false));
  bgMusic.addEventListener('pause', () => {
    if (!bgMusic.ended && !synthActive) setMusicUI(false);
  });
}

/* ── music button click ───────────────────────────────────────── */
if (musicBtn) {
  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (musicPlaying || synthActive) {
      if (bgMusic) bgMusic.pause();
      stopSynthNasheed();
    } else {
      if (bgMusic && !bgMusic.error) {
        bgMusic.volume = 0.35;
        bgMusic.play()
          .then(() => setMusicUI(true))
          .catch(() => startSynthNasheed());
      } else {
        startSynthNasheed();
      }
    }
  });
}

/* ── close prompt ─────────────────────────────────────────────── */
if (musicPromptClose) {
  musicPromptClose.addEventListener('click', () => {
    if (musicPrompt) musicPrompt.style.display = 'none';
  });
}


/* ================================================================
   7. MAP TABS
   ================================================================ */
(function initMapTabs() {
  const tabs   = document.querySelectorAll('.m-tab');
  const panels = document.querySelectorAll('.map-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.target;
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });
})();


/* ================================================================
   8. FALLING ROSE PETALS
   ================================================================ */
// Inject petal keyframe
(function injectPetalStyle() {
  const st = document.createElement('style');
  st.textContent = `
    @keyframes petalFall {
      0%   { transform:translateY(-20px) rotate(0deg)   translateX(0);     opacity:.8; }
      50%  { transform:translateY(50vh)  rotate(180deg) translateX(25px);  opacity:.7; }
      100% { transform:translateY(110vh) rotate(360deg) translateX(-20px); opacity:0; }
    }
    .falling-petal {
      position:fixed; top:-30px; pointer-events:none; z-index:2;
      border-radius:50% 40% 50% 40%;
      animation:petalFall linear forwards;
    }
  `;
  document.head.appendChild(st);
})();

function spawnPetal() {
  if (!mainContent.classList.contains('visible')) return;
  const p   = document.createElement('div');
  const sz  = Math.random() * 10 + 5;
  const dur = (Math.random() * 8 + 7).toFixed(1);
  const gold= Math.random() > .55;

  p.className = 'falling-petal';
  p.style.cssText = `
    left:${(Math.random() * 100).toFixed(1)}vw;
    width:${sz}px; height:${sz * 0.8}px;
    background:${gold
      ? `radial-gradient(circle,rgba(212,175,55,.65),rgba(180,140,20,.3))`
      : `radial-gradient(circle,rgba(190,50,80,.55),rgba(140,0,50,.25))`};
    animation-duration:${dur}s;
  `;
  document.body.appendChild(p);
  setTimeout(() => p.remove(), parseFloat(dur) * 1000 + 200);
}

function startPetals() {
  setInterval(spawnPetal, 1800);
}


/* ================================================================
   9. SMOOTH PARALLAX HINT  (very subtle depth on scroll)
   ================================================================ */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const canvas = document.getElementById('particleCanvas');
  if (canvas) canvas.style.transform = `translateY(${y * 0.04}px)`;
}, { passive: true });


/* ================================================================
   DEV INFO
   ================================================================ */
console.log('%c💍 Fathima Ashraf × MA Muhammad Riswan', 'color:#D4AF37;font-size:15px;font-weight:bold;');
console.log('%cAugust 16, 2026  |  بارك الله فيكما', 'color:#9A8870;font-size:12px;');
