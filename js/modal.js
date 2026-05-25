/* ══════════════════════════════════════════════════════════
   PRODUCT MODAL LOGIC
══════════════════════════════════════════════════════════ */
const sizes = [38, 39, 40, 41, 42, 43, 44, 45, 46];
let modalSelectedSize = null;
let modalSelectedColor = 0;

function openModal(sneaker) {
  // Image
  const modalImg = document.getElementById('modal-img');
  modalImg.src = sneaker.img;
  modalImg.alt = sneaker.name;
  modalImg.style.filter = 'none';
  modalImg.style.opacity = '1';
  // Text
  document.getElementById('modal-eyebrow').textContent = sneaker.eyebrow || sneaker.cat;
  document.getElementById('modal-name').textContent = sneaker.name;
  // Stars
  const rating = sneaker.rating || 4.5;
  let starsHtml = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) starsHtml += '<span class="star">★</span>';
    else if (i - rating < 1) starsHtml += '<span class="star half">★</span>';
    else starsHtml += '<span class="star" style="color:#e2e8f0">★</span>';
  }
  document.getElementById('modal-stars').innerHTML = starsHtml;
  document.getElementById('modal-rating-num').textContent = rating.toFixed(1);
  document.getElementById('modal-desc').textContent = sneaker.desc || sneaker.sub || '';
  // Colors
  modalSelectedColor = 0;
  const colorsEl = document.getElementById('modal-colors');
  colorsEl.innerHTML = (sneaker.colors || ['#080808','#f5f4f0','#e63022']).map((c, i) =>
    `<div class="color-swatch ${i===0?'active':''}" style="background:${c}" data-idx="${i}" onclick="selectColor(this, '${sneaker.img}')"></div>`
  ).join('');
  // Sizes
  modalSelectedSize = null;
  const sizesEl = document.getElementById('modal-sizes');
  sizesEl.innerHTML = sizes.map(s =>
    `<button class="size-btn" data-size="${s}" onclick="selectSize(this)">${s}</button>`
  ).join('');
  // Open
  document.getElementById('modal-backdrop').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// Table de correspondance couleur hex → filtre CSS hue-rotate
function hexToFilter(hex) {
  // On convertit la couleur hex en HSL pour calculer le hue-rotate à appliquer
  hex = hex.replace('#','');
  const r = parseInt(hex.slice(0,2),16)/255;
  const g = parseInt(hex.slice(2,4),16)/255;
  const b = parseInt(hex.slice(4,6),16)/255;
  const max = Math.max(r,g,b), min = Math.min(r,g,b);
  let h = 0;
  if (max !== min) {
    const d = max - min;
    if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
    else if (max === g) h = ((b - r) / d + 2) / 6;
    else h = ((r - g) / d + 4) / 6;
  }
  const targetHue = Math.round(h * 360);
  const s = max === min ? 0 : (max - min) / (max < 0.5 ? max + min : 2 - max - min);
  const l = (max + min) / 2;

  // Couleur de base de l'image ≈ neutre (hue ~30°, chaussures souvent beige/blanc)
  // On calcule la rotation nécessaire
  const baseHue = 30;
  const rotate = targetHue - baseHue;

  // Cas spéciaux : noir/blanc/gris → désaturer
  if (l < 0.12) return 'brightness(0.35) saturate(0.2)';
  if (l > 0.88 && s < 0.15) return 'brightness(1.15) saturate(0.3)';
  if (s < 0.12) return `brightness(${0.5 + l * 0.8}) saturate(0.2)`;

  return `hue-rotate(${rotate}deg) saturate(${1.2 + s * 1.5}) brightness(${0.85 + l * 0.25})`;
}

function selectColor(el, baseImg) {
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  const color = el.style.background;
  const img = document.getElementById('modal-img');
  // Flash d'animation
  img.style.opacity = '0.7';
  setTimeout(() => {
    img.style.filter = hexToFilter(color) + ' drop-shadow(0 12px 28px rgba(0,0,0,0.18))';
    img.style.opacity = '1';
  }, 80);
}

function selectSize(el) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  modalSelectedSize = el.dataset.size;
}



function closeModal(e) {
  if (e.target === document.getElementById('modal-backdrop')) closeModalBtn();
}
function closeModalBtn() {
  document.getElementById('modal-backdrop').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModalBtn(); });
