
'use strict';
(() => {
const A = window.Asc = Object.assign({ app: false, racine: document, scene: document.getElementById('asc'), base: '', plan: window.Plan, camp: 2.9, nom: 'Guerrier III', part: '90 %', alt: '3 360 m',
  note: 'Ton camp : Guerrier III à 90 %, donc 10 935 + 1 770 + 0,9 × 1 770 = 14 298 m gravis. Aucun barème ne change.' }, window.Asc);
A.trace = A.trace || Chemin(A.plan.pts);
A.rond = r => A.fem ? 'f/i/' + r + '1-m.webp' : A.base + 'a/i-' + r + '.webp';
const chevron = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
A.scene.dataset.mode = A.app ? 'ferme' : 'seuil'; if (A.app) A.scene.classList.add('app'); if (A.fem) A.scene.classList.add('fem');
A.scene.innerHTML = `
<!-- 1. le plan général : une seule image, haute de cinq écrans, qui se parcourt au doigt -->
<section id="vue" aria-label="Le plan général, ${A.depuis || 'de la Fosse'} à l'Olympe">
  <div id="defile" tabindex="0" aria-label="Fais glisser pour parcourir la montagne">
    <div id="toile" role="group" aria-label="${A.toile || "De bas en haut : un homme et sa braise au fond de la mer, un temple au bord de l'eau, une porte entre deux parois sous l'orage, un stade, un temple rond dans la prairie, deux colonnes sur la neige, un Titan debout sur un cratère, et le palais d'or de l'Olympe."}"></div>
    <div id="camps"></div>
  </div>
  <canvas id="air" aria-hidden="true"></canvas>
  <div id="cap" aria-live="off"></div>
  <nav id="ech" aria-label="Aller à un étage"></nav>
  <p id="aide">Fais glisser pour explorer</p>
  <button id="revient">Ton camp</button>
  <p id="note">${A.app ? 'Aperçu : ton camp ne bouge pas.' : 'Démonstration : ton vrai camp ne bouge pas.'}</p>
  <div id="pied">
    ${A.app ? '' : '<div class="rang seuil"><button class="cta" id="avec">Monter avec le son</button><button class="cta creux" id="sans">Sans le son</button></div>'}
    <div class="rang repos"><button class="cta" id="toute">Toute la montée</button><button class="cta creux" id="bpas" data-cine="champion">Passage<br>en Champion</button></div>
  </div>
</section>
<!-- 2. l'intérieur des mondes -->
<main id="sc" tabindex="-1" inert aria-label="Les mondes, ${A.depuis || 'de la Fosse'} en bas à l'Olympe en haut. Fais défiler vers le haut pour monter."></main>
<canvas id="met" aria-hidden="true"></canvas>
<canvas id="fl" aria-hidden="true"></canvas>
<header>
  <div class="gau">${A.app ? `<button id="quitte">${chevron}Rangs</button>` : '<p class="kick">Essai, pas dans ton app</p><h1>L\'ascension</h1>'}<button id="vrai">Vrai ou inventé ?</button><button id="retour">${chevron}Le plan</button></div>
  <div class="alt" aria-live="off"><p id="m"></p><p id="g"></p></div>
  <button id="son" aria-pressed="false" aria-label="Mettre le son"><svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M4 11h5l6-5v16l-6-5H4z" fill="currentColor"/><path class="on" d="M18.5 10.5a5 5 0 0 1 0 7M21.5 7.5a9.4 9.4 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2"/><path class="off" d="m18.5 10.5 6.5 7m0-7-6.5 7" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>
</header>
<nav id="rail" aria-label="Aller à un monde"></nav>
<!-- 3. le passage d'un rang à l'autre -->
<section id="cine" aria-label="Passage de grade"><canvas id="ct" aria-hidden="true"></canvas><div id="cti" aria-live="polite"></div><p id="cfa"></p><div id="cch" class="rang" hidden><button class="cta" id="cco">Continuer</button><button class="cta creux" id="cre">Revoir</button></div></section>
<dialog id="feuille" aria-labelledby="ft">
  <button class="fer" id="fermer">Fermer</button>
  <h2 id="ft">Vrai ou inventé ?</h2>
${A.vrai || `  <p><b>Les mondes sont inventés.</b> Ils sont sculptés et calculés en 3D pour l'app : aucune image reprise ailleurs. Les corps partent du modèle libre MakeHuman.</p>
  <h3>L'Olympe et ses dieux</h3>
  <p>La liste des douze dieux vient de <a href="https://theoi.com/greek-mythology/olympian-gods.html" target="_blank" rel="noopener">Theoi</a>, leurs objets de deux pages universitaires : <a href="https://web.uvic.ca/lancenrd/classical_myth/info/attributes.html" target="_blank" rel="noopener">Victoria</a> et <a href="https://people.hsc.edu/faculty-staff/maryp/core/olympian_gods.htm" target="_blank" rel="noopener">Hampden-Sydney College</a>. Hestia, avec son foyer, est parfois comptée parmi les douze : elle est là aussi, donc ils sont treize avec Zeus.</p>
  <p>Dans l'Iliade, les portes du ciel s'ouvrent d'elles-mêmes, gardées par les Heures (<a href="https://cts.perseids.org/read/greekLit/tlg0012/tlg001/perseus-eng3/5.711-5.792" target="_blank" rel="noopener">chant 5</a>), et tous les dieux se lèvent quand Zeus arrive (<a href="https://atlas.perseus.tufts.edu/nodes/urn:cts:greekLit:tlg0012.tlg001.perseus-eng3:1.531" target="_blank" rel="noopener">chant 1</a>).</p>
  <p>Inventés pour l'app : les visages, les corps, l'escalier, l'anneau d'or où se forge ton insigne, la lumière qui se lève autour de toi et la pyramide sculptée sur les portes. Le marteau d'Héphaïstos et l'éventail en plumes de paon d'Héra sont une façon de montrer la forge et son oiseau.</p>
  <h3>Le Rivage</h3>
  <p>À Éleusis, la purification dans la mer et la marche aux torches sont racontées par <a href="https://penelope.uchicago.edu/Thayer/E/Roman/Texts/secondary/SMIGRA*/Eleusinia.html" target="_blank" rel="noopener">Smith</a>. Tout le reste est inventé : le bandeau sur tes yeux, le serpent géant et le colosse noyé que tu croises en remontant, le colosse de bronze du port, son anneau de feu et les porteuses de vasques.</p>
  <h3>Le Défilé</h3>
  <p>Les flèches si nombreuses qu'elles cachent le soleil viennent des Thermopyles, chez <a href="https://cts.perseids.org/read/greekLit/tlg0016/tlg001/perseus-eng2/7.226.1-7.226.2" target="_blank" rel="noopener">Hérodote</a>. Inventés pour l'app : le colosse d'acier, la pyramide sur son bouclier et le toit de boucliers qui se referme au-dessus de toi.</p>
  <h3>Le Stade</h3>
  <p>La Victoire ailée s'appelle Nikè : celle de la guerre comme celle des jeux, une couronne ou un ruban à la main pour le vainqueur (<a href="https://www.theoi.com/Daimon/Nike.html" target="_blank" rel="noopener">Theoi</a>). Inventés pour l'app : sa taille, le tunnel, les miroirs d'argent, les hérauts et la pyramide sur les étendards.</p>
  <h3>Les Champs Élysées</h3>
  <p>Chez Homère, cette plaine est au bout du monde, sans neige ni tempête, sous le vent d'ouest ; <a href="https://www.theoi.com/Kosmos/Elysion.html" target="_blank" rel="noopener">Theoi</a> en fait le dernier séjour des héros. Inventés pour l'app : les blés, la haie de héros et leurs glaives, la couronne de laurier géante, les temples sur les pitons et les cascades qui tombent dans le vide.</p>
  <h3>La Voûte étoilée</h3>
  <p>Les étoiles visibles à l'œil nu sont à leur vraie place autour des Gémeaux, la constellation de Castor et Pollux (<a href="http://tdc-www.harvard.edu/catalogs/bsc5.html" target="_blank" rel="noopener">Yale Bright Star Catalogue</a>). Les six autres constellations qui s'allument ont leur vraie forme, mais elles sont rapprochées : le Lion, la Grande Ourse, Orion, le Taureau, Persée et Hercule. Les étoiles les plus faibles sont ajoutées au hasard.</p>
  <p>Les géants de la nef portent le ciel comme Atlas, chez Hésiode et Ovide (<a href="https://www.theoi.com/Titan/TitanAtlas.html" target="_blank" rel="noopener">Theoi</a>). Inventés pour l'app : la nef, ses arcs de bronze, l'escalier, les lances croisées et l'anneau du ciel.</p>
  <h3>Le Cratère</h3>
  <p>Chez Hésiode, les Titans vaincus sont enchaînés au fond du Tartare, derrière des portes de bronze (<a href="https://www.theoi.com/Titan/Titanes.html" target="_blank" rel="noopener">Theoi</a>). Inventés pour l'app : la fosse d'orgues de basalte, les cinq paires de Titans qui se dressent, leur peau de lave, leurs yeux de feu et celui qui casse ses chaînes. Le volcan est sculpté à partir du vrai relief de l'Etna, mesuré par satellite (Copernicus) ; son explosion est calculée.</p>`}
  <h3>Le plan général</h3>
  <p>Trois vraies montagnes, vues de près, empilées dans les nuages : <b>l'Athos</b> qui sort de la mer (Grèce), <b>l'Olympe</b> (Grèce) et <b>l'Everest</b> par sa face nord. ${A.fem ? 'Leur relief est mesuré par satellite. Tout le reste est dessiné : les couleurs, la forêt, le ciel et les nuages.' : 'Le relief et les couleurs du sol viennent de mesures par satellite. La lumière, le ciel et les nuages sont calculés.'}</p>
  <p>Les huit lieux posés dessus sont inventés. ${A.fem ? '' : "Le cratère aussi : l'Everest n'est pas un volcan. "}La mer est comprimée, et les trois montagnes ne se touchent pas en vrai.</p>
  <p class="credit">Relief : produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30. ${A.fem ? 'Place de la neige et des prairies' : 'Couleurs du sol'} : contains modified Copernicus Sentinel data 2022, 2023, 2024.</p>
  <h3>Le son</h3>
${A.leson || `  <p>Musique composée pour l'app : le même thème dans les huit mondes, avec de plus en plus d'instruments. La mer, l'orage, la foule et le volcan sont fabriqués par calcul. Les gros chocs sont de vrais enregistrements libres, ralentis et mélangés : <a href="https://github.com/sonic-pi-net/sonic-pi/blob/dev/etc/samples/README.md" target="_blank" rel="noopener">Sonic Pi</a> (domaine public), une porte de pawsound et un cor de guerre d'adharca et dalas (domaine public), tirés du jeu <a href="https://github.com/wesnoth/wesnoth/blob/master/copyrights.csv" target="_blank" rel="noopener">The Battle for Wesnoth</a>. Instruments : banque MuseScore General, licence MIT.</p>`}
  <h3>Les altitudes</h3>
  <p>Le point le plus profond des océans est à 10 935 m, à 6 m près (<a href="https://repository.library.noaa.gov/view/noaa/33477" target="_blank" rel="noopener">NOAA</a>). ${A.fem ? 'La Titanide est placée' : 'Le Titan est placé'} à 8 849 m, la hauteur de l'Everest (<a href="https://www.aljazeera.com/news/2020/12/8/mt-everest-nepal-china-announce-revised-height-at-8848-metres" target="_blank" rel="noopener">annonce de 2020</a>). Entre les deux, chaque rang au-dessus de l'eau vaut 1 770 m : c'est une façon de lire ton grade, pas une mesure.</p>
  <p id="camptxt"></p>
${A.fem ? '' : `  <h3>Ce qui est vrai dans les décors</h3>
  <p>Au fond, il fait noir complet et l'eau est entre 1 et 4 °C (<a href="https://www.rmg.co.uk/stories/ocean/challenger-deep-deepest-point-ocean" target="_blank" rel="noopener">Royal Museums Greenwich</a>). La lueur du haut est donc inventée. Les éclairs dans la fumée d'un volcan existent (<a href="https://volcanoes.usgs.gov/volcanic_ash/lightning.html" target="_blank" rel="noopener">USGS</a>).</p>
`}  <p>Les textes anciens ont été lus en traduction anglaise. Les phrases en français sont de moi, et chaque source est sous son monde.</p>
</dialog>`;
A.racine.querySelector('#camptxt').textContent = A.note;
})();
