/* ══════════════════════════════════════════════════════════
   SHOP — INIT
══════════════════════════════════════════════════════════ */
let shopInitialized = false;

const sneakers = [
  {id:1,  name:"Air Jordan 1 High OG",  sub:"Chicago — La paire qui a tout commencé.",                    img:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&q=80&auto=format&fit=crop", tag:"icon", cat:"jordan",   eyebrow:"Jordan · 1985", price:190, rating:4.9, colors:["#e63022","#080808","#1a6fc4"], desc:"La Chicago colorway de 1985. Bannie par la NBA, portée par MJ à chaque match malgré les amendes. Elle a changé l'histoire du basketball et de la mode pour toujours."},
  {id:2,  name:"Air Jordan 4 Retro",    sub:"Black Cat — Tinker Hatfield à son sommet.",                  img:"https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80&auto=format&fit=crop", tag:"icon", cat:"jordan",   eyebrow:"Jordan · 1989", price:210, rating:4.8, colors:["#080808","#c8a96e","#2563eb"], desc:"Tinker Hatfield au sommet de son art. Le Black Cat tient son nom du surnom de Michael Jordan — silencieux, précis, implacable. Une Jordan pour les puristes."},
  {id:3,  name:"Air Jordan 3 Retro",    sub:"Fire Red — Première Jordan avec le Jumpman.",                img:"https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&q=80&auto=format&fit=crop", tag:"icon", cat:"jordan",   eyebrow:"Jordan · 1988", price:185, rating:4.7, colors:["#e63022","#f5f4f0","#080808"], desc:"La première Jordan à arborer le Jumpman. Le coloris Fire Red a explosé la culture sneaker en 1988 et reste l'une des releases les plus attendues à chaque retour."},
  {id:4,  name:"Air Jordan 11 Retro",   sub:"Space Jam — Né sur un plateau de tournage.",                 img:"https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80&auto=format&fit=crop", tag:"icon", cat:"jordan",   eyebrow:"Jordan · 1995", price:220, rating:5.0, colors:["#080808","#7c3aed","#f5f4f0"], desc:"Née pour le film Space Jam en 1995. La tige en cuir verni, les lacets argentés, le design épuré — la Jordan 11 reste unanimement considérée comme la plus belle jamais créée."},
  {id:5,  name:"Air Jordan 6 Carmine",  sub:"La Jordan du premier titre NBA de Michael.",                 img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop",    tag:"col",  cat:"jordan",   eyebrow:"Jordan · 1991", price:175, rating:4.8, colors:["#e63022","#f5f4f0","#080808"], desc:"Michael Jordan a remporté son premier titre NBA avec cette paire aux pieds en 1991. Le Carmine reste l'un des colorways les plus chargés d'histoire du sport."},
  {id:6,  name:"Air Force 1 \'07",     sub:"La première sneaker à intégrer la technologie Air.",         img:"https://images.unsplash.com/photo-1584735175315-9d5df23be620?w=800&q=80&auto=format&fit=crop", tag:"icon", cat:"lifestyle", eyebrow:"Lifestyle · 1982", price:110, rating:4.6, colors:["#f5f4f0","#080808","#e63022"], desc:"1982. La première sneaker à intégrer la technologie Air. Passée du parquet à la rue, l'AF1 est devenue l'une des chaussures les plus vendues de l'histoire de Nike."},
  {id:7,  name:"Nike Blazer Mid \'77", sub:"Née sur les courts de basketball en 1972.",                  img:"https://images.unsplash.com/photo-1556906781-9a412961a28f?w=800&q=80&auto=format&fit=crop",   tag:"new",  cat:"lifestyle", eyebrow:"Lifestyle · 1972", price:105, rating:4.5, colors:["#f5f4f0","#c8a96e","#2563eb"], desc:"Née sur les courts de basketball en 1972, avant même la création du Swoosh. Le Blazer Mid incarne l'ADN originel de Nike : simple, robuste, iconique."},
  {id:8,  name:"Nike Court Vision Low", sub:"Un classique revisité pour la vie urbaine.",                 img:"https://images.pexels.com/photos/2300334/pexels-photo-2300334.jpeg?auto=compress&cs=tinysrgb&w=800", tag:"col", cat:"lifestyle", eyebrow:"Lifestyle", price:80, rating:4.3, colors:["#f5f4f0","#080808","#10b981"], desc:"Le style court vintage revisité pour la vie moderne. La Court Vision reprend les codes du basketball old school avec une construction légère et une silhouette propre."},
  {id:9,  name:"Nike Internationalist", sub:"Un classique du running des années 80.",                     img:"https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800", tag:"col", cat:"lifestyle", eyebrow:"Lifestyle · 1982", price:90, rating:4.4, colors:["#c8a96e","#080808","#e63022"], desc:"Un runner des années 80 devenu icône du lifestyle. Légère, colorée, intemporelle — l'Internationalist traverse les décennies sans perdre une once de pertinence."},
  {id:10, name:"Air Max 1",             sub:"1987 — La première fenêtre Air visible au monde.",           img:"https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=80&auto=format&fit=crop", tag:"icon", cat:"airmax",   eyebrow:"Air Max · 1987", price:130, rating:4.7, colors:["#e63022","#f5f4f0","#2563eb"], desc:"1987. Tinker Hatfield a convaincu Phil Knight en un dessin. La première fenêtre Air visible au monde. L'Air Max 1 a littéralement changé la façon dont on pense la chaussure."},
  {id:11, name:"Air Max 95",            sub:"Inspirée de l\'anatomie humaine par Sergio Lozano.",        img:"https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&q=80&auto=format&fit=crop",   tag:"icon", cat:"airmax",   eyebrow:"Air Max · 1995", price:160, rating:4.8, colors:["#080808","#10b981","#fbbf24"], desc:"Sergio Lozano s'est inspiré de l'anatomie humaine — le dos, les muscles, la colonne vertébrale. Choquante à sa sortie, adorée aujourd'hui. L'Air Max 95 ne ressemble à rien d'autre."},
  {id:12, name:"Air Max Plus",          sub:"1998 — Le Tuned Air qui a redéfini la rue.",                 img:"https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=800&q=80&auto=format&fit=crop", tag:"new",  cat:"airmax",   eyebrow:"Air Max · 1998", price:150, rating:4.6, colors:["#080808","#e63022","#c8a96e"], desc:"1998. Le Tuned Air System sous la semelle. Agressif, futuriste, de la rue. Le TN a trouvé son public bien loin des salles de sport et ne l'a jamais quitté."},
  {id:13, name:"Air Max 270",           sub:"La plus grande unité Air jamais conçue pour le lifestyle.",  img:"https://images.pexels.com/photos/4397840/pexels-photo-4397840.jpeg?auto=compress&cs=tinysrgb&w=800", tag:"col", cat:"airmax",   eyebrow:"Air Max · 2018", price:140, rating:4.5, colors:["#f5f4f0","#080808","#7c3aed"], desc:"La plus grande unité Air jamais conçue pour un modèle lifestyle. La 270° d'absorption fait de chaque pas une expérience. Confort maximal, silhouette maximale."},
  {id:14, name:"Air Max Excee",         sub:"L\'héritage Air Max dans une silhouette épurée.",           img:"https://images.pexels.com/photos/2421374/pexels-photo-2421374.jpeg?auto=compress&cs=tinysrgb&w=800", tag:"new", cat:"airmax",   eyebrow:"Air Max", price:100, rating:4.2, colors:["#f5f4f0","#2563eb","#e63022"], desc:"L'héritage Air Max distillé dans une silhouette épurée. L'Excee reprend le meilleur des classiques pour en faire quelque chose de frais, accessible et quotidien."},
  {id:15, name:"Dunk Low Panda",        sub:"Le coloris le plus emblématique de la culture Dunk.",        img:"https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&q=80&auto=format&fit=crop", tag:"icon", cat:"dunk",     eyebrow:"Dunk · 2021", price:110, rating:4.9, colors:["#f5f4f0","#080808","#e63022"], desc:"Noir et blanc. Rien d'autre. Le Panda est devenu en quelques années l'un des colorways les plus reproduits, copiés, désirés de toute l'histoire de la sneaker culture."},
  {id:16, name:"Dunk High Pro",         sub:"Varsity Red — Le retour du haut de la cheville.",            img:"https://images.pexels.com/photos/1464625/pexels-photo-1464625.jpeg?auto=compress&cs=tinysrgb&w=800", tag:"col", cat:"dunk",     eyebrow:"Dunk", price:120, rating:4.5, colors:["#e63022","#f5f4f0","#080808"], desc:"Le Varsity Red au niveau de la cheville. La Dunk High revient aux origines — les terrains de NCAA des années 80 — avec tout le bagage culturel accumulé depuis."},
  {id:17, name:"Dunk Low Univ Blue",    sub:"University Blue — Un coloris devenu légende.",               img:"https://images.pexels.com/photos/1895943/pexels-photo-1895943.jpeg?auto=compress&cs=tinysrgb&w=800", tag:"new", cat:"dunk",     eyebrow:"Dunk · 2021", price:115, rating:4.7, colors:["#2563eb","#f5f4f0","#080808"], desc:"University Blue, colorway légendaire. Lancé en 2021, sold out en secondes. La Dunk Low Univ Blue est devenue une référence absolue de la culture sneaker contemporaine."},
  {id:18, name:"Zoom Pegasus 40",       sub:"Quarante ans d\'innovation au service du running.",         img:"https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80&auto=format&fit=crop", tag:"new",  cat:"running",  eyebrow:"Running", price:135, rating:4.6, colors:["#10b981","#080808","#fbbf24"], desc:"40 ans d'innovation condensés dans une seule chaussure. Le Zoom Air à l'avant, la plateforme solide, la tige légère — le Pegasus reste le runner le plus universel de Nike."},
  {id:19, name:"React Infinity Run",    sub:"Conçu pour réduire les blessures de 52%.",                  img:"https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80&auto=format&fit=crop", tag:"col",  cat:"running",  eyebrow:"Running", price:160, rating:4.7, colors:["#f5f4f0","#e63022","#2563eb"], desc:"Conçu cliniquement pour réduire les blessures de 52% selon les études Nike. La React Infinity Run est une déclaration : la technologie au service de votre durée de vie sportive."},
  {id:20, name:"Air Zoom Tempo NEXT%",  sub:"La technologie des élites, pour tous les coureurs.",         img:"https://images.pexels.com/photos/1032110/pexels-photo-1032110.jpeg?auto=compress&cs=tinysrgb&w=800", tag:"new", cat:"running",  eyebrow:"Running", price:180, rating:4.8, colors:["#080808","#fbbf24","#10b981"], desc:"La technologie des athlètes d'élite, rendue accessible. ZoomX foam, Zoom Air, plaque carbone partielle — le Tempo NEXT% est une fusée dans une chaussure de running."},
];

const tagLabel = { new:'Nouveau', icon:'Icône', col:'Collection' };
const tagClass  = { new:'tag-new', icon:'tag-icon', col:'tag-col' };
let active = 'all', current = 0, timer = null, raf = null, rafStart = null;
const DELAY = 4400;

const heroItems = [
  {name:"Air Max 1",           img:"https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=1400&q=90&auto=format&fit=crop", tag:"icon", cat:"airmax",   eyebrow:"Air Max · 1987",   pos:"center 40%"},
  {name:"Air Jordan 6 Carmine",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&q=90&auto=format&fit=crop",    tag:"col",  cat:"jordan",   eyebrow:"Jordan · 1991",    pos:"center 35%"},
  {name:"Zoom Pegasus 40",     img:"https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1400&q=90&auto=format&fit=crop", tag:"new",  cat:"running",  eyebrow:"Running",           pos:"center 40%"},
  {name:"Nike Blazer Mid '77", img:"https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=1400&q=90&auto=format&fit=crop",   tag:"new",  cat:"lifestyle", eyebrow:"Lifestyle · 1972", pos:"center 45%"},
  {name:"Air Jordan 1 High OG",img:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=1400&q=90&auto=format&fit=crop", tag:"icon", cat:"jordan",   eyebrow:"Jordan · 1985",    pos:"center 38%"},
  {name:"Air Jordan 3 Retro",  img:"https://images.unsplash.com/photo-1617611413968-537a2ba4986d?w=1400&q=90&auto=format&fit=crop", tag:"icon", cat:"jordan",   eyebrow:"Jordan · 1988",    pos:"center 40%"},
  {name:"React Infinity Run",  img:"https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1400&q=90&auto=format&fit=crop", tag:"col",  cat:"running",  eyebrow:"Running",           pos:"center 45%"},
  {name:"Air Jordan 4 Retro",  img:"https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=1400&q=90&auto=format&fit=crop", tag:"icon", cat:"jordan",   eyebrow:"Jordan · 1989",    pos:"center 35%"},
  {name:"Air Max 95",          img:"https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=1400&q=90&auto=format&fit=crop",   tag:"icon", cat:"airmax",   eyebrow:"Air Max · 1995",   pos:"center 40%"},
  {name:"Nike Dunk Low",       img:"https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=1400&q=90&auto=format&fit=crop", tag:"icon", cat:"dunk",     eyebrow:"Dunk · 2021",      pos:"center 35%"},
  {name:"Air Force 1",         img:"https://images.unsplash.com/photo-1731132198530-e4b2dc51d511?w=1400&q=90&auto=format&fit=crop", tag:"icon", cat:"lifestyle",eyebrow:"Lifestyle · 1982", pos:"center 30%"},
  {name:"Air Max Excee",       img:"https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=1400&q=90&auto=format&fit=crop", tag:"new",  cat:"airmax",   eyebrow:"Air Max",          pos:"center 40%"},
];

function initShop() {
  shopInitialized = true;
  const trackEl = document.getElementById('hero-track');
  const dotsEl  = document.getElementById('hero-dots');
  document.getElementById('h-total').textContent = heroItems.length;

  heroItems.forEach((s, i) => {
    const slide = document.createElement('div');
    slide.className = 'hero-slide';
    slide.innerHTML = `<img src="${s.img}" alt="${s.name}" loading="${i < 2 ? 'eager' : 'lazy'}" style="object-position:${s.pos || 'center center'}">`;
    trackEl.appendChild(slide);
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => { goTo(i); resetTimer(); };
    dotsEl.appendChild(dot);
  });

  function updateTrack() { trackEl.style.transform = `translateX(-${current * 100}%)`; }
  function updateDots()  { dotsEl.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i === current)); }
  function updateText(s) {
    const el = document.getElementById('hero-text');
    el.classList.add('out');
    setTimeout(() => {
      document.getElementById('h-eyebrow').textContent = s.eyebrow;
      const words = s.name.split(' ');
      const last = words.pop();
      document.getElementById('h-name').innerHTML = words.join(' ') + ' <span class="grad">' + last + '</span>';
      document.getElementById('h-desc').textContent = s.sub || '';
      document.getElementById('h-cur').textContent = current + 1;
      el.classList.remove('out');
      el.classList.add('in');
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('in')));
    }, 280);
  }
  function goTo(idx) {
    current = ((idx % heroItems.length) + heroItems.length) % heroItems.length;
    updateTrack(); updateDots(); updateText(heroItems[current]);
  }
  function startProgress() {
    cancelAnimationFrame(raf);
    const fill = document.getElementById('hero-bar-fill');
    fill.style.transition = 'none'; fill.style.width = '0%';
    rafStart = performance.now();
    function tick(now) {
      const p = Math.min(((now - rafStart) / DELAY) * 100, 100);
      fill.style.width = p + '%';
      if (p < 100) raf = requestAnimationFrame(tick);
    }
    requestAnimationFrame(() => raf = requestAnimationFrame(tick));
  }
  function resetTimer() {
    clearInterval(timer); startProgress();
    timer = setInterval(() => { goTo(current + 1); startProgress(); }, DELAY);
  }

  document.getElementById('hero-prev').onclick = () => { goTo(current - 1); resetTimer(); };
  document.getElementById('hero-next').onclick = () => { goTo(current + 1); resetTimer(); };

  let dragX = null;
  trackEl.addEventListener('pointerdown', e => { dragX = e.clientX; trackEl.setPointerCapture(e.pointerId); });
  trackEl.addEventListener('pointerup', e => {
    if (dragX === null) return;
    if (Math.abs(e.clientX - dragX) > 48) { goTo(e.clientX < dragX ? current + 1 : current - 1); resetTimer(); }
    dragX = null;
  });

  goTo(0); resetTimer();

  // Grid
  function render() {
    const list = active === 'all' ? sneakers : sneakers.filter(s => s.cat === active);
    document.getElementById('count-label').textContent = list.length + ' silhouette' + (list.length > 1 ? 's' : '');
    document.getElementById('grid').innerHTML = list.map(s => `
      <div class="card" data-cat="${s.cat}" onclick="openModal(sneakers.find(x=>x.id===${s.id}))">
        <div class="card-img">
          <div class="card-tag ${tagClass[s.tag]}">${tagLabel[s.tag]}</div>
          <img src="${s.img}" alt="${s.name}" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-name">${s.name}</div>
          <div class="card-sub">${s.sub}</div>
        </div>
        <div class="card-footer">
          <button class="btn-voir" onclick="event.stopPropagation();openModal(sneakers.find(x=>x.id===${s.id}))"><span>Voir la paire</span></button>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('filter-bar').addEventListener('click', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    active = pill.dataset.cat;
    render();
  });

  render();
}
