/* MBKD MULTITECH – INTERACTIVE WEB APPLICATION ENGINE */

const SERVICES_DATA = [
  {
    id: 'solaire',
    icon: '☀️',
    title: 'ÉNERGIE SOLAIRE',
    short: 'Étude, fourniture, installation et maintenance de systèmes solaires performants.',
    details: [
      'Étude et dimensionnement sur mesure (résidentiel, commercial, industriel)',
      'Fourniture et installation de kits solaires hybrides avec ou sans batterie Lithium/Gel',
      'Énergie propre, économique et autonome contre les délestages',
      'Maintenance préventive et support technique dédié'
    ]
  },
  {
    id: 'videosurveillance',
    icon: '📹',
    title: 'VIDÉOSURVEILLANCE',
    short: 'Solutions complètes de sécurité : caméras HD/IP, enregistrement et surveillance à distance.',
    details: [
      'Caméras intérieures/extérieures IP, WiFi ou 4G (2MP à 8MP, vision nocturne couleur, IP66/IP67)',
      'Enregistreurs NVR IP & DVR analogiques (4 à 128 canaux, compression H.265+, disques 1To à 10To)',
      'Accès temps réel sur smartphone (iOS & Android) et PC avec alertes intelligentes',
      'Analytique avancée : détection de mouvement, reconnaissance faciale, comptage de personnes'
    ]
  },
  {
    id: 'clotures',
    icon: '⚡',
    title: 'CLÔTURES ÉLECTRIQUES',
    short: 'Installation de clôtures électriques fiables et dissuasives.',
    details: [
      'Installation et électrification de clôtures périmétriques haute dissuasion',
      'Électrificateurs avec alarme sonore intégrée et batterie de secours',
      'Équipements de protection périmétrique à sélectionner selon la configuration et les exigences du site'
    ]
  },
  {
    id: 'acces',
    icon: '🔐',
    title: "CONTRÔLE D'ACCÈS",
    short: 'Gestion intelligente des accès par badge, code, biométrie et interphone.',
    details: [
      'Terminaux biométriques (empreinte digitale, reconnaissance faciale) et lecteurs RFID',
      'Interphones vidéo connectés, serrures électromagnétiques et tourniquets',
      'Journalisation des entrées/sorties et gestion des horaires du personnel'
    ]
  },
  {
    id: 'reseaux',
    icon: '🌐',
    title: 'INFORMATIQUE & RÉSEAUX',
    short: 'Réseaux informatiques, câblage structuré, WiFi, serveurs et maintenance.',
    details: [
      'Étude et déploiement de câblage structuré cuivre Cat6/Cat6A et fibre optique',
      'Installation de baies de brassage, switchs PoE, bornes WiFi longue portée et serveurs',
      'Maintenance informatique préventive et corrective de vos parcs équipements'
    ]
  },
  {
    id: 'industrie',
    icon: '⚙️',
    title: 'ÉQUIPEMENTS INDUSTRIELS',
    short: 'Fourniture d’équipements industriels et pièces détachées.',
    details: [
      'Groupes électrogènes, motopompes, compresseurs et outillage lourd',
      'Approvisionnement en pièces détachées d’origine pour mines, pétrole & gaz et usines',
      'Contrôle qualité strict en usine avant expédition vers le Congo'
    ]
  },
  {
    id: 'btp',
    icon: '🏗️',
    title: 'BTP & GÉNIE CIVIL',
    short: 'Travaux de bâtiment, génie civil, construction et rénovation.',
    details: [
      'Construction, réhabilitation et aménagement de bâtiments résidentiels et industriels',
      'Travaux de maçonnerie, charpente métallique, voirie et ouvrages techniques',
      'Suivi de chantier rigoureux et respect des délais'
    ]
  },
  {
    id: 'sourcing',
    icon: '🚢',
    title: 'SOURCING & IMPORT',
    short: 'Sourcing, approvisionnement et importation Chine – Congo – International.',
    details: [
      'Recherche et présélection de fournisseurs en Chine et à l’international selon le cahier des charges',
      'Négociation directe usine, inspection qualité et groupage maritime ou aérien',
      'Dédouanement et livraison sécurisée jusqu’à Pointe-Noire et Brazzaville'
    ]
  },
  {
    id: 'gps',
    icon: '📍',
    title: 'GÉOLOCALISATION GPS',
    short: 'Suivi en temps réel de véhicules, personnes et biens avec rapports détaillés.',
    details: [
      'Balises GPS haute précision avec coupure moteur à distance via smartphone',
      'Alertes sortie de périmètre (geofencing), excès de vitesse et historique des trajets',
      'Gestion complète de flottes automobiles, camions et engins de chantier'
    ]
  },
  {
    id: 'maintenance',
    icon: '🛠️',
    title: 'MAINTENANCE TECHNIQUE',
    short: 'Maintenance préventive et corrective de vos équipements et installations.',
    details: [
      'Contrats de maintenance annuels pour entreprises, ONG, mines et particuliers',
      'Diagnostic et planification des interventions selon la disponibilité et le périmètre convenu',
      'Remplacement de composants et mise à niveau des installations existantes'
    ]
  }
];

