// Les cinq survivants : le texte de chaque fiche.
const GENS = [
  ['brutus', 'Brutus', 'Crossfiteur, le tank', 'Un poids de 20 kg comme bouclier, une barre de 20 kg comme épée. Ce n’est pas une lumière.', 'Il encaisse deux fois mieux et attire la horde sur lui. Près d’une barre d’haltères ou d’une caméra, il frappe encore plus fort. Ulti : le mode bête.'],
  ['david', 'David', 'Policier, le chasseur', 'En service au poste de Delémont le jour J, avec Rex.', 'Son chien bloque les zombies, il tire plus fort et plus vite que les autres, et son gilet le protège bien au corps à corps. Ulti : tir à volonté, sans compter les balles.'],
  ['gilbert', 'Gilbert', 'Alcoolique, les dégâts', 'Le dernier client du dernier bistrot. Il a gardé les bouteilles.', 'Redoutable à distance, et ses cocktails Molotov brûlent toute une zone. S’il boit trop, il ne marche plus droit. Ulti : la tournée générale, huit bouteilles d’un coup.'],
  ['octave', 'Octave', 'Conseiller municipal, le voleur', 'Il a toujours su où trouver l’argent des autres.', 'Il dépouille les cadavres, poignarde dans le dos, taxe les bâtiments et peut seul construire un palais. Ulti : il disparaît.'],
  ['sylvane', 'Sylvane', 'Chamane, les soins', 'Elle parle aux arbres. Depuis peu, ils répondent.', 'Ses totems soignent tout le groupe, sa source relève une seule personne. Ulti : la grande guérison.'],
];
const $ = (id) => document.getElementById(id), rang = document.querySelector('.rang');
function montrer(i) {
  const [id, nom, metier, texte, atout] = GENS[i];
  $('fiche-image').src = `img/heros-${id}.jpg`; $('fiche-image').alt = `${nom}, ${metier.toLowerCase()}`;
  $('fiche-nom').textContent = nom; $('fiche-metier').textContent = metier; $('fiche-texte').textContent = texte; $('fiche-atout').textContent = atout;
  [...rang.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
}
GENS.forEach(([id, nom], i) => {
  const b = document.createElement('button'), im = document.createElement('img'), s = document.createElement('span');
  im.src = `img/heros-${id}.jpg`; im.alt = ''; im.loading = 'lazy'; s.textContent = nom; b.append(im, s); b.onclick = () => montrer(i); rang.append(b);
});
montrer(0);

// La chapelle du Vorbourg aux quatre saisons.
const boutons = [...document.querySelectorAll('.choix button')];
boutons.forEach((b) => { b.onclick = () => { $('vue').src = `img/saison-${b.dataset.n}.jpg`; $('vue').alt = `La chapelle du Vorbourg ${b.dataset.nom}`; boutons.forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
addEventListener('load', () => [2, 3, 4].forEach((n) => { new Image().src = `img/saison-${n}.jpg`; }));

// Les liens de reglages.js
const R = window.REGLAGES;
if (R.instagram) { $('reseaux').hidden = false; $('instagram').href = 'https://www.instagram.com/' + R.instagram + '/'; }
if (R.courriel) { $('courriel').hidden = false; $('courriel').href = 'mailto:' + R.courriel; }
if (R.youtube) { const a = document.createElement('a'); a.href = R.youtube; a.className = 'bouton'; a.textContent = 'Voir la bande-annonce sur YouTube'; document.querySelector('.film').replaceChildren(a); }

// Les nouveautés : la même liste que dans le jeu (jouer/version.json, écrit par « npm run site »).
fetch('jouer/version.json', { cache: 'no-cache' }).then((r) => r.json()).then((liste) => {
  const el = (n, texte) => { const e = document.createElement(n); if (texte) e.textContent = texte; return e; };
  const bloc = (v) => { const d = el('div'), ul = el('ul'); v.points.forEach((p) => ul.append(el('li', p))); d.append(el('h3', `Bêta ${v.numero} : ${v.titre}`), ul); return d; };
  const plus = el('details'); plus.append(el('summary', 'Les mises à jour précédentes'), ...liste.slice(1, 6).map(bloc));
  $('neuf-liste').append(bloc(liste[0]), plus); $('nouveautes').hidden = false;
}).catch(() => {}); // sans la liste, la section reste cachée
