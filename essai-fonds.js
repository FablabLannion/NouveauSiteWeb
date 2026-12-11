/* =========================================================
   ESSAI — Variante B : photo de fond tirée au hasard à chaque chargement
   Fichier temporaire, à supprimer ou à renommer après choix.
   - Photos du FabLab : extraites du montage image/background.png (basse définition,
     ~330 px de large) → À FOURNIR : originaux en haute définition.
   - Photos libres : Wikimedia Commons ; le crédit affiché est exigé par les licences
     CC BY / CC BY-SA (auteur, licence, source, mention de modification).
========================================================= */
(function () {
  var D = 'image/accueil/';
  var FONDS = [
    // --- Photos du FabLab (à remplacer par les originaux HD) ---
    { img: 'fablab-soudure.webp', alt: 'Deux personnes soudent à l’arc, masques sur le visage, à l’atelier du FabLab.', auteur: 'FabLab Lannion' },
    { img: 'fablab-tricot.webp', alt: 'Machine à tricoter fabriquée au FabLab, avec une bobine de fil bleu.', auteur: 'FabLab Lannion' },
    { img: 'fablab-laser.webp', alt: 'Une bénévole pilote la découpeuse laser du FabLab.', auteur: 'FabLab Lannion' },
    { img: 'fablab-electronique.webp', alt: 'Montage électronique sur un établi, entre maquettes en bois découpé.', auteur: 'FabLab Lannion' },
    { img: 'fablab-reparation-pc.webp', alt: 'Réparation d’un ordinateur portable ouvert sur l’établi.', auteur: 'FabLab Lannion' },
    // --- Photos libres (Wikimedia Commons) ---
    { img: 'repair-cafe', hd: true, cadre: 'cadre-haut', alt: 'Un repair café animé : des bénévoles et des visiteurs réparent ensemble des objets.',
      auteur: 'Karen Blakeman', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.fr',
      source: 'https://commons.wikimedia.org/wiki/File:Busy_day_at_Reading_Repair_Cafe.jpg' },
    { img: 'couture', hd: true, alt: 'Atelier de réparation textile avec une machine à coudre ancienne.',
      auteur: 'Karen Blakeman', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.fr',
      source: 'https://commons.wikimedia.org/wiki/File:Reading_Repair_Cafe_-_Textiles_and_Sewing_Repairs.jpg' },
    { img: 'robotique-filles', hd: true, cadre: 'cadre-haut', alt: 'Deux jeunes filles programment un petit robot sur une table de jeu.',
      auteur: 'Georgia National Guard', licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/deed.fr',
      source: 'https://commons.wikimedia.org/wiki/File:Robotics_Camp_2018_(41276792080).jpg' },
    { img: 'robotique-enfants', hd: true, cadre: 'cadre-haut', alt: 'Des enfants découvrent la programmation d’un robot devant un ordinateur.',
      auteur: 'EU2017EE Estonian Presidency', licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/deed.fr',
      source: 'https://commons.wikimedia.org/wiki/File:Tallinn_Digital_Summit._Introduction_for_elementary_school_children_to_coding_through_a_robotics_programme_(36662719824).jpg' },
    { img: 'laser-flocons', hd: true, alt: 'Une découpeuse laser grave des flocons de neige dans une plaque de bois.',
      auteur: 'Andy Dingley', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
      source: 'https://commons.wikimedia.org/wiki/File:Laser_cutting_snowflakes.jpg' },
    { img: 'impression-3d', hd: true, alt: 'Gros plan sur la buse d’une imprimante 3D en train d’imprimer.',
      auteur: 'Subhashish Panigrahi', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
      source: 'https://commons.wikimedia.org/wiki/File:Printing_with_a_3D_printer_at_Makers_Party_Bangalore_2013_11.JPG' },
    { img: 'imprimantes-3d', hd: true, alt: 'Étagères d’imprimantes 3D et de bobines de filament dans un atelier partagé.',
      auteur: 'Majabojarska', licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/deed.fr',
      source: 'https://commons.wikimedia.org/wiki/File:3D_printer_farm_at_Hackerspace_Wroc%C5%82aw.jpg' }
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

  function lien(texte, url) {
    var a = document.createElement('a');
    a.href = url; a.textContent = texte;
    return a;
  }

  function afficher(i) {
    var f = FONDS[i];
    img.className = 'hero-b__fond' + (f.cadre ? ' ' + f.cadre : '');
    img.alt = f.alt;
    if (f.hd) {
      img.srcset = D + f.img + '-960.webp 960w, ' + D + f.img + '-1920.webp 1920w';
      img.sizes = '100vw';
      img.src = D + f.img + '-1920.webp';
    } else {
      img.removeAttribute('srcset'); img.removeAttribute('sizes');
      img.src = D + f.img;
    }
    credit.replaceChildren('Photo : ' + f.auteur);
    if (f.licence) {
      credit.append(' – ', lien(f.licence, f.licenceUrl), ', via ', lien('Wikimedia Commons', f.source), ' (recadrée)');
    }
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