const CATALOG_DATA = [
  { id: 'tvs-200', cat: 'promo', title: 'Moto Tricycle TVS King 200cc (6 Places)', desc: 'Moteur 200cc robuste, 6 places assises, fret maritime et douane Pointe-Noire inclus.', price: 997000, tag: 'PROMO EXCLUSIVE', promo: true },
  { id: 'sol-3kva', cat: 'solaire', title: 'Kit Solaire Résidentiel Hybride 3 kVA', desc: '4 panneaux monocristallins 550W, onduleur hybride 3kVA MPPT, 2 batteries Gel 200Ah + pose.', price: 1450000, tag: 'ÉNERGIE SOLAIRE' },
  { id: 'sol-10kva', cat: 'solaire', title: 'Centrale Solaire Entreprise 10 kVA Lithium', desc: '16 panneaux 550W, onduleur 10kVA, pack batterie Lithium LiFePO4 10kWh, coffret AC/DC.', price: 4650000, tag: 'SOLAIRE PRO' },
  { id: 'cctv-4k', cat: 'securite', title: 'Pack Vidéosurveillance IP 8 Caméras 4K + NVR', desc: '8 caméras IP67 vision nocturne couleur, NVR 8 canaux H.265+, HDD 2To, accès mobile.', price: 680000, tag: 'VIDÉOSURVEILLANCE' },
  { id: 'cctv-solar', cat: 'securite', title: 'Caméra Solaire Autonome 4G PTZ 8MP', desc: 'Panneau solaire intégré, carte SIM 4G, rotation 355°, détection humaine intelligente.', price: 185000, tag: 'AUTONOME 4G' },
  { id: 'fence-100', cat: 'securite', title: 'Kit Clôture Électrique Périmétrique (100m)', desc: 'Électrificateur haute tension avec sirène, piquets isolateurs, fil inox et plaques danger.', price: 590000, tag: 'CLÔTURE ÉLECTRIQUE' },
  { id: 'access-bio', cat: 'securite', title: "Terminal Contrôle d'Accès Biométrique & Badge", desc: 'Reconnaissance faciale, empreinte digitale, lecteur RFID, ventouse électromagnétique.', price: 240000, tag: "CONTRÔLE D'ACCÈS" },
  { id: 'gps-pro', cat: 'gps', title: 'Traceur GPS Véhicule & Flotte Temps Réel', desc: 'Coupure moteur à distance, alerte sortie de zone, plateforme web/mobile 12 mois inclus.', price: 85000, tag: 'GÉOLOCALISATION' },
  { id: 'net-rack', cat: 'reseau', title: 'Armoire Réseau 12U + Switch PoE 24 Ports', desc: 'Baie brassage murale, switch Gigabit PoE, panneau de brassage Cat6 et onduleur 1500VA.', price: 520000, tag: 'RÉSEAUX & IT' },
  { id: 'ind-pump', cat: 'industrie', title: 'Groupe Électropompe Industriel Haute Pression', desc: 'Pompe centrifuge triphasée 15kW, armoire de commande et protection thermique.', price: 1890000, tag: 'INDUSTRIE' },
  { id: 'gen-cummins-40kva-ats', cat: 'industrie', title: 'Groupe électrogène diesel 40 kVA – Cummins / Perkins avec ATS', desc: 'Puissance principale annoncée : 40 kW / 40 kVA ; 50 Hz, monophasé 220 V, facteur de puissance 1,0, 1 800 tr/min. Moteur annoncé New Genuine Perkins et Cummins, contrôleur Smartgen HGM6120N, disjoncteur CHINT, version silencieuse, réservoir sur base pour 8 heures. ATS indiqué sur l’affiche. Garantie annoncée : 1 000 heures / 1 an.', price: 7455400, tag: 'GROUPE ÉLECTROGÈNE', image: 'assets/groupe-electrogene-cummins-40kva-ats.webp' },
  { id: 'gen-cummins-40kva-leroy', cat: 'industrie', title: 'Groupe électrogène diesel 40 kVA – Cummins / Leroy Somer', desc: 'Puissance principale annoncée : 40 kW / 40 kVA ; 50 Hz, monophasé 240 V, 1 800 tr/min. Moteur Cummins, alternateur Leroy Somer, contrôleur Smartgen HGM6120N, version silencieuse et réservoir sur base pour 8 heures. ATS non précisé sur l’affiche.', price: 7333600, tag: 'GROUPE ÉLECTROGÈNE', image: 'assets/groupe-electrogene-cummins-40kva-leroy-somer.webp' },
  { id: 'gen-perkins-40kva-ats', cat: 'industrie', title: 'Groupe électrogène diesel Perkins 40 kVA avec ATS', desc: 'Groupe insonorisé 40 kW / 40 kVA ; 50 Hz, monophasé 220 V, facteur de puissance 1,0, 1 800 tr/min. Moteur Perkins annoncé, contrôleur Smartgen HGM6120N, disjoncteur CHINT, radiateur à refroidissement par eau, réservoir sur base pour 8 heures, ATS. Garantie annoncée : 1 000 heures / 1 an.', price: 9163600, tag: 'PERKINS · ATS', image: 'assets/groupe-perkins-40kva-ats.webp' },
  { id: 'gen-weichai-40kva', cat: 'industrie', title: 'Groupe électrogène diesel Weichai 40 kVA', desc: 'Groupe insonorisé 40 kW / 40 kVA ; 60 Hz, monophasé 240 V, 1 800 tr/min. Moteur Weichai, alternateur Leroy Somer, contrôleur Smartgen HGM6120N, réservoir sur base pour 8 heures.', price: 5365000, tag: 'WEICHAI 40 KVA', image: 'assets/groupe-weichai-40kva.webp' },
  { id: 'howo-6x4-20m3', cat: 'transport', title: 'Camion-benne HOWO 6×4 – Benne 20 m³', desc: 'Puissance annoncée : 380–420 CH, boîte manuelle, diesel, norme Euro 2 / Euro 3, roues 6×4 – 12.00R20, climatisation. Prix rendu Pointe-Noire : achat + transport international + douane. À la commande : 21 778 250 FCFA ; à l’arrivée au port autonome de Pointe-Noire : 7 500 000 FCFA. Délai annoncé : 6 à 8 semaines après paiement.', price: 29278250, tag: 'CAMION-BENNE · 20 M³', image: 'assets/howo-6x4-20m3.webp' },
  { id: 'howo-8x4nx-40m3', cat: 'transport', title: 'Camion-benne HOWO 8×4 NX – Benne 40 m³', desc: 'Puissance annoncée : 380–420 CH, boîte manuelle, diesel, norme Euro 2 / Euro 3, roues 8×4 – 12.00R20, climatisation. Prix rendu Pointe-Noire : achat + transport international + douane. À la commande : 30 200 800 FCFA ; à l’arrivée au port autonome de Pointe-Noire : 9 500 000 FCFA. Délai annoncé : 6 à 8 semaines après paiement.', price: 39700800, tag: 'CAMION-BENNE · 40 M³', image: 'assets/howo-8x4nx-40m3.webp' }
];

const SHIPMENTS_DB = {
  'MBKD-CN-2026-884': {
    client: 'Entreprise Générale de Construction – Pointe-Noire',
    cargo: 'Conteneur 20ft – Panneaux Solaires 550W & Onduleurs Hybrides',
    origin: 'Guangzhou, Chine',
    dest: 'Port Autonome de Pointe-Noire, Congo',
    steps: [
      { date: '12 Nov 2026', label: 'Contrôle qualité usine & empotage validés à Guangzhou', done: true },
      { date: '16 Nov 2026', label: 'Embarquement maritime effectué (Navire MSC)', done: true },
      { date: '26 Nov 2026', label: 'En transit maritime vers Pointe-Noire (ETA: 04 Déc 2026)', done: true },
      { date: 'Prévu 06 Déc 2026', label: 'Dédouanement & livraison entrepôt Pointe-Noire', done: false }
    ]
  },
  'MBKD-TVS-2026-109': {
    client: 'Lot Promotionnel Moto Tricycle TVS King 200cc',
    cargo: 'Motos Tricycles TVS 200cc 6 Places (Fret & Douane Inclus)',
    origin: 'Hub Logistique International',
    dest: 'Showroom MBKD – 39 Rue Atali, Pointe-Noire',
    steps: [
      { date: '10 Nov 2026', label: 'Inspection mécanique & conformité validées', done: true },
      { date: '22 Nov 2026', label: 'Arrivée Port de Pointe-Noire & formalités douanières en cours', done: true },
      { date: 'Disponible', label: 'Réservation ouverte au tarif promo de 997 000 FCFA', done: true }
    ]
  }
};

let cart = JSON.parse(localStorage.getItem('mbkd_cart') || '[]');
let currentLang = 'fr';
let lastSimData = null;

function formatFCFA(num) {
  return new Intl.NumberFormat('fr-FR').format(Math.round(num)) + ' FCFA';
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3200);
}

// NAVIGATION SPA
function navigate(pageId) {
  document.querySelectorAll('.page-view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + pageId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.page === pageId);
  });

  document.getElementById('navLinks').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (pageId === 'devis') renderQuotePreview();
}

function toggleMobileMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// RENDER HOME EXPERTISE CARDS
function renderExpertise() {
  const grid = document.getElementById('expertiseGrid');
  if (!grid) return;
  grid.innerHTML = SERVICES_DATA.map(s => `
    <div class="exp-card" onclick="filterService('${s.id}')">
      <div class="exp-icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.short}</p>
    </div>
  `).join('');
}

// RENDER SERVICES DETAIL
function filterService(cat) {
  navigate('services');
  document.querySelectorAll('#serviceFilters .pill').forEach(p => {
    p.classList.toggle('active', p.getAttribute('onclick').includes(`'${cat}'`));
  });
  const list = cat === 'all' ? SERVICES_DATA : SERVICES_DATA.filter(s => s.id === cat);
  const grid = document.getElementById('servicesDetailGrid');
  grid.innerHTML = list.map(s => `
    <div class="service-box">
      <div>
        <div class="exp-icon" style="margin:0 0 12px 0;">${s.icon}</div>
        <h3>${s.title}</h3>
        <p style="font-size:13.5px; color:var(--muted); margin-bottom:12px;">${s.short}</p>
        <ul style="padding-left:18px; font-size:13px; color:var(--text); display:flex; flex-direction:column; gap:6px; margin-bottom:16px;">
          ${s.details.map(d => `<li>${d}</li>`).join('')}
        </ul>
      </div>
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn btn-primary" style="flex:1; padding:10px;" onclick="requestServiceQuote('${s.title.replace(/'/g, "\'")}')">DEMANDER UN DEVIS</button>
        <button type="button" class="btn btn-wa" style="padding:10px 14px;" onclick="openWaModal('Bonjour MBKD Multitech, je souhaite une étude pour : ${s.title}')">WhatsApp</button>
      </div>
    </div>
  `).join('');
}

