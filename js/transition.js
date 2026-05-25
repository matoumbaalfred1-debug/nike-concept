/* ══════════════════════════════════════════════════════════
   TRANSITION LOGIC
══════════════════════════════════════════════════════════ */
const overlay = document.getElementById('transition-overlay');
const viewLanding = document.getElementById('view-landing');
const viewShop    = document.getElementById('view-shop');

function goToShop() {
  // 1. Panels slide up
  overlay.classList.add('enter');

  // 2. Halfway: swap views
  setTimeout(() => {
    viewLanding.style.display = 'none';
    document.getElementById('progress').style.display = 'none';
    document.getElementById('scroll-hint').style.display = 'none';
    document.getElementById('section-num').style.display = 'none';
    document.getElementById('btn-decouvrir').style.display = 'none';
    viewShop.style.display = 'block';
    // Init shop if first time
    if (!shopInitialized) initShop();
    window.scrollTo(0, 0);
  }, 650);

  // 3. Panels slide down out
  setTimeout(() => {
    overlay.classList.remove('enter');
    overlay.classList.add('exit');
    setTimeout(() => overlay.classList.remove('exit'), 800);
  }, 900);
}

function goToLanding() {
  overlay.classList.add('enter');

  setTimeout(() => {
    viewShop.style.display = 'none';
    viewLanding.style.display = 'block';
    document.getElementById('progress').style.display = 'block';
    document.getElementById('scroll-hint').style.display = 'block';
    document.getElementById('section-num').style.display = 'block';
    document.getElementById('btn-decouvrir').style.display = 'block';
    window.scrollTo(0, 0);
  }, 650);

  setTimeout(() => {
    overlay.classList.remove('enter');
    overlay.classList.add('exit');
    setTimeout(() => overlay.classList.remove('exit'), 800);
  }, 900);
}
