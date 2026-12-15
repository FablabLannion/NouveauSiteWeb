/* =========================================================
   ESSAI — Variante B : photo de fond tirée au hasard à chaque chargement
   Fichier temporaire, à supprimer ou à renommer après choix.
   Photos du FabLab Lannion (originaux fournis par l'animateur), recadrées en 3:2 ;
   chaque photo existe en -960 et -1920 (image/accueil/).
========================================================= */
(function () {
  var D = 'image/accueil/';
  var FONDS = [
    { img: 'salle-partagee', alt: 'Dans la grande salle du FabLab, enfants, adultes et seniors travaillent autour de grandes tables.' },
    { img: 'atelier-vue-large', alt: 'Vue de l’atelier du FabLab : des participants soudent des montages électroniques autour des tables.' },
    { img: 'batteries-velo', alt: 'Des participants de tous âges réparent ensemble des batteries de vélo électrique.' },
    { img: 'formation-inkscape', alt: 'Formation à Inkscape : des participants suivent la démonstration projetée sur l’écran de l’atelier.' },
    { img: 'laser-enfant', alt: 'Un enfant place une pièce dans la découpeuse laser du FabLab.' },
    { img: 'soudure-groupe', alt: 'Des bénévoles soudent à l’arc, masque sur le visage, dans l’atelier métal du FabLab.' }
  ];

  var hero = document.getElementById('hero-b');
  var credit = document.getElementById('hero-b-credit');
  if (!hero || !credit) return;

  var CLE = 'essai-fond-precedent';
  function lire() { try { return parseInt(localStorage.getItem(CLE), 10); } catch (e) { return NaN; } }
  function ecrire(i) { try { localStorage.setItem(CLE, String(i)); } catch (e) { /* stockage indisponible */ } }

  var img = document.createElement('img');
  img.decoding = 'async';
  img.setAttribute('fetchpriority', 'high');
  hero.appendChild(img);

  function afficher(i) {
    var f = FONDS[i];
    img.className = 'hero-b__fond';
    img.alt = f.alt;
    img.srcset = D + f.img + '-960.webp 960w, ' + D + f.img + '-1920.webp 1920w';
    img.sizes = '100vw';
    img.src = D + f.img + '-1920.webp';
    credit.textContent = 'Photo : FabLab Lannion';
    ecrire(i);
  }

  // Tirage au hasard, jamais deux fois la même photo d'affilée
  var precedent = lire();
  var i;
  do { i = Math.floor(Math.random() * FONDS.length); } while (FONDS.length > 1 && i === precedent);
  afficher(i);

  // Bouton de la barre d'essai : passer à la photo suivante
  var bouton = document.getElementById('essai-autre-photo');
  if (bouton) {
    bouton.hidden = false;
    bouton.addEventListener('click', function () { i = (i + 1) % FONDS.length; afficher(i); });
  }
})();