function requestServiceQuote(serviceTitle) {
  const notes = document.getElementById('quoteNotes');
  if (notes) notes.value = `Demande d'étude et de devis pour : ${serviceTitle}`;
  navigate('devis');
}

// CATALOGUE & CART
function filterCatalog(cat) {
  document.querySelectorAll('#catalogFilters .pill').forEach(p => {
    p.classList.toggle('active', p.getAttribute('onclick').includes(`'${cat}'`));
  });
  const items = cat === 'all' ? CATALOG_DATA : CATALOG_DATA.filter(p => p.cat === cat);
  const grid = document.getElementById('catalogGrid');
  grid.innerHTML = items.map(p => `
    <div class="product-card">
      <div>
        ${p.image ? `<img class="product-image" src="${p.image}" alt="${p.title}" loading="lazy">` : ''}
        <span class="prod-tag ${p.promo ? 'promo' : ''}">${p.tag}</span>
        <h3>${p.title}</h3>
        <p style="font-size:13px; color:var(--muted);">${p.desc}</p>
      </div>
      <div>
        <div class="prod-price">${formatFCFA(p.price)}</div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-red" style="flex:1;" onclick="addToCart('${p.id}')">+ AJOUTER AU DEVIS</button>
          <button type="button" class="btn btn-wa" onclick="openWaModal('Bonjour MBKD Multitech, je souhaite commander : ${p.title} (${formatFCFA(p.price)})')">💬</button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCart(prodId) {
  const prod = CATALOG_DATA.find(p => p.id === prodId);
  if (!prod) return;
  const existing = cart.find(i => i.id === prodId);
  if (existing) existing.qty += 1;
  else cart.push({ id: prod.id, title: prod.title, price: prod.price, qty: 1 });
  saveCart();
  showToast(`✓ "${prod.title}" ajouté au devis`);
}

function updateQty(prodId, delta) {
  const idx = cart.findIndex(i => i.id === prodId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
}

function saveCart() {
  localStorage.setItem('mbkd_cart', JSON.stringify(cart));
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = totalQty;
  renderCartDrawer();
  renderQuotePreview();
}

function renderCartDrawer() {
  const container = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<p style="color:var(--muted); text-align:center; padding:32px 0;">Votre sélection est vide. Ajoutez des équipements depuis le catalogue ou le simulateur.</p>';
    totalEl.textContent = '0 FCFA';
    return;
  }
  let total = 0;
  container.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    return `
      <div class="cart-row">
        <div style="flex:1;">
          <strong style="font-size:13px; display:block; color:var(--navy);">${item.title}</strong>
          <span style="font-size:12px; color:var(--muted);">${formatFCFA(item.price)} × ${item.qty}</span>
        </div>
        <div style="display:flex; align-items:center; gap:6px;">
          <button type="button" style="width:26px;height:26px;background:var(--blue-light);border-radius:6px;font-weight:800;" onclick="updateQty('${item.id}', -1)">-</button>
          <span style="font-weight:700; min-width:18px; text-align:center;">${item.qty}</span>
          <button type="button" style="width:26px;height:26px;background:var(--blue-light);border-radius:6px;font-weight:800;" onclick="updateQty('${item.id}', 1)">+</button>
        </div>
      </div>
    `;
  }).join('');
  totalEl.textContent = formatFCFA(total);
}

function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
}

// SIMULATEURS EXPERT SOLAIRE & SÉCURITÉ – MBKD MULTITECH
let applianceData = [];

let lastSecurityData = null;
let applianceSequence = 0;
const APPLIANCE_PRESETS = [
  ['Ampoule LED','Éclairage',10,5,6,7],['Spot LED','Éclairage',5,6,5,7],['Téléviseur','Multimédia',100,1,5,7],['Ordinateur portable','Informatique',65,1,8,5],['Ordinateur de bureau','Informatique',150,1,8,5],['Réfrigérateur','Froid',200,1,10,7],['Congélateur','Froid',300,1,12,7],['Ventilateur','Ventilation',60,2,8,7],['Split 1 CV','Climatisation',1000,1,8,7],['Split 1,5 CV','Climatisation',1500,1,8,7],['Split 2 CV','Climatisation',2000,1,8,7],['Pompe à eau','Pompage',1500,1,2,3],['Chauffe-eau','Eau chaude',2000,1,2,7],['Micro-ondes','Cuisine',1200,1,0.5,7],['Machine à laver','Électroménager',800,1,1,3]
];
function simNum(id, fallback=0){const el=document.getElementById(id);const n=el?Number(el.value):fallback;return Number.isFinite(n)?Math.max(0,n):fallback;}
function simVal(id, fallback=''){return document.getElementById(id)?.value ?? fallback;}
function switchSimTab(tab, button){
  document.getElementById('simSolarPanel').hidden=tab!=='solar';document.getElementById('simSecurityPanel').hidden=tab!=='security';
  document.querySelectorAll('.sim-tab').forEach(x=>x.classList.remove('active'));if(button)button.classList.add('active');
  if(tab==='solar')runSimulation();else runSecuritySimulation();
}
function addAppliance(item={}){
  const id=++applianceSequence;applianceData.push({id,name:item.name||'Nouvel appareil',category:item.category||'Autre',watts:Number(item.watts)||100,qty:Number(item.qty)||1,hours:Number(item.hours)||1,days:Number(item.days)||7});renderAppliances();runSimulation();
}
function addPreset(name,category,watts){addAppliance({name,category,watts,qty:1,hours:4,days:7});}
function renderAppliances(){
 const body=document.getElementById('applianceRows');if(!body)return;
 body.innerHTML=applianceData.map(a=>`<tr data-appliance="${a.id}"><td><input aria-label="Désignation" value="${escapeHtml(a.name)}" onchange="updateAppliance(${a.id},'name',this.value)"></td><td><select aria-label="Catégorie" onchange="updateAppliance(${a.id},'category',this.value)">${['Éclairage','Froid','Climatisation','Multimédia','Informatique','Pompage','Eau chaude','Cuisine','Ventilation','Électroménager','Autre'].map(c=>`<option ${a.category===c?'selected':''}>${c}</option>`).join('')}</select></td><td><input aria-label="Puissance en watts" type="number" min="0" step="1" value="${a.watts}" oninput="updateAppliance(${a.id},'watts',this.value)"></td><td><input aria-label="Quantité" type="number" min="0" step="1" value="${a.qty}" oninput="updateAppliance(${a.id},'qty',this.value)"></td><td><input aria-label="Heures par jour" type="number" min="0" max="24" step="0.5" value="${a.hours}" oninput="updateAppliance(${a.id},'hours',this.value)"></td><td><input aria-label="Jours par semaine" type="number" min="0" max="7" step="1" value="${a.days}" oninput="updateAppliance(${a.id},'days',this.value)"></td><td><button class="sim-remove" title="Supprimer" onclick="removeAppliance(${a.id})">×</button></td></tr>`).join('');
}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function updateAppliance(id,key,value){const a=applianceData.find(x=>x.id===id);if(!a)return;a[key]=['watts','qty','hours','days'].includes(key)?Math.max(0,Number(value)||0):value;runSimulation();}
function removeAppliance(id){applianceData=applianceData.filter(x=>x.id!==id);renderAppliances();runSimulation();}
function clearAppliances(){applianceData=[];renderAppliances();runSimulation();}
function importAppliances(event){const file=event.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{const lines=String(reader.result).split(/\r?\n/).filter(Boolean);const rows=lines.slice(/^\s*(designation|appareil|name)/i.test(lines[0])?1:0);rows.forEach(line=>{const c=line.split(/[;,\t]/).map(x=>x.trim().replace(/^"|"$/g,''));if(c.length>=3)addAppliance({name:c[0],category:c[1]||'Autre',watts:c[2],qty:c[3]||1,hours:c[4]||1,days:c[5]||7});});showToast('Import des appareils terminé');event.target.value='';};reader.readAsText(file);}
function exportAppliances(){const rows=[['Désignation','Catégorie','Puissance W','Quantité','Heures/jour','Jours/semaine'],...applianceData.map(a=>[a.name,a.category,a.watts,a.qty,a.hours,a.days])];downloadText('appareils-mbkd.csv','\ufeff'+rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(';')).join('\n'),'text/csv;charset=utf-8');}
function downloadText(name,content,type){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();URL.revokeObjectURL(url);}
function getAutonomy(){return simVal('simAutonomy')==='custom'?simNum('simCustomAutonomy',18):simNum('simAutonomy',12);}
function runSimulation(){
 const custom=simVal('simAutonomy')==='custom';const row=document.getElementById('simCustomAutonomyRow');if(row)row.hidden=!custom;const voltageRow=document.getElementById('simCustomVoltageRow');if(voltageRow)voltageRow.hidden=simVal('simVoltage')!=='other';
 const voltage=simVal('simVoltage','48')==='other'?(simNum('simCustomVoltage',48)||48):simNum('simVoltage',48);const autonomy=getAutonomy();const batteryType=simVal('simBatteryType','lithium');const dod=batteryType==='lithium'?.8:.5;const simultaneity=Math.min(1,Math.max(.1,simNum('simSimultaneity',80)/100));const batteryModule=simNum('simBatteryModule',5.12)||5.12;
 const energyWh=applianceData.reduce((s,a)=>s+a.watts*a.qty*a.hours*(a.days/7),0);
 const connectedW=applianceData.reduce((s,a)=>s+a.watts*a.qty,0);const peakW=connectedW*simultaneity;
 const inverterW=Math.ceil((peakW*1.25)/100)*100;const inverterKva=Math.max(0,inverterW/1000/0.8);
 const invEff=.92;const usableBatteryWh=energyWh*(autonomy/24);const nominalBatteryWh=usableBatteryWh/(dod*invEff);
 const batteryKwh=nominalBatteryWh/1000;const batteryAh=nominalBatteryWh/voltage;const batteryCount=Math.ceil(batteryKwh/batteryModule);const generatorKva=simVal('simSource').includes('groupe')||simVal('simSource').includes('Groupe')?Math.ceil((inverterW/1000/0.8)*1.25*10)/10:0;
 const panelW=simNum('simPanelWatt',550);const sun=simNum('simSunHours',4.5)||4.5;const pvW=energyWh/(sun*.75);const panels=Math.ceil(pvW/panelW);const installedPv=panels*panelW;
 const mpptA=installedPv/voltage*1.25;const mpptRating=Math.ceil(mpptA/10)*10;
 const pf=Math.min(1,Math.max(.6,simNum('simPowerFactor',.8)));const acCurrent=peakW/(pf*(simVal('simPhase')==='tri'?Math.sqrt(3)*400:230));const dailyKwh=energyWh/1000;
 const phase=simVal('simPhase')==='tri'?'Triphasé 400 V':'Monophasé 230 V';
 const data={project:simVal('simProjectName','Projet solaire')||'Projet solaire',site:simVal('simSiteType'),location:simVal('simLocation'),phase,voltage,autonomy,batteryType,energyWh,connectedW,simultaneity,peakW,inverterW,inverterKva,batteryKwh,batteryAh,batteryModule,batteryCount,pvW,panels,installedPv,mpptA,mpptRating,acCurrent,generatorKva,source:simVal('simSource'),appliances:applianceData.map(a=>({...a}))};lastSimData=data;
 const body=document.getElementById('simResults');if(!body)return;
 body.innerHTML=`<div class="sim-metric"><span>Consommation moyenne journalière</span><strong>${dailyKwh.toFixed(2)} kWh/j</strong></div><div class="sim-metric"><span>Puissance cumulée des appareils (avant simultanéité)</span><strong>${Math.round(peakW).toLocaleString('fr-FR')} W (${Math.round(simultaneity*100)}% de simultanéité)</strong></div><div class="sim-metric"><span>Onduleur – base de calcul + marge 25%</span><strong>${(inverterW/1000).toFixed(2)} kW · ${inverterKva.toFixed(2)} kVA indicatifs</strong></div><div class="sim-metric"><span>Stockage nominal batterie (${autonomy} h, ${batteryType==='lithium'?'LiFePO4':'Gel/plomb'})</span><strong>${batteryKwh.toFixed(2)} kWh · ${Math.ceil(batteryAh)} Ah à ${voltage} V · ${batteryCount} module(s) de ${batteryModule} kWh</strong></div><div class="sim-metric"><span>Champ photovoltaïque calculé</span><strong>${Math.ceil(pvW).toLocaleString('fr-FR')} Wc · ${panels} panneaux de ${panelW} Wc</strong></div><div class="sim-metric"><span>Régulation MPPT – courant théorique total</span><strong>${Math.ceil(mpptA)} A · prévoir capacité ≥ ${mpptRating} A répartie selon architecture</strong></div><div class="sim-metric"><span>Courant AC indicatif à pleine puissance</span><strong>${acCurrent.toFixed(1)} A · ${phase}</strong></div>${generatorKva?`<div class="sim-metric"><span>Groupe électrogène – ordre de grandeur</span><strong>${generatorKva.toFixed(1)} kVA minimum indicatif, à vérifier avec démarrages moteurs</strong></div>`:''}<div class="sim-metric"><span>Protections et accessoires à prévoir</span><strong>Disjoncteurs AC/DC, fusibles batterie, sectionneurs, parafoudres, coffrets, terre et câbles adaptés</strong></div><div class="sim-metric"><span>Source complémentaire</span><strong>${escapeHtml(data.source)}</strong></div><div class="sim-metric"><span>Appareils enregistrés</span><strong>${applianceData.length} lignes · ${applianceData.reduce((s,a)=>s+a.qty,0)} unités</strong></div><div class="sim-note-result">Câbles, disjoncteurs, fusibles, sectionneurs, parafoudres, mise à la terre et protections AC/DC : à déterminer après longueurs de câbles, courant de court-circuit, schéma de mise à la terre et notices des équipements. Prévoir une vérification des courants de démarrage (moteurs, compresseurs et pompes).</div>`;
}
function runSecuritySimulation(){
 const indoor=simNum('secIndoor'),outdoor=simNum('secOutdoor'),cams=indoor+outdoor,retention=simNum('secRetention',30),bitrate=simNum('secBitrate',4),recording=simNum('secRecording',1);const storageTB=cams*bitrate*86400*retention*recording/8/1e6*1.15;
 const nvr=simNum('secNvrChannels',8),doors=simNum('secDoors'),users=simNum('secUsers'),locks=simNum('secLocks'),fence=simNum('secFenceLength'),lines=simNum('secFenceLines',6),posts=simNum('secFencePosts'),gates=simNum('secGates'),alarms=simNum('secAlarm'),intrusion=simNum('secIntrusion'),backup=simNum('secBackupHours');
 const warnings=[];if(cams>nvr)warnings.push(`Capacité NVR/DVR insuffisante : ${cams} caméras pour ${nvr} voies. Prévoir au moins ${cams} voies, avec réserve d'évolution.`);if(fence>0&&!posts)warnings.push('Quantité de poteaux non renseignée : à relever sur plan ou lors de la visite.');
 const bom=[];if(cams)bom.push(`${cams} caméras (${indoor} intérieures, ${outdoor} extérieures) – ${simVal('secCameraType')}, ${simVal('secResolution')} MP`);if(cams)bom.push(`1 NVR/DVR d'au moins ${Math.max(cams,nvr)} voies et disques durs totalisant environ ${storageTB.toFixed(2)} To utiles (prévoir capacité commerciale supérieure)`);if(cams&&simVal('secCameraType').includes('PoE'))bom.push(`${Math.ceil(cams/16)} switch(s) PoE dimensionné(s) selon le budget de puissance des caméras`);if(doors)bom.push(`${doors} point(s) de contrôle d'accès – lecteurs ${simVal('secAccessType')}, ${locks} serrure(s), boutons de sortie et alimentation secourue`);if(users)bom.push(`${users} utilisateurs / badges à enregistrer`);if(fence)bom.push(`Clôture électrique : ${fence} m × ${lines} lignes = ${(fence*lines).toLocaleString('fr-FR')} m de conducteur théorique, ${posts||'poteaux à relever'}, ${gates} portail(s)`);if(alarms)bom.push(`${alarms} sirène(s) / feu(x) clignotant(s)`);if(intrusion)bom.push(`${intrusion} détecteur(s) anti-intrusion et centrale compatible`);if(backup)bom.push(`Alimentation secourue à dimensionner pour ${backup} h (NVR, PoE, contrôle d'accès et centrale)`);if(simVal('secRemote').startsWith('Oui'))bom.push('Accès distant via application mobile, réseau sécurisé et configuration des droits utilisateurs');
 lastSecurityData={project:simVal('secProjectName','Projet sécurité'),site:simVal('secSiteType'),cams,indoor,outdoor,retention,storageTB,nvr,doors,users,locks,fence,lines,posts,gates,alarms,intrusion,backup,cameraType:simVal('secCameraType'),resolution:simVal('secResolution'),bom,warnings};
 const el=document.getElementById('securityResults');if(!el)return;
 el.innerHTML=`<div class="sim-metric"><span>Total caméras à installer</span><strong>${cams}</strong></div><div class="sim-metric"><span>Capacité de stockage calculée</span><strong>${storageTB.toFixed(2)} To utiles estimés</strong></div><div class="sim-metric"><span>Enregistreur</span><strong>${cams?Math.max(cams,nvr)+' voies minimum':'Selon nombre de caméras'}</strong></div><div class="sim-metric"><span>Contrôle d'accès</span><strong>${doors} portes · ${users} utilisateurs</strong></div><div class="sim-metric"><span>Clôture électrique</span><strong>${fence} m · ${lines} lignes · ${fence*lines} m de fil théorique</strong></div><div class="sim-metric"><span>Alarme & secours</span><strong>${intrusion} détecteurs · ${alarms} sirènes · ${backup} h</strong></div><h4>Nomenclature indicative</h4><ul class="sim-bom">${bom.map(x=>`<li>${escapeHtml(x)}</li>`).join('')||'<li>Aucun équipement sélectionné</li>'}</ul>${warnings.length?`<div class="sim-warning"><strong>Points à vérifier</strong><ul>${warnings.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ul></div>`:''}<div class="sim-note-result">Le calcul du stockage varie selon codec H.265/H.265+, images par seconde, scène, mouvement et débit réellement configuré. Vérifier la puissance PoE, les distances Ethernet, les alimentations et les contraintes du fabricant. Le dimensionnement de clôture doit être confirmé selon géométrie, mise à la terre, végétation et réglementation locale.</div>`;
}
function buildSimSummary(){const d=lastSimData;if(!d)return 'Simulation solaire non effectuée';return `Projet : ${d.project}\nType : ${d.site}\nLieu : ${d.location}\nAppareils : ${d.appliances.map(a=>`${a.qty} × ${a.name} (${a.watts} W, ${a.hours} h/j, ${a.days} j/sem.)`).join('; ')}\nÉnergie : ${(d.energyWh/1000).toFixed(2)} kWh/j\nPuissance crête cumulée : ${d.peakW} W\nOnduleur indicatif : ${d.inverterW} W (${d.inverterKva.toFixed(2)} kVA)\nBatteries : ${d.batteryKwh.toFixed(2)} kWh / ${Math.ceil(d.batteryAh)} Ah à ${d.voltage} V (${d.batteryCount} modules)\nPanneaux : ${d.panels} × ${d.appliances.length?simNum('simPanelWatt',550):550} Wc (${d.installedPv} Wc)\nMPPT : courant théorique ${Math.ceil(d.mpptA)} A\nAutonomie : ${d.autonomy} h\nSource : ${d.source}`;}
function transferSimToQuote(){if(!lastSimData)runSimulation();const d=lastSimData;cart.push({id:'sim-'+Date.now(),title:`Pré-étude solaire ${d.project} – ${d.inverterKva.toFixed(1)} kVA, ${d.panels} panneaux, ${d.batteryKwh.toFixed(1)} kWh batteries`,price:0,qty:1});saveCart();navigate('devis');showToast('Configuration technique ajoutée au devis – chiffrage à confirmer');}
function sendSimWhatsApp(){if(!lastSimData)runSimulation();openWaModal('Bonjour MBKD MULTITECH, veuillez étudier mon projet solaire :\n'+buildSimSummary());}
function transferSecurityToQuote(){if(!lastSecurityData)runSecuritySimulation();const d=lastSecurityData;cart.push({id:'sec-'+Date.now(),title:`Pré-étude sécurité ${d.project} – ${d.cams} caméras, ${d.doors} accès, clôture ${d.fence} m`,price:0,qty:1});saveCart();navigate('devis');showToast('Configuration sécurité ajoutée au devis – chiffrage à confirmer');}
function sendSecurityWhatsApp(){if(!lastSecurityData)runSecuritySimulation();openWaModal('Bonjour MBKD MULTITECH, veuillez étudier mon projet de sécurité :\n'+JSON.stringify(lastSecurityData,null,2));}
function printSimReport(){if(!lastSimData)runSimulation();const d=lastSimData;printReport('Rapport de pré-dimensionnement solaire',buildSimSummary(),d.appliances.map(a=>`${a.qty} × ${a.name} | ${a.watts} W | ${a.hours} h/j | ${a.days} j/sem.`));}
function printSecurityReport(){if(!lastSecurityData)runSecuritySimulation();const d=lastSecurityData;printReport('Rapport de pré-dimensionnement sécurité',`Projet : ${d.project}\nSite : ${d.site}\nCaméras : ${d.cams} (${d.indoor} intérieures, ${d.outdoor} extérieures)\nStockage : ${d.storageTB.toFixed(2)} To utiles estimés\nContrôle d'accès : ${d.doors} portes, ${d.users} utilisateurs\nClôture : ${d.fence} m, ${d.lines} lignes, ${d.posts||'poteaux à relever'}\nSirènes : ${d.alarms} | Détecteurs : ${d.intrusion}\nAutonomie secours : ${d.backup} h`,d.bom);}
function printReport(title,summary,lines){const w=window.open('','_blank');if(!w){showToast('Autorisez les fenêtres contextuelles pour générer le rapport PDF');return;}w.document.write(`<!doctype html><html lang="fr"><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>body{font:14px Arial;padding:32px;color:#14243c}h1{color:#062653}h2{font-size:17px;margin-top:26px}.brand{font-weight:bold;color:#e21d2b}pre{white-space:pre-wrap;font:14px Arial;line-height:1.6}.foot{margin-top:35px;padding-top:15px;border-top:1px solid #ccc;color:#555;font-size:12px}</style><div class="brand">MBKD MULTITECH – ENGINEERING & TECHNICAL SOLUTIONS</div><h1>${escapeHtml(title)}</h1><pre>${escapeHtml(summary)}</pre><h2>Détail des équipements</h2><ul>${lines.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ul><div class="foot">Document indicatif – pré-dimensionnement à valider après visite technique, contrôle des fiches fabricants et vérification des normes applicables. Contact : +242 06 807 86 19 · mbkdmultitech@gmail.com</div><script>window.onload=()=>window.print()<\/script></html>`);w.document.close();}
function saveSimProject(){if(!lastSimData)runSimulation();const list=JSON.parse(localStorage.getItem('mbkd_sim_projects')||'[]');const project={id:Date.now(),name:lastSimData.project||'Projet solaire',data:lastSimData,form:Object.fromEntries(['simProjectName','simSiteType','simLocation','simPhase','simVoltage','simAutonomy','simCustomAutonomy','simCustomVoltage','simUsePeriod','simPowerFactor','simSource','simBatteryType','simSunHours','simPanelWatt','simBatteryModule','simSimultaneity'].map(id=>[id,simVal(id)]))};list.push(project);localStorage.setItem('mbkd_sim_projects',JSON.stringify(list));refreshSavedProjects();showToast('Projet sauvegardé sur cet appareil');}
function refreshSavedProjects(){const el=document.getElementById('savedSimProjects');if(!el)return;const list=JSON.parse(localStorage.getItem('mbkd_sim_projects')||'[]');el.innerHTML='<option value="">Choisir un projet</option>'+list.map(x=>`<option value="${x.id}">${escapeHtml(x.name)} – ${new Date(x.id).toLocaleDateString('fr-FR')}</option>`).join('');}
function loadSimProject(){const id=Number(simVal('savedSimProjects'));const item=JSON.parse(localStorage.getItem('mbkd_sim_projects')||'[]').find(x=>x.id===id);if(!item)return;Object.entries(item.form||{}).forEach(([k,v])=>{const el=document.getElementById(k);if(el)el.value=v;});applianceData=item.data.appliances||[];applianceSequence=Math.max(0,...applianceData.map(a=>a.id||0));renderAppliances();runSimulation();showToast('Projet chargé');}
function deleteSimProject(){const id=Number(simVal('savedSimProjects'));if(!id)return;localStorage.setItem('mbkd_sim_projects',JSON.stringify(JSON.parse(localStorage.getItem('mbkd_sim_projects')||'[]').filter(x=>x.id!==id)));refreshSavedProjects();showToast('Projet supprimé de cet appareil');}

// TRACKING
function setTrack(code) {
  document.getElementById('trackingCode').value = code;
  trackShipment();
}

function trackShipment() {
  const code = document.getElementById('trackingCode').value.trim().toUpperCase();
  const box = document.getElementById('trackingResult');
  const data = SHIPMENTS_DB[code];
  if (!data) {
    box.innerHTML = `<p style="color:var(--red); font-weight:700;">Aucun dossier trouvé pour "${code}". Vérifiez le numéro ou contactez-nous au +242 06 807 86 19 / +242 05 706 05 36.</p>`;
    return;
  }
  box.innerHTML = `
    <div style="background:var(--blue-light); padding:14px; border-radius:10px; margin-bottom:14px;">
      <strong style="color:var(--navy); display:block;">${data.cargo}</strong>
      <span style="font-size:12.5px; color:var(--muted);">Trajet : ${data.origin} → ${data.dest}</span>
    </div>
    ${data.steps.map(st => `
      <div class="track-step ${st.done ? 'done' : ''}">
        <strong style="font-size:12px; color:${st.done ? 'var(--wa-green)' : 'var(--blue)'};">${st.date}</strong>
        <p style="font-size:13.5px; font-weight:600;">${st.done ? '✅' : '⏳'} ${st.label}</p>
      </div>
    `).join('')}
  `;
}

function submitTicket(e) {
  e.preventDefault();
  const name = document.getElementById('ticketName').value;
  const phone = document.getElementById('ticketPhone').value;
  const domain = document.getElementById('ticketDomain').value;
  const desc = document.getElementById('ticketDesc').value;
  showToast('Préparation de votre demande SAV sur WhatsApp.');
  openWaModal(`URGENCE SAV MBKD – Client: ${name} (${phone}) | Domaine: ${domain} | Détail: ${desc}`);
}

// PROFORMA QUOTE
function renderQuotePreview() {
  const paper = document.getElementById('proformaPaper');
  if (!paper) return;
  const client = document.getElementById('quoteClientName')?.value || 'Client / Entreprise';
  const phone = document.getElementById('quoteClientPhone')?.value || 'Non renseigné';
  const city = document.getElementById('quoteClientCity')?.value || 'Pointe-Noire';
  const notes = document.getElementById('quoteNotes')?.value || '';
  const ref = 'DEV-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
  const today = new Date().toLocaleDateString('fr-FR');

  const items = cart.length > 0 ? cart : [
    { title: 'Moto Tricycle TVS King 200cc (6 Places) – Promo Fret & Douane Inclus', price: 997000, qty: 1 }
  ];
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  paper.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:2px solid var(--navy); padding-bottom:12px;">
      <div>
        <strong style="font-family:Montserrat; font-size:18px; color:var(--red);">MBKD <span style="color:var(--blue);">Multitech</span></strong>
        <div style="font-size:11.5px; color:var(--muted);">Engineering & Technical Solutions<br>Centre-ville Pointe-Noire, derrière ex Bouda Bar, 39 Rue Atali<br>Tél: +242 06 807 86 19 / +242 05 706 05 36</div>
      </div>
      <div style="text-align:right;">
        <span style="background:var(--navy); color:#fff; padding:4px 10px; border-radius:4px; font-weight:800; font-size:12px;">DEVIS PROFORMA</span>
        <div style="font-size:12px; margin-top:6px;">Réf : <strong>${ref}</strong><br>Date : ${today}</div>
      </div>
    </div>
    <div style="margin:12px 0; font-size:13px; background:var(--bg); padding:10px; border-radius:8px;">
      <strong>Client :</strong> ${client} &nbsp;|&nbsp; <strong>Tél :</strong> ${phone} &nbsp;|&nbsp; <strong>Ville :</strong> ${city}
    </div>
    <table class="prof-table">
      <thead><tr><th>Désignation</th><th>Qté</th><th>P.U.</th><th>Total</th></tr></thead>
      <tbody>
        ${items.map(i => `<tr><td>${i.title}</td><td>${i.qty}</td><td>${formatFCFA(i.price)}</td><td><strong>${formatFCFA(i.price * i.qty)}</strong></td></tr>`).join('')}
      </tbody>
    </table>
    <div style="text-align:right; font-size:18px; font-weight:900; color:var(--navy); margin-top:10px;">
      TOTAL ESTIMATIF : <span style="color:var(--red);">${formatFCFA(total)}</span>
    </div>
    ${notes ? `<p style="font-size:12px; color:var(--muted); margin-top:10px;"><strong>Notes :</strong> ${notes}</p>` : ''}
  `;
}

function sendQuoteWhatsApp() {
  const client = document.getElementById('quoteClientName')?.value || 'Client';
  const items = cart.length > 0 ? cart : [{ title: 'Moto Tricycle TVS 200cc', price: 997000, qty: 1 }];
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const summary = items.map(i => `• ${i.qty}x ${i.title} (${formatFCFA(i.price * i.qty)})`).join('\n');
  const msg = `Bonjour MBKD Multitech, je souhaite valider ce devis proforma :\nClient : ${client}\n${summary}\nTotal : ${formatFCFA(total)}`;
  openWaModal(msg);
}

// WHATSAPP MODAL
function openWaModal(customText) {
  const text = encodeURIComponent(customText || 'Bonjour MBKD Multitech, je souhaite avoir un renseignement ou un devis.');
  document.getElementById('waLink1').href = `https://wa.me/242068078619?text=${text}`;
  document.getElementById('waLink2').href = `https://wa.me/242057060536?text=${text}`;
  document.getElementById('waModal').classList.add('open');
}

function closeWaModal() {
  document.getElementById('waModal').classList.remove('open');
}

function submitContactForm(e) {
  e.preventDefault();
  const fields = e.target.querySelectorAll('input, select, textarea');
  const [name, phone, subject, message] = Array.from(fields).map(field => field.value.trim());
  const text = `Bonjour MBKD MULTITECH,\n\nNom : ${name}\nTéléphone : ${phone}\nSujet : ${subject}\nMessage : ${message}\n\nMerci de me recontacter.`;
  openWaModal(text);
  e.target.reset();
}



async function submitSourcingRequest(e) {
 e.preventDefault(); const form=e.target; const val=id=>(document.getElementById(id)?.value||'').trim();
 const payload={client_type:val('srcClientType'),company:val('srcCompany'),contact_name:val('srcContact'),phone:val('srcPhone'),email:val('srcEmail'),country_city:val('srcCountry'),category:val('srcCategory'),origin:val('srcOrigin'),product:val('srcProduct'),quantity:val('srcQuantity'),budget:val('srcBudget'),delivery_location:val('srcDelivery'),deadline:val('srcDeadline'),specifications:val('srcSpecs'),logistics:val('srcLogistics'),notes:val('srcNotes')};
 const btn=form.querySelector('button[type="submit"]');btn.disabled=true;btn.textContent='ENREGISTREMENT...';
 try{const res=await fetch('/api/sourcing',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await res.json();if(!res.ok)throw new Error(data.error||'Échec de l’enregistrement.');const msg=`Bonjour MBKD MULTITECH, ma demande est enregistrée.\\nDossier : ${data.reference}\\nClient : ${payload.company}\\nProduit : ${payload.product}\\nQuantité : ${payload.quantity}`;showToast(`Demande enregistrée : ${data.reference}`);window.open('https://wa.me/242068078619?text='+encodeURIComponent(msg),'_blank','noopener');form.reset();document.getElementById('clientChatReference').value=data.reference;document.getElementById('clientChatPhone').value=payload.phone;connectClientChat();}
 catch(err){alert(err.message+' Contactez MBKD au +242 06 807 86 19 si le problème persiste.');}
 finally{btn.disabled=false;btn.textContent='📲 TRANSMETTRE MA DEMANDE SUR WHATSAPP';}
}
/* ADMINISTRATION SOURCING */
let adminRequests=[];const ADMIN_STATUSES=['Nouvelle','En analyse','Devis envoyé','En négociation','Commande confirmée','Terminée','Annulée'];
const adminEsc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function adminApi(url,options={}){const r=await fetch(url,{...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});const d=await r.json().catch(()=>({}));if(r.status===401){showAdminLogin();throw Error('Session expirée. Reconnectez-vous.');}if(!r.ok)throw Error(d.error||'Erreur serveur.');return d;}
function showAdminLogin(){document.getElementById('adminLoginPanel').hidden=false;document.getElementById('adminDashboard').hidden=true;}
async function adminLogin(e){e.preventDefault();const err=document.getElementById('adminLoginError');err.textContent='';try{await adminApi('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('adminPassword').value})});document.getElementById('adminPassword').value='';document.getElementById('adminLoginPanel').hidden=true;document.getElementById('adminDashboard').hidden=false;await loadAdminRequests();}catch(x){err.textContent=x.message;}}
async function adminLogout(){try{await adminApi('/api/admin/logout',{method:'POST',body:'{}'});}catch(e){}showAdminLogin();}
async function loadAdminRequests(){const el=document.getElementById('adminRequestList');el.innerHTML='<p>Chargement...</p>';try{const d=await adminApi('/api/admin/requests');adminRequests=d.requests||[];renderAdminStats();filterAdminRequests();}catch(e){el.innerHTML=`<p class="admin-error">${adminEsc(e.message)}</p>`;}}
function renderAdminStats(){const a=[['Total dossiers',adminRequests.length],['Nouvelles',adminRequests.filter(x=>x.status==='Nouvelle').length],['En traitement',adminRequests.filter(x=>['En analyse','Devis envoyé','En négociation'].includes(x.status)).length],['Commandes confirmées',adminRequests.filter(x=>x.status==='Commande confirmée').length]];document.getElementById('adminStats').innerHTML=a.map(([k,v])=>`<div class="admin-stat"><strong>${v}</strong><span>${k}</span></div>`).join('');}
function filterAdminRequests(){const q=(document.getElementById('adminSearch')?.value||'').toLowerCase(),s=document.getElementById('adminStatusFilter')?.value||'';const rows=adminRequests.filter(r=>(!s||r.status===s)&&[r.reference,r.company,r.phone,r.product,r.email].some(v=>String(v||'').toLowerCase().includes(q)));const el=document.getElementById('adminRequestList');if(!rows.length){el.innerHTML='<div class="card">Aucun dossier correspondant.</div>';return;}el.innerHTML=rows.map(r=>`<button class="admin-request-row" onclick="openAdminRequest('${adminEsc(r.id)}')"><span><strong>${adminEsc(r.reference)}</strong><small>${adminEsc(r.company)} · ${adminEsc(r.phone)}</small></span><span><b>${adminEsc(r.status)}</b><small>${adminEsc(r.category)} · ${adminEsc(r.created_at)}</small></span><span class="admin-open">Consulter →</span></button>`).join('');}
function openAdminRequest(id){const r=adminRequests.find(x=>x.id===id);if(!r)return;const el=document.getElementById('adminRequestDetail');el.hidden=false;const pairs=[['Client',r.company],['Type client',r.client_type],['Contact',r.contact_name],['Téléphone',r.phone],['Email',r.email],['Ville / Pays',r.country_city],['Catégorie',r.category],['Origine',r.origin],['Produit',r.product],['Quantité',r.quantity],['Budget',r.budget],['Livraison',r.delivery_location],['Délai',r.deadline],['Services',r.logistics],['Spécifications',r.specifications],['Notes client',r.notes]];el.innerHTML=`<div class="admin-detail-head"><div><h3>Dossier ${adminEsc(r.reference)}</h3><p>Créé le ${adminEsc(r.created_at)}</p></div><button class="btn btn-outline" onclick="this.closest('.admin-detail').hidden=true">Fermer</button></div><div class="admin-detail-grid">${pairs.map(([k,v])=>`<div><small>${k}</small><p>${adminEsc(v||'Non précisé')}</p></div>`).join('')}</div><hr><h4>Traitement administratif</h4><div class="form-row-2"><div class="form-group"><label>Statut</label><select id="adminEditStatus">${ADMIN_STATUSES.map(s=>`<option ${s===r.status?'selected':''}>${s}</option>`).join('')}</select></div><div class="form-group"><label>Responsable</label><input id="adminEditAssigned" value="${adminEsc(r.assigned_to||'')}" placeholder="Nom du conseiller"></div></div><div class="form-group"><label>Notes internes / suivi</label><textarea id="adminEditNote" rows="4">${adminEsc(r.admin_note||'')}</textarea></div><button class="btn btn-primary" onclick="saveAdminRequest('${adminEsc(r.id)}')">ENREGISTRER LES MODIFICATIONS</button><button class="btn btn-outline" onclick="notifySourcingClient('${adminEsc(r.id)}')">PRÉPARER UN WHATSAPP CLIENT</button><div class="admin-chat-box"><h4>💬 Discussion avec le client</h4><div id="adminChatMessages" class="chat-messages" aria-live="polite"></div><form class="chat-compose" onsubmit="sendAdminChatMessage(event,'${adminEsc(r.id)}')"><textarea id="adminChatText" rows="2" maxlength="3000" placeholder="Répondre au client…" required></textarea><button type="submit" class="btn btn-primary">ENVOYER</button></form></div>`;el.scrollIntoView({behavior:'smooth',block:'start'});loadAdminChat(id);}
async function saveAdminRequest(id){try{const body={id,status:document.getElementById('adminEditStatus').value,assigned_to:document.getElementById('adminEditAssigned').value,admin_note:document.getElementById('adminEditNote').value};await adminApi('/api/admin/requests',{method:'PATCH',body:JSON.stringify(body)});showToast('Dossier mis à jour.');await loadAdminRequests();openAdminRequest(id);}catch(e){alert(e.message);}}
function notifySourcingClient(id){const r=adminRequests.find(x=>x.id===id);if(!r)return;const msg=`Bonjour ${r.contact_name||r.company}, concernant votre demande de sourcing ${r.reference}, voici le suivi de votre dossier. MBKD MULTITECH reste à votre disposition.`;const phone=String(r.phone||'').replace(/\\D/g,'');window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,'_blank','noopener');}

/* MESSAGERIE SOURCING – échanges liés à une référence */
let clientChatTimer=null,adminChatTimer=null,activeAdminChatId=null;
const chatEsc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function chatBubble(m){return `<div class="chat-message ${m.sender==='Client'?'from-client':'from-mbkd'}"><div class="chat-message-meta"><strong>${chatEsc(m.sender==='Client'?'Vous / Client':'MBKD MULTITECH')}</strong><time>${chatEsc(new Date(m.created_at).toLocaleString('fr-FR'))}</time></div><p>${chatEsc(m.message).replace(/\n/g,'<br>')}</p></div>`;}
async function chatApi(url,options={}){const r=await fetch(url,{...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Messagerie momentanément indisponible.');return d;}
function clientChatQuery(){return new URLSearchParams({reference:document.getElementById('clientChatReference').value.trim(),phone:document.getElementById('clientChatPhone').value.trim()});}
async function refreshClientChat(){const panel=document.getElementById('clientChatPanel');if(panel.hidden)return;try{const d=await chatApi('/api/chat?'+clientChatQuery());document.getElementById('clientChatMessages').innerHTML=(d.messages||[]).map(chatBubble).join('')||'<p class="chat-empty">Aucun message. Vous pouvez écrire votre premier message à MBKD.</p>';document.getElementById('clientChatTitle').textContent='Dossier '+d.reference;document.getElementById('clientChatStatus').textContent='Actualisé à '+new Date().toLocaleTimeString('fr-FR');const box=document.getElementById('clientChatMessages');box.scrollTop=box.scrollHeight;}catch(e){document.getElementById('clientChatStatus').textContent=e.message;}}
function connectClientChat(){const ref=document.getElementById('clientChatReference').value.trim(),phone=document.getElementById('clientChatPhone').value.trim();if(!ref||!phone){alert('Veuillez saisir la référence du dossier et le téléphone utilisé lors de la demande.');return;}document.getElementById('clientChatPanel').hidden=false;if(clientChatTimer)clearInterval(clientChatTimer);refreshClientChat();clientChatTimer=setInterval(refreshClientChat,6000);}
async function sendClientChatMessage(e){e.preventDefault();const input=document.getElementById('clientChatText'),message=input.value.trim();if(!message)return;try{await chatApi('/api/chat',{method:'POST',body:JSON.stringify({reference:document.getElementById('clientChatReference').value.trim(),phone:document.getElementById('clientChatPhone').value.trim(),message})});input.value='';await refreshClientChat();}catch(x){alert(x.message);}}
async function refreshAdminChat(id){if(activeAdminChatId!==id)return;const box=document.getElementById('adminChatMessages');if(!box)return;try{const d=await chatApi('/api/chat?request_id='+encodeURIComponent(id));box.innerHTML=(d.messages||[]).map(chatBubble).join('')||'<p class="chat-empty">Aucun message envoyé pour le moment.</p>';box.scrollTop=box.scrollHeight;}catch(e){box.innerHTML=`<p class="admin-error">${chatEsc(e.message)}</p>`;}}
function loadAdminChat(id){activeAdminChatId=id;if(adminChatTimer)clearInterval(adminChatTimer);refreshAdminChat(id);adminChatTimer=setInterval(()=>refreshAdminChat(id),6000);}
async function sendAdminChatMessage(e,id){e.preventDefault();const input=document.getElementById('adminChatText'),message=input.value.trim();if(!message)return;try{await chatApi('/api/chat',{method:'POST',body:JSON.stringify({request_id:id,message})});input.value='';await refreshAdminChat(id);}catch(x){alert(x.message);}}

function toggleLanguage() {
  currentLang = currentLang === 'fr' ? 'en' : 'fr';
  document.getElementById('langToggle').textContent = currentLang === 'fr' ? '🇫🇷 FR ▾' : '🇬🇧 EN ▾';
  showToast(currentLang === 'fr' ? 'Langue : Français' : 'Language: English');
}

// INIT
document.addEventListener('DOMContentLoaded', () => {
  renderExpertise();
  filterService('all');
  filterCatalog('all');
  saveCart();
  runSimulation();
  trackShipment();
  renderDeployChecklist();
});

// DEPLOYMENT CHECKLIST & ROADMAP
const DEPLOY_CHECKLIST_ITEMS = [
  "Le domaine et le certificat SSL fonctionnent",
  "Les 3 langues sont opérationnelles",
  "Les 1 000 produits sont importés et contrôlés",
  "Les recherches et filtres produits fonctionnent",
  "Les prix XAF, USD et EUR sont correctement affichés",
  "Les commandes peuvent être passées",
  "Les paiements sont testés",
  "Les factures PDF sont générées",
  "Les clients peuvent suivre leurs commandes",
  "Les demandes de devis arrivent dans l'administration",
  "Le module sourcing est opérationnel",
  "Les droits des administrateurs sont vérifiés",
  "Les versions mobiles sont testées",
  "Les sauvegardes et la sécurité sont validées",
  "La formation et la remise des accès sont réalisées"
];

let checkedSteps = JSON.parse(localStorage.getItem('mbkd_deploy_checks') || '[]');

function renderDeployChecklist() {
  const grid = document.getElementById('deployChecklistGrid');
  if (!grid) return;

  grid.innerHTML = DEPLOY_CHECKLIST_ITEMS.map((label, idx) => {
    const isChecked = checkedSteps.includes(idx);
    return `
      <label class="chk-item ${isChecked ? 'checked' : ''}">
        <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleCheckStep(${idx})">
        <span>${label}</span>
      </label>
    `;
  }).join('');

  const pct = Math.round((checkedSteps.length / DEPLOY_CHECKLIST_ITEMS.length) * 100);
  document.getElementById('checklistProgress').textContent = `${checkedSteps.length} / ${DEPLOY_CHECKLIST_ITEMS.length} validés (${pct}%)`;
  document.getElementById('checklistBar').style.width = `${pct}%`;
}

function toggleCheckStep(idx) {
  if (checkedSteps.includes(idx)) {
    checkedSteps = checkedSteps.filter(i => i !== idx);
  } else {
    checkedSteps.push(idx);
  }
  localStorage.setItem('mbkd_deploy_checks', JSON.stringify(checkedSteps));
  renderDeployChecklist();
}

function copyChecklistText() {
  const lines = DEPLOY_CHECKLIST_ITEMS.map((item, idx) =>
    `${checkedSteps.includes(idx) ? '[x]' : '[ ]'} ${item}`
  ).join('\n');
  navigator.clipboard.writeText(`LISTE DE CONTRÔLE – MBKD MULTITECH\n\n${lines}`);
  showToast('✓ Liste de contrôle copiée dans le presse-papiers');
}



function sendQuoteEmail() {
  const client = document.getElementById('quoteClientName')?.value || 'Client MBKD';
  const phone = document.getElementById('quoteClientPhone')?.value || '';
  const city = document.getElementById('quoteClientCity')?.value || 'Pointe-Noire';
  const notes = document.getElementById('quoteNotes')?.value || '';
  const items = cart.length > 0 ? cart : [{ title: 'Moto Tricycle TVS 200cc', price: 997000, qty: 1 }];
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  
  const summary = items.map(i => `- ${i.qty}x ${i.title} : ${formatFCFA(i.price * i.qty)}`).join('%0D%0A');
  const subject = encodeURIComponent(`Demande de Devis Proforma - ${client} (MBKD Multitech)`);
  const body = encodeURIComponent(`Bonjour l'équipe commerciale MBKD Multitech,

Je souhaite soumettre la demande de devis proforma suivante :

Client / Entreprise : ${client}
Téléphone / WhatsApp : ${phone}
Ville : ${city}

Détails de la commande :
${summary}

Montant Total Estimatif : ${formatFCFA(total)}

Notes complémentaires :
${notes}

Merci de bien vouloir me faire parvenir votre proforma officielle validée.
Cordialement,
${client}`);

  window.location.href = `mailto:mbkdmultitech@gmail.com?subject=${subject}&body=${body}`;
  showToast('Ouverture de votre messagerie pour envoyer le devis à mbkdmultitech@gmail.com');
}

// Initialisation des simulateurs
document.addEventListener('DOMContentLoaded',()=>{if(!applianceData.length){[['Ampoule LED','Éclairage',10,6,6,7],['Téléviseur','Multimédia',100,1,5,7],['Réfrigérateur','Froid',200,1,10,7]].forEach(x=>addAppliance({name:x[0],category:x[1],watts:x[2],qty:x[3],hours:x[4],days:x[5]}));}refreshSavedProjects();runSecuritySimulation();});
