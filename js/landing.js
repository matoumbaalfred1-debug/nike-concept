/* ══════════════════════════════════════════════════════════
   LANDING — DUST PARTICLES
══════════════════════════════════════════════════════════ */
const dustEl = document.getElementById('dust');
for (let i = 0; i < 35; i++) {
  const d = document.createElement('div');
  d.classList.add('dust-p');
  const dur = 10 + Math.random() * 20;
  d.style.cssText = `left:${Math.random()*100}%;bottom:${Math.random()*30}%;--dx:${(Math.random()-0.5)*60}px;animation-duration:${dur}s;animation-delay:${Math.random()*dur}s;opacity:0;width:${Math.random()>0.5?'1px':'2px'};height:${Math.random()>0.5?'1px':'2px'};`;
  dustEl.appendChild(d);
}

/* ENERGY LINES */
const energyEl = document.getElementById('energy');
for (let i = 0; i < 5; i++) {
  const l = document.createElement('div');
  l.classList.add('e-line');
  const w = 30 + Math.random() * 50;
  l.style.cssText = `top:${20+Math.random()*70}%;left:${Math.random()*60}%;width:${w}vw;animation-duration:${3+Math.random()*4}s;animation-delay:${Math.random()*6}s;opacity:0;`;
  energyEl.appendChild(l);
}

/* HERO EYEBROW */
setTimeout(() => {
  const ey = document.getElementById('hero-eyebrow');
  if (ey) { ey.style.transition = 'opacity 1s'; ey.style.opacity = '0.7'; }
}, 600);

/* SHOE PARALLAX */
const shoeEl = document.getElementById('shoe-hero');
document.addEventListener('mousemove', e => {
  if (viewLanding.style.display === 'none') return;
  const nx = (e.clientX / window.innerWidth  - 0.5);
  const ny = (e.clientY / window.innerHeight - 0.5);
  if (shoeEl) {
    shoeEl.style.transform = `translate(-50%, -42%) rotate(${-8 + nx*4}deg) translateX(${nx*18}px) translateY(${ny*10}px)`;
  }
});

/* SCROLL ENGINE */
const maxScroll = document.body.scrollHeight - window.innerHeight;
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function smoothstep(a,b,t){ t=clamp((t-a)/(b-a),0,1); return t*t*(3-2*t); }

const cards = ['card-1','card-2','card-3','card-4'];
const cardRanges = [[0.08,0.30],[0.30,0.52],[0.52,0.78],[0.78,1.00]];

window.addEventListener('scroll', onScroll, { passive: true });
function onScroll() {
  if (viewLanding.style.display === 'none') return;
  const p = clamp(window.scrollY / maxScroll, 0, 1);
  document.getElementById('progress').style.setProperty('--prog', (p*100)+'%');
  document.getElementById('scroll-hint').style.opacity = Math.max(0, 1 - p * 12);

  const shoeOpacity = 1 - smoothstep(0.04, 0.18, p);
  if (shoeEl) {
    shoeEl.style.opacity = shoeOpacity;
    shoeEl.style.visibility = shoeOpacity <= 0.01 ? 'hidden' : 'visible';
    shoeEl.style.filter = `drop-shadow(0 40px 80px rgba(230,48,34,${0.25*shoeOpacity})) blur(${smoothstep(0.04,0.18,p)*8}px)`;
  }

  // Changer la couleur de JUST / IT au scroll pour rester lisible sur le logo
  const heroTitleEl = document.getElementById('hero-title');
  if (heroTitleEl) {
    const lines = heroTitleEl.querySelectorAll('.line span');
    // overlapT = 1 quand logo superpose le texte, 0 sinon
    const overlapT = smoothstep(0.01, 0.07, p) * (1 - smoothstep(0.11, 0.18, p));
    // blanc -> rouge vif quand overlap, retour blanc ensuite
    const r = Math.round(245 + (230 - 245) * overlapT);
    const g = Math.round(244 + (48  - 244) * overlapT);
    const b = Math.round(240 + (34  - 240) * overlapT);
    const shadow = overlapT > 0.05
      ? `0 2px 20px rgba(0,0,0,0.95), 0 0 40px rgba(0,0,0,0.8)`
      : `0 2px 32px rgba(0,0,0,0.5)`;
    lines.forEach((s, i) => {
      if (i === 1) { s.style.color = 'var(--red)'; return; } // "DO" reste rouge
      s.style.color = `rgb(${r},${g},${b})`;
      s.style.textShadow = shadow;
    });
  }

  const heroOp = 1 - smoothstep(0.04, 0.14, p);
  ['hero-title','hero-sub','hero-eyebrow'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.opacity = heroOp * (id === 'hero-eyebrow' ? 0.7 : 1);
  });

  const bg = document.getElementById('bg');
  if (p < 0.30)      bg.style.background = '#080808';
  else if (p < 0.52) bg.style.background = '#0c0808';
  else if (p < 0.78) bg.style.background = '#090909';
  else               bg.style.background = '#0a0404';

  cardRanges.forEach(([from, to], i) => {
    const el = document.getElementById(cards[i]);
    if (!el) return;
    const local = (p - from) / (to - from);
    const fadeIn  = smoothstep(0, 0.12, local);
    const fadeOut = smoothstep(0.82, 1.00, local);
    const op = fadeIn * (1 - fadeOut);
    el.style.opacity = op;
    el.style.pointerEvents = op > 0.3 ? 'all' : 'none';
    const dy = (1 - fadeIn) * 40 - fadeOut * 30;
    el.style.transform = el.id === 'card-2'
      ? `translateY(calc(-50% + ${dy}px))`
      : el.id === 'card-4'
      ? `translate(-50%, calc(-50% + ${dy}px))`
      : `translateY(${dy}px)`;
    if (op > 0.5) document.getElementById('section-num').textContent = `0${i+1} / 04`;
  });
  if (p < 0.08) document.getElementById('section-num').textContent = '01 / 04';

  const energyLines = energyEl.querySelectorAll('.e-line');
  const atTransition = cardRanges.some(([from]) => Math.abs(p - from) < 0.03);
  energyLines.forEach(l => { l.style.opacity = atTransition ? '0.8' : '0'; });
}
onScroll();
