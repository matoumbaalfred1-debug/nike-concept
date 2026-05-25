# Nike — Move with Intention 🏃

> Concept web Nike — landing page cinématique + boutique interactive

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 📁 Structure du projet

```
nike-project/
│
├── index.html              # Point d'entrée principal
│
├── css/
│   ├── base.css            # Reset, variables CSS, keyframes globaux
│   ├── transition.css      # Overlay de transition entre les deux vues
│   ├── landing.css         # Landing page (nav, hero, cards, dust, énergie)
│   ├── shop.css            # Page boutique (nav, hero carousel, filtres, grille)
│   ├── modal.css           # Modal produit (détail, couleurs, tailles)
│   └── responsive.css      # Media queries (tablet ≤900px, mobile ≤600px, small ≤380px)
│
└── js/
    ├── transition.js       # Logique de navigation Landing ↔ Shop
    ├── landing.js          # Dust particles, parallax souris, scroll engine
    ├── shop.js             # Hero carousel, filtres, rendu de la grille
    └── modal.js            # Ouverture/fermeture modal, sélection couleur & taille
```

---

## ✨ Fonctionnalités

### Landing Page
- **Scroll cinématique** sur 700vh avec 4 sections animées au scroll
- **Parallax souris** sur le logo/image hero
- **Particules de poussière** animées en arrière-plan
- **Lignes d'énergie** aux transitions de sections
- **Texte JUST DO IT** qui change de couleur dynamiquement selon la position du scroll
- Transition fluide 3 panneaux rouges vers la boutique

### Boutique
- **Hero carousel** full-bleed avec 12 slides, navigation dots, swipe tactile et barre de progression
- **Filtres par catégorie** : Jordan, Air Max, Dunk, Lifestyle, Running
- **Grille de 20 modèles** avec animations d'entrée
- Section "Trois Icônes" avec cartes stylisées et effet hover 3D

### Modal Produit
- **Bottom sheet** sur mobile, modal centré sur desktop
- **Changement de couleur** de la chaussure via filtre CSS (`hue-rotate` + `saturate`)
- Étoiles de notation, texte descriptif par modèle
- Sélection de taille EU 38→46
- Scrollbar personnalisée orange/jaune

### Responsive
- ✅ Desktop (> 900px)
- ✅ Tablet (≤ 900px)
- ✅ Mobile (≤ 600px) — bottom sheet modal, grille 2 colonnes, cartes icônes horizontales
- ✅ Très petit écran (≤ 380px)

---

## 🚀 Lancer le projet

Aucune dépendance, aucun build requis.

```bash
# Cloner le repo
git clone https://github.com/matoumbaalfred1-debug/nike-concept.git
cd nike-concept

# Ouvrir directement dans le navigateur
open index.html

# Ou avec un serveur local
npx serve .
# ou
python3 -m http.server 8080
```

> ⚠️ Les fichiers JS utilisent `fetch` implicitement via les imports CSS — ouvre via un serveur local pour éviter les erreurs CORS sur certains navigateurs.

---

## 🎨 Stack technique

| Technologie | Usage |
|---|---|
| HTML5 sémantique | Structure des deux vues |
| CSS custom properties | Thème cohérent (couleurs, typo) |
| CSS Animations & Transitions | Scroll engine, hover effects |
| CSS `hue-rotate` / `filter` | Changement de couleur des chaussures |
| Vanilla JavaScript | Toute la logique interactive |
| `requestAnimationFrame` | Barre de progression carousel |
| Google Fonts | Bebas Neue, Crimson Pro, Barlow Condensed, Inter |

---

## 📸 Crédits images

Photos via [Unsplash](https://unsplash.com) et [Pexels](https://pexels.com).  
Projet concept non officiel — Nike® est une marque déposée de Nike, Inc.
