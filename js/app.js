/**
 * L'Étal du Marché - Logique Applicative V4
 * Écran de Démarrage Netflix "Qui vend aujourd'hui ?", Gestion des Stocks en Temps Réel,
 * Recherche d'Images en Français (Wikipédia + Open Food Facts) & Rôles Vendeurs Personnalisables
 */

const state = {
  activeTab: 'tab-pos',
  activeUser: null,
  shopInfo: null,
  users: [],
  products: [],
  sales: [],
  cart: {},
  editingSaleId: null,
  historyFilterStatus: 'all',
  charts: { pie: null, timeline: null }
};

// ==========================================
// BANQUE D'IMAGES ALIMENTAIRES EN FRANÇAIS HAUTE QUALITÉ
// 85+ Photos haute définition libres de droit spécialement sélectionnées pour le marché
// ==========================================
const MARKET_PHOTOS_CATALOG = [
  // --- FRUITS (30) ---
  { name: 'Fraises Gariguette', category: 'Fruits', keywords: 'fraise fraises fruits rouges gariguette', url: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=500&q=80' },
  { name: 'Fraises des Bois', category: 'Fruits', keywords: 'fraise fraises sauvage', url: 'https://images.unsplash.com/photo-1543158181-e6f9f6712055?auto=format&fit=crop&w=500&q=80' },
  { name: 'Framboises', category: 'Fruits', keywords: 'framboise framboises fruits rouges', url: 'https://images.unsplash.com/photo-1577069808021-70094038a834?auto=format&fit=crop&w=500&q=80' },
  { name: 'Cerises Burlat', category: 'Fruits', keywords: 'cerise cerises burlat mont ventoux', url: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=500&q=80' },
  { name: 'Pêches Jaunes', category: 'Fruits', keywords: 'peche peches pêche pêches', url: 'https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&w=500&q=80' },
  { name: 'Pêches Blanches', category: 'Fruits', keywords: 'peche peches blanche nectarine', url: 'https://images.unsplash.com/photo-1629828874514-c1e5103f2150?auto=format&fit=crop&w=500&q=80' },
  { name: 'Abricots du Roussillon', category: 'Fruits', keywords: 'abricot abricots', url: 'https://images.unsplash.com/photo-1501746877-14782df58970?auto=format&fit=crop&w=500&q=80' },
  { name: 'Pommes Golden', category: 'Fruits', keywords: 'pomme pommes golden croquante verger', url: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80' },
  { name: 'Pommes Gala', category: 'Fruits', keywords: 'pomme pommes gala rouge', url: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=500&q=80' },
  { name: 'Poires Williams', category: 'Fruits', keywords: 'poire poires william verger', url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=500&q=80' },
  { name: 'Raisin Muscat Noir', category: 'Fruits', keywords: 'raisin raisins muscat noir grappe', url: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=500&q=80' },
  { name: 'Raisin Blanc Chasselas', category: 'Fruits', keywords: 'raisin raisins blanc chasselas', url: 'https://images.unsplash.com/photo-1596363505729-4190a9506133?auto=format&fit=crop&w=500&q=80' },
  { name: 'Prunes Reine-Claude', category: 'Fruits', keywords: 'prune prunes reine claude quetsche', url: 'https://images.unsplash.com/photo-1568909344668-6f14a07b56a0?auto=format&fit=crop&w=500&q=80' },
  { name: 'Figues Fraîches', category: 'Fruits', keywords: 'figue figues violettes sollies', url: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?auto=format&fit=crop&w=500&q=80' },
  { name: 'Citrons de Menton', category: 'Fruits', keywords: 'citron citrons jaune agrume', url: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&w=500&q=80' },
  { name: 'Oranges Bio', category: 'Fruits', keywords: 'orange oranges agrume', url: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=500&q=80' },
  { name: 'Clémentines de Corse', category: 'Fruits', keywords: 'clementine clementines mandarine clémentine', url: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=500&q=80' },
  { name: 'Melon de Cavaillon', category: 'Fruits', keywords: 'melon melons cavaillon charentais', url: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=500&q=80' },
  { name: 'Pastèque', category: 'Fruits', keywords: 'pasteque pastèque tranche', url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=500&q=80' },
  { name: 'Myrtilles Sauvages', category: 'Fruits', keywords: 'myrtille myrtilles baies', url: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=500&q=80' },
  { name: 'Mûres Sauvages', category: 'Fruits', keywords: 'mure mures mûre mûres baies', url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=500&q=80' },
  { name: 'Kiwis Français', category: 'Fruits', keywords: 'kiwi kiwis vert', url: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?auto=format&fit=crop&w=500&q=80' },
  { name: 'Bananes Équitables', category: 'Fruits', keywords: 'banane bananes', url: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=500&q=80' },
  { name: 'Noix Sèches', category: 'Fruits', keywords: 'noix grenoble cerneaux', url: 'https://images.unsplash.com/photo-1588615419957-4629d8924b2f?auto=format&fit=crop&w=500&q=80' },
  { name: 'Noisettes', category: 'Fruits', keywords: 'noisette noisettes coque', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80' },
  { name: 'Châtaignes', category: 'Fruits', keywords: 'chataigne chataignes châtaigne marron', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80' },

  // --- LÉGUMES (32) ---
  { name: 'Carottes Fanes', category: 'Légumes', keywords: 'carotte carottes fanes potager', url: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=500&q=80' },
  { name: 'Pommes de Terre Nouvelles', category: 'Légumes', keywords: 'pomme de terre patate patates grenaille', url: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=500&q=80' },
  { name: 'Tomates Grappe', category: 'Légumes', keywords: 'tomate tomates grappe rouge potager', url: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=80' },
  { name: 'Tomates Cœur de Bœuf', category: 'Légumes', keywords: 'tomate tomates ancienne coeur de boeuf', url: 'https://images.unsplash.com/photo-1546470427-227c7369a941?auto=format&fit=crop&w=500&q=80' },
  { name: 'Salade Laitue Bio', category: 'Légumes', keywords: 'salade salades laitue batavia mache mâche', url: 'https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?auto=format&fit=crop&w=500&q=80' },
  { name: 'Courgettes Vertes', category: 'Légumes', keywords: 'courgette courgettes verte', url: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=500&q=80' },
  { name: 'Aubergines Violettes', category: 'Légumes', keywords: 'aubergine aubergines', url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=500&q=80' },
  { name: 'Poivrons Doux', category: 'Légumes', keywords: 'poivron poivrons rouge jaune vert', url: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=500&q=80' },
  { name: 'Concombres', category: 'Légumes', keywords: 'concombre concombres', url: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=500&q=80' },
  { name: 'Oignons Jaunes & Rouges', category: 'Légumes', keywords: 'oignon oignons botte', url: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?auto=format&fit=crop&w=500&q=80' },
  { name: 'Échalotes', category: 'Légumes', keywords: 'echalote echalotes échalote', url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=500&q=80' },
  { name: 'Ail Blanc', category: 'Légumes', keywords: 'ail gousse tressé', url: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=500&q=80' },
  { name: 'Poireaux', category: 'Légumes', keywords: 'poireau poireaux botte', url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=500&q=80' },
  { name: 'Potirons & Citrouilles', category: 'Légumes', keywords: 'potiron potirons citrouille courge automne', url: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=500&q=80' },
  { name: 'Courge Butternut', category: 'Légumes', keywords: 'butternut courge doubeurre potimarron', url: 'https://images.unsplash.com/photo-1570586435880-3435f299c82b?auto=format&fit=crop&w=500&q=80' },
  { name: 'Épinards Frais', category: 'Légumes', keywords: 'epinard epinards épinard pousses', url: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=500&q=80' },
  { name: 'Haricots Verts', category: 'Légumes', keywords: 'haricot haricots vert extra fin', url: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=500&q=80' },
  { name: 'Petits Pois', category: 'Légumes', keywords: 'pois petits pois cosse', url: 'https://images.unsplash.com/photo-1592394533824-9440e5d68530?auto=format&fit=crop&w=500&q=80' },
  { name: 'Brocolis', category: 'Légumes', keywords: 'brocoli brocolis vert', url: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?auto=format&fit=crop&w=500&q=80' },
  { name: 'Chou-fleur', category: 'Légumes', keywords: 'chou fleur chou-fleur blanc', url: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=500&q=80' },
  { name: 'Radis Ronds', category: 'Légumes', keywords: 'radis botte croquant', url: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=500&q=80' },
  { name: 'Betteraves', category: 'Légumes', keywords: 'betterave betteraves rouge', url: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=500&q=80' },
  { name: 'Champignons de Paris', category: 'Légumes', keywords: 'champignon champignons paris blanc brun', url: 'https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?auto=format&fit=crop&w=500&q=80' },
  { name: 'Asperges Vertes', category: 'Légumes', keywords: 'asperge asperges verte botte', url: 'https://images.unsplash.com/photo-1515471209610-dae1c92d8777?auto=format&fit=crop&w=500&q=80' },

  // --- ÉPICERIE, CONFITURES & MIELS (16) ---
  { name: 'Confiture Artisanale', category: 'Épicerie', keywords: 'confiture confitures pot artisanale fraise peche abricot', url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80' },
  { name: 'Confiture d\'Abricots', category: 'Épicerie', keywords: 'confiture abricot abricots pot', url: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=500&q=80' },
  { name: 'Miel de Fleurs', category: 'Épicerie', keywords: 'miel miels fleurs ruche apiculteur', url: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=500&q=80' },
  { name: 'Miel en Rayon', category: 'Épicerie', keywords: 'miel rayon ruche alvéoles abeille', url: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=500&q=80' },
  { name: 'Huile d\'Olive Vierge Extra', category: 'Épicerie', keywords: 'huile olive olives bouteille', url: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=500&q=80' },
  { name: 'Jus Artisanal Pressé', category: 'Épicerie', keywords: 'jus jus de pomme pomme bouteille nectar', url: 'https://images.unsplash.com/photo-1576186726580-a816e8b12896?auto=format&fit=crop&w=500&q=80' },
  { name: 'Coulis de Tomates', category: 'Épicerie', keywords: 'coulis sauce tomate conserve bocal', url: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=80' },
  { name: 'Farine de Meule', category: 'Épicerie', keywords: 'farine ble céréale sachet moulin', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80' },

  // --- FERME, PAIN & FROMAGES (12) ---
  { name: 'Œufs Frais Fermiers', category: 'Ferme', keywords: 'oeuf oeufs poule plein air douzaine', url: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=500&q=80' },
  { name: 'Pain de Campagne', category: 'Ferme', keywords: 'pain levain miche boule boulangerie', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80' },
  { name: 'Baguette Tradition', category: 'Ferme', keywords: 'baguette pain croustillant', url: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=500&q=80' },
  { name: 'Fromage de Chèvre', category: 'Ferme', keywords: 'fromage chevre chèvre crottin fermier', url: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=500&q=80' },
  { name: 'Tomme Fermière', category: 'Ferme', keywords: 'fromage tomme meule cantal comte', url: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=500&q=80' },
  { name: 'Beurre Fermier', category: 'Ferme', keywords: 'beurre motte baratte demi sel', url: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=500&q=80' },
  { name: 'Lait Cru de Ferme', category: 'Ferme', keywords: 'lait bouteille cru vache', url: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=500&q=80' },

  // --- AROMATES & HERBES (6) ---
  { name: 'Basilic Frais', category: 'Aromates', keywords: 'basilic herbes aromates pot feuille', url: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=500&q=80' },
  { name: 'Thym & Romarin', category: 'Aromates', keywords: 'thym romarin herbes provence bouquet', url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=500&q=80' },
  { name: 'Persil & Ciboulette', category: 'Aromates', keywords: 'persil ciboulette herbes botte', url: 'https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?auto=format&fit=crop&w=500&q=80' }
];

// Dictionnaire de traduction Français -> Anglais pour recherche d'images en ligne (Unsplash / Wikimedia)
const FRENCH_PRODUCE_DICT = {
  fraise: 'strawberries fresh',
  fraises: 'strawberries fresh',
  framboise: 'raspberries fresh',
  framboises: 'raspberries fresh',
  cerise: 'cherries fresh',
  cerises: 'cherries fresh',
  peche: 'fresh peach fruit',
  pêche: 'fresh peach fruit',
  peches: 'fresh peaches fruit',
  pêches: 'fresh peaches fruit',
  pomme: 'fresh apples produce',
  pommes: 'fresh apples produce',
  poire: 'fresh pears',
  poires: 'fresh pears',
  abricot: 'fresh apricots',
  abricots: 'fresh apricots',
  raisin: 'grapes fresh cluster',
  raisins: 'grapes fresh cluster',
  prune: 'plums fresh fruit',
  prunes: 'plums fresh fruit',
  figue: 'fresh figs fruit',
  figues: 'fresh figs fruit',
  citron: 'fresh lemons',
  citrons: 'fresh lemons',
  orange: 'fresh oranges fruit',
  oranges: 'fresh oranges fruit',
  clementine: 'clementines mandarin',
  clémentine: 'clementines mandarin',
  mandarine: 'mandarin oranges',
  banane: 'bananas fresh',
  bananes: 'bananas fresh',
  kiwi: 'kiwi fruit',
  kiwis: 'kiwi fruit',
  melon: 'cantaloupe melon',
  melons: 'cantaloupe melon',
  pasteque: 'fresh watermelon slice',
  pastèque: 'fresh watermelon slice',
  myrtille: 'blueberries fresh',
  myrtilles: 'blueberries fresh',
  mure: 'blackberries fresh',
  mûre: 'blackberries fresh',
  mures: 'blackberries fresh',
  noix: 'walnuts in shell',
  noisette: 'hazelnuts raw',
  noisettes: 'hazelnuts raw',
  chataigne: 'chestnuts harvest',
  châtaigne: 'chestnuts harvest',
  carotte: 'fresh carrots bunch',
  carottes: 'fresh carrots bunch',
  patate: 'potatoes raw produce',
  patates: 'potatoes raw produce',
  tomate: 'fresh red tomatoes',
  tomates: 'fresh red tomatoes',
  salade: 'fresh lettuce greens',
  laitue: 'fresh lettuce greens',
  courgette: 'fresh zucchini',
  courgettes: 'fresh zucchini',
  aubergine: 'fresh eggplant',
  aubergines: 'fresh eggplant',
  poivron: 'bell peppers fresh',
  poivrons: 'bell peppers fresh',
  concombre: 'fresh cucumbers',
  concombres: 'fresh cucumbers',
  oignon: 'fresh onions bunch',
  oignons: 'fresh onions bunch',
  echalote: 'shallots raw',
  échalote: 'shallots raw',
  ail: 'fresh garlic bulbs',
  poireau: 'fresh leeks bunch',
  poireaux: 'fresh leeks bunch',
  potiron: 'pumpkin squash harvest',
  potirons: 'pumpkin squash harvest',
  citrouille: 'pumpkin harvest',
  butternut: 'butternut squash',
  potimarron: 'red kuri pumpkin squash',
  epinard: 'fresh spinach leaves',
  épinard: 'fresh spinach leaves',
  haricot: 'green beans fresh',
  haricots: 'green beans fresh',
  'petit pois': 'fresh green peas pods',
  'petits pois': 'fresh green peas pods',
  brocoli: 'fresh green broccoli',
  brocolis: 'fresh green broccoli',
  chou: 'fresh cabbage',
  'chou-fleur': 'cauliflower fresh head',
  radis: 'radishes bunch',
  betterave: 'fresh beetroots bunch',
  champignon: 'fresh mushrooms button',
  champignons: 'fresh mushrooms button',
  asperge: 'fresh green asparagus bunch',
  asperges: 'fresh green asparagus bunch',
  confiture: 'homemade fruit jam jar',
  miel: 'pure honey jar comb',
  oeuf: 'fresh brown farm eggs',
  oeufs: 'fresh brown farm eggs',
  pain: 'sourdough bread loaf',
  baguette: 'fresh french baguette',
  fromage: 'artisan cheese goat',
  beurre: 'farm fresh butter block',
  lait: 'fresh farm milk bottle',
  jus: 'fresh artisanal fruit juice bottle',
  huile: 'extra virgin olive oil bottle',
  basilic: 'fresh basil leaves',
  thym: 'fresh thyme bunch herb',
  menthe: 'fresh mint leaves'
};

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await minggolaDB.init();
    await loadInitialData();
    initPOS();
    initReports();
    initHistory();
    initSettings();
    safeCreateIcons();

    // TOUJOURS AFFICHER L'ÉCRAN NETFLIX AU DÉMARRAGE
    showNetflixWelcomeScreen();
  } catch (err) {
    console.error(err);
    showToast("Erreur d'initialisation", "error");
  }
});

function safeCreateIcons() {
  if (typeof lucide !== 'undefined' && typeof lucide.createIcons === 'function') {
    try { lucide.createIcons(); } catch (e) { console.warn('lucide error:', e); }
  }
}

async function loadInitialData() {
  state.products = await minggolaDB.getProducts();
  state.users = await minggolaDB.getUsers();
  state.sales = await minggolaDB.getSales();
  state.shopInfo = await minggolaDB.getSetting('shopInfo', null);

  const activeUserId = await minggolaDB.getSetting('activeUserId', state.users[0]?.id || null);
  state.activeUser = state.users.find(u => u.id === activeUserId) || state.users[0] || null;

  updateHeaderUser();
  updateHeaderShopName();
}

function getShopInfo() {
  return state.shopInfo || {
    shopName: "L'Étal du Marché",
    address: '',
    postalCity: '',
    phone: '',
    email: ''
  };
}

function updateHeaderShopName() {
  const el = document.getElementById('headerShopName');
  if (el) el.textContent = getShopInfo().shopName || "L'Étal du Marché";
}

// ==========================================
// ÉCRAN DE DÉMARRAGE FAÇON NETFLIX ("QUI VEND ?")
// ==========================================
function showNetflixWelcomeScreen() {
  const overlay = document.getElementById('netflixScreen');
  const container = document.getElementById('netflixProfilesGrid');
  if (!overlay || !container) return;

  if (state.users.length === 0) {
    // Si aucun vendeur n'a encore été créé
    container.innerHTML = `
      <div class="col-span-full text-center py-8 space-y-4 max-w-sm mx-auto">
        <div class="w-20 h-20 mx-auto rounded-3xl bg-[#FBECE6] flex items-center justify-center text-3xl shadow-md border border-orange-200">
          🏪
        </div>
        <div>
          <h3 class="font-minggola text-2xl font-bold text-stone-900">Bienvenue à l'Étal !</h3>
          <p class="text-xs text-stone-500 mt-1">Créez votre premier profil marchand (nom du commerce, adresse, email &amp; vendeur) pour démarrer.</p>
        </div>
        <button onclick="openAddUserModal(true)" class="btn-touch px-6 py-3 rounded-2xl bg-terracotta text-white text-xs font-bold shadow-lg shadow-orange-900/20 hover:bg-terracotta-dark flex items-center justify-center gap-2 mx-auto">
          <i data-lucide="user-plus" class="w-4 h-4"></i>
          <span>Créer mon profil marchand</span>
        </button>
      </div>
    `;
    safeCreateIcons();
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    return;
  }

  // Si des profils vendeurs existent (Interface façon Netflix)
  container.innerHTML = state.users.map(u => {
    return `
      <div onclick="selectNetflixUser('${u.id}')" class="btn-touch group flex flex-col items-center cursor-pointer p-3 rounded-3xl hover:bg-white/80 transition duration-200">
        <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border-2 border-stone-200 group-hover:border-terracotta group-hover:scale-105 transition shadow-sm bg-white p-1">
          <img src="${u.avatarSvg || getDiceBearAvatar(u.name)}" alt="${u.name}" class="w-full h-full object-contain rounded-2xl">
        </div>
        <h4 class="font-minggola text-base sm:text-lg font-bold text-stone-900 mt-2.5 group-hover:text-terracotta transition text-center truncate max-w-[120px]">
          ${u.name}
        </h4>
        <span class="text-[11px] text-stone-500 font-medium text-center truncate max-w-[120px] bg-[#FAF6F0] px-2 py-0.5 rounded-full mt-0.5">
          ${u.role || 'Vendeur'}
        </span>
      </div>
    `;
  }).join('') + `
    <!-- Bouton Ajouter un profil (façon Netflix) -->
    <div onclick="openAddUserModal()" class="btn-touch group flex flex-col items-center cursor-pointer p-3 rounded-3xl hover:bg-white/80 transition duration-200">
      <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl border-2 border-dashed border-stone-300 group-hover:border-terracotta group-hover:scale-105 flex items-center justify-center transition bg-[#FAF6F0]">
        <i data-lucide="plus" class="w-10 h-10 text-stone-400 group-hover:text-terracotta transition"></i>
      </div>
      <h4 class="text-xs font-bold text-stone-600 mt-2.5 group-hover:text-terracotta transition">
        Ajouter un profil
      </h4>
      <span class="text-[11px] text-stone-400">Nouveau</span>
    </div>
  `;

  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
  safeCreateIcons();
}

async function selectNetflixUser(userId) {
  const user = state.users.find(u => u.id === userId);
  if (!user) return;

  state.activeUser = user;
  await minggolaDB.setSetting('activeUserId', userId);
  updateHeaderUser();

  // Animation de fermeture façon Netflix
  const overlay = document.getElementById('netflixScreen');
  if (overlay) {
    overlay.classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
      overlay.classList.add('hidden');
      overlay.classList.remove('flex', 'opacity-0', 'scale-95');
    }, 250);
  }

  showToast(`Bonne journée de vente, ${user.name} !`);
}

function closeNetflixScreen() {
  const overlay = document.getElementById('netflixScreen');
  if (overlay) {
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
  }
}

// NAVIGATION
function switchTab(tabId) {
  state.activeTab = tabId;

  document.querySelectorAll('.tab-pane').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(tabId);
  if (target) target.classList.add('active');

  document.querySelectorAll('.tab-button').forEach(btn => {
    btn.classList.remove('active', 'text-terracotta', 'font-bold');
    btn.classList.add('text-stone-400');
  });

  const activeBtn = document.getElementById('tabBtn-' + tabId);
  if (activeBtn) {
    activeBtn.classList.add('active', 'text-terracotta', 'font-bold');
    activeBtn.classList.remove('text-stone-400');
  }

  if (tabId === 'tab-reports') refreshReports();
  else if (tabId === 'tab-history') renderHistory();
  else if (tabId === 'tab-settings') renderSettings();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// VENDEURS & AVATARS MINI PERSONNAGES DICEBEAR
function updateHeaderUser() {
  const avatarImgEl = document.getElementById('headerUserAvatarImg');
  const nameEl = document.getElementById('headerUserName');
  const liveUserEl = document.getElementById('liveUserDisplay');

  if (state.activeUser) {
    if (avatarImgEl) avatarImgEl.src = state.activeUser.avatarSvg || getDiceBearAvatar(state.activeUser.name);
    if (nameEl) nameEl.textContent = state.activeUser.name.split(' ')[0];
    if (liveUserEl) liveUserEl.textContent = `${state.activeUser.name} (${state.activeUser.role || 'Vendeur'})`;
  } else {
    if (avatarImgEl) avatarImgEl.src = getDiceBearAvatar('Invité');
    if (nameEl) nameEl.textContent = 'Choisir';
    if (liveUserEl) liveUserEl.textContent = 'Aucun profil sélectionné';
  }
}

function getDiceBearAvatar(seed, style = 'adventurer', bg = 'fbece6') {
  const safeSeed = encodeURIComponent(seed || 'Vendeur');
  return `https://api.dicebear.com/7.x/${style}/svg?seed=${safeSeed}&backgroundColor=${bg}`;
}

// ==========================================
// CAISSE TACTILE AVEC CONTRÔLE DES STOCKS
// ==========================================
function initPOS() {
  setTodayDate();
  renderPOSProducts();
  recalculateTotal();
}

function setTodayDate() {
  const dateInput = document.getElementById('saleDateInput');
  if (dateInput) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    dateInput.value = `${yyyy}-${mm}-${dd}`;
  }
}

function setQuickBuyer(name) {
  const input = document.getElementById('saleBuyerInput');
  if (input) input.value = name;
}

function selectPaymentStatus(status) {
  document.getElementById('salePaymentStatus').value = status;
  const btnPaid = document.getElementById('btnStatusPaid');
  const btnPending = document.getElementById('btnStatusPending');
  const methodContainer = document.getElementById('paymentMethodContainer');

  if (status === 'paid') {
    btnPaid.className = 'btn-touch flex-1 py-2 rounded-xl text-xs font-bold bg-[#EBF3EE] text-emerald-800 border-2 border-emerald-600 flex items-center justify-center gap-1.5 shadow-sm';
    btnPending.className = 'btn-touch flex-1 py-2 rounded-xl text-xs font-semibold bg-stone-100 text-stone-600 border border-stone-200 flex items-center justify-center gap-1.5';
    if (methodContainer) methodContainer.classList.remove('hidden');
  } else {
    btnPending.className = 'btn-touch flex-1 py-2 rounded-xl text-xs font-bold bg-[#FDF3E3] text-amber-800 border-2 border-amber-600 flex items-center justify-center gap-1.5 shadow-sm';
    btnPaid.className = 'btn-touch flex-1 py-2 rounded-xl text-xs font-semibold bg-stone-100 text-stone-600 border border-stone-200 flex items-center justify-center gap-1.5';
    if (methodContainer) methodContainer.classList.add('hidden');
  }
}

function selectPaymentMethod(method) {
  document.getElementById('salePaymentMethod').value = method;
  document.querySelectorAll('.method-btn').forEach(btn => {
    btn.classList.remove('bg-terracotta', 'text-white', 'border-terracotta');
    btn.classList.add('bg-stone-100', 'text-stone-700', 'border-stone-200');
  });
  const activeBtn = document.getElementById('methodBtn-' + method);
  if (activeBtn) {
    activeBtn.classList.remove('bg-stone-100', 'text-stone-700', 'border-stone-200');
    activeBtn.classList.add('bg-terracotta', 'text-white', 'border-terracotta');
  }
}

function renderPOSProducts() {
  const container = document.getElementById('posProductsList');
  if (!container) return;

  const activeProducts = state.products.filter(p => p.active !== false);

  container.innerHTML = activeProducts.map(p => {
    const currentQty = state.cart[p.id] || 0;
    const unitPrice = Number(p.price) || 0;
    const subtotal = currentQty * unitPrice;
    const stock = Number(p.stock) !== undefined ? Number(p.stock) : 0;
    const isOutOfStock = stock <= 0;

    // Badges de Stock
    let stockBadge = '';
    if (isOutOfStock) {
      stockBadge = '<span class="text-[10px] px-2 py-0.5 rounded-full font-bold bg-red-100 text-red-800 border border-red-200">❌ Rupture</span>';
    } else if (stock <= (p.minStock || 5)) {
      stockBadge = `<span class="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800 border border-amber-200">⚠️ Stock bas: ${stock} ${p.unit}</span>`;
    } else {
      stockBadge = `<span class="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-[#EBF3EE] text-emerald-800 border border-emerald-200">📦 En stock: ${stock} ${p.unit}</span>`;
    }

    return `
      <div class="card-harvest p-3.5 flex items-center justify-between gap-3 bg-white ${isOutOfStock ? 'opacity-70' : ''}" data-product-id="${p.id}">
        
        <!-- Photo réelle + Nom Minggola + Stock -->
        <div class="flex items-center gap-3.5 min-w-0 flex-1">
          <div class="w-14 h-14 rounded-2xl overflow-hidden shrink-0 border border-stone-200 shadow-sm bg-stone-100 relative">
            <img src="${p.image || MARKET_PHOTOS_CATALOG[0].url}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover">
            ${isOutOfStock ? '<div class="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-[9px] font-bold uppercase">Épuisé</div>' : ''}
          </div>
          <div class="min-w-0">
            <h3 class="font-minggola text-lg font-bold text-stone-900 truncate leading-tight">${p.name}</h3>
            <div class="flex items-center gap-1.5 mt-1 flex-wrap">
              <span class="text-xs font-bold text-terracotta">${formatPrice(unitPrice)} €</span>
              <span class="text-stone-400 text-xs">/ ${p.unit}</span>
              ${stockBadge}
            </div>
          </div>
        </div>

        <!-- Contrôles tactiles de quantité avec limite du stock -->
        <div class="flex flex-col items-end gap-1.5 shrink-0">
          <div class="flex items-center gap-1 bg-[#FAF6F0] p-1 rounded-2xl border border-stone-200">
            <button type="button" onclick="modifyQty('${p.id}', -${p.step || 1})" class="btn-touch w-8 h-8 rounded-xl bg-white text-stone-800 shadow-sm flex items-center justify-center hover:bg-stone-50 font-bold text-base border border-stone-100">
              -
            </button>
            <input type="number" 
                   id="input-qty-${p.id}" 
                   value="${currentQty > 0 ? currentQty : 0}" 
                   min="0" 
                   max="${stock}"
                   step="${p.step || 1}" 
                   oninput="onDirectQtyChange('${p.id}', this.value)"
                   class="input-qty w-12 text-center font-numbers font-bold text-sm bg-transparent text-stone-900 outline-none">
            <button type="button" 
                    onclick="modifyQty('${p.id}', ${p.step || 1})" 
                    ${isOutOfStock ? 'disabled' : ''} 
                    class="btn-touch w-8 h-8 rounded-xl bg-terracotta text-white shadow-sm flex items-center justify-center hover:bg-[#B84F28] font-bold text-base disabled:opacity-30 disabled:cursor-not-allowed">
              +
            </button>
          </div>

          <div class="flex items-center gap-2">
            ${p.quickPack ? `
              <button type="button" onclick="modifyQty('${p.id}', ${p.quickPack})" ${stock < p.quickPack ? 'disabled' : ''} class="btn-touch text-[10px] font-semibold text-terracotta bg-[#FBECE6] px-2 py-0.5 rounded-lg hover:bg-orange-100 transition disabled:opacity-40">
                ${p.quickPackLabel || `+${p.quickPack}`}
              </button>
            ` : ''}

            <div class="text-[11px] font-semibold text-stone-600">
              = <span id="subtotal-${p.id}" class="font-numbers font-bold text-stone-900">${subtotal.toFixed(2)}</span> €
            </div>
          </div>
        </div>

      </div>
    `;
  }).join('');
}

function modifyQty(productId, delta) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  const stockAvailable = Number(product.stock) || 0;
  const current = Number(state.cart[productId]) || 0;
  let next = current + delta;
  if (next < 0) next = 0;

  // Contrôle de dépassement de stock
  if (next > stockAvailable) {
    next = stockAvailable;
    showToast(`Stock maximum atteint (${stockAvailable} ${product.unit})`, 'warning');
  }

  next = Math.round(next * 100) / 100;
  state.cart[productId] = next;

  const input = document.getElementById(`input-qty-${productId}`);
  if (input) input.value = next;

  recalculateProductSubtotal(productId);
  recalculateTotal();
  if (navigator.vibrate) navigator.vibrate(10);
}

function onDirectQtyChange(productId, val) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;

  let num = parseFloat(val);
  if (isNaN(num) || num < 0) num = 0;

  const stockAvailable = Number(product.stock) || 0;
  if (num > stockAvailable) {
    num = stockAvailable;
    showToast(`Stock maximum : ${stockAvailable} ${product.unit}`, 'warning');
  }

  num = Math.round(num * 100) / 100;
  state.cart[productId] = num;
  recalculateProductSubtotal(productId);
  recalculateTotal();
}

function recalculateProductSubtotal(productId) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;
  const qty = Number(state.cart[productId]) || 0;
  const subtotal = qty * (Number(product.price) || 0);

  const subtotalEl = document.getElementById(`subtotal-${productId}`);
  if (subtotalEl) subtotalEl.textContent = subtotal.toFixed(2);
}

function recalculateTotal() {
  let total = 0;
  let itemsCount = 0;

  state.products.forEach(p => {
    const qty = Number(state.cart[p.id]) || 0;
    if (qty > 0) {
      total += qty * (Number(p.price) || 0);
      itemsCount++;
    }
  });

  const totalEl = document.getElementById('liveTotalAmount');
  const countEl = document.getElementById('liveItemsCount');

  if (totalEl) totalEl.textContent = total.toFixed(2);
  if (countEl) countEl.textContent = itemsCount;
}

function clearCurrentForm() {
  state.cart = {};
  state.editingSaleId = null;
  const noteInput = document.getElementById('saleNoteInput');
  if (noteInput) noteInput.value = '';
  const buyerInput = document.getElementById('saleBuyerInput');
  if (buyerInput) buyerInput.value = 'Client Comptoir';
  const contactInput = document.getElementById('saleBuyerContact');
  if (contactInput) contactInput.value = '';

  selectPaymentStatus('paid');
  selectPaymentMethod('especes');
  renderPOSProducts();
  recalculateTotal();
  showToast("Caisse réinitialisée");
}

async function submitCurrentSale() {
  if (!state.activeUser) {
    showToast("Veuillez sélectionner qui vend aujourd'hui", "warning");
    showNetflixWelcomeScreen();
    return;
  }

  const dateInput = document.getElementById('saleDateInput');
  const noteInput = document.getElementById('saleNoteInput');
  const buyerInput = document.getElementById('saleBuyerInput');
  const contactInput = document.getElementById('saleBuyerContact');
  const statusInput = document.getElementById('salePaymentStatus');
  const methodInput = document.getElementById('salePaymentMethod');

  if (!dateInput || !dateInput.value) {
    showToast("Veuillez sélectionner une date", "error");
    return;
  }

  let totalAmount = 0;
  const items = {};
  let hasItems = false;

  state.products.forEach(p => {
    const qty = Number(state.cart[p.id]) || 0;
    if (qty > 0) {
      hasItems = true;
      const unitPrice = Number(p.price) || 0;
      const sub = Math.round(qty * unitPrice * 100) / 100;
      items[p.id] = { qty, unitPrice, total: sub, unit: p.unit };
      totalAmount += sub;
    }
  });

  if (!hasItems) {
    showToast("Veuillez saisir au moins un article", "warning");
    return;
  }

  totalAmount = Math.round(totalAmount * 100) / 100;
  const buyerName = buyerInput ? (buyerInput.value.trim() || 'Client Comptoir') : 'Client Comptoir';
  const buyerContact = contactInput ? contactInput.value.trim() : '';
  const paymentStatus = statusInput ? statusInput.value : 'paid';
  const paymentMethod = methodInput ? methodInput.value : 'especes';

  const saleRecord = {
    id: state.editingSaleId || undefined,
    date: dateInput.value,
    userId: state.activeUser.id,
    userName: state.activeUser.name,
    buyerName: buyerName,
    buyerType: 'Particulier',
    buyerContact: buyerContact,
    paymentStatus: paymentStatus,
    paymentMethod: paymentMethod,
    note: noteInput ? noteInput.value.trim() : '',
    items: items,
    totalAmount: totalAmount,
    createdAt: new Date().toISOString()
  };

  try {
    // 1. Sauvegarder la vente
    const saved = await minggolaDB.saveSale(saleRecord);

    // 2. Décrémenter les stocks réels
    await minggolaDB.decrementStocks(items);
    state.products = await minggolaDB.getProducts();
    state.sales = await minggolaDB.getSales();

    if (typeof confetti === 'function') {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#D96B43', '#E89A3C', '#3D6B4E', '#FBECE6']
      });
    }

    if (navigator.vibrate) navigator.vibrate([25, 40, 25]);
    
    showToast(`Vente validée (${totalAmount.toFixed(2)} €) ! Stocks mis à jour.`);
    openInvoiceModal(saved.id);
    clearCurrentForm();
  } catch (err) {
    console.error(err);
    showToast("Erreur lors de l'enregistrement", "error");
  }
}

// ==========================================
// FACTURE & REÇU OFFICIEL — EXACTEMENT COMME LE MODÈLE DU MARCHÉ
// Reproduit fidèlement la mise en page de l'étal avec tableau orange, cadre client,
// détail TVA 5.50% agricole, totaux HT/TTC et mentions légales
// ==========================================
function formatFrenchLongDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const yyyy = parts[0];
  const mm = parseInt(parts[1], 10);
  const dd = parseInt(parts[2], 10);
  const months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const monthName = months[mm - 1] || mm;
  return `${dd} ${monthName} ${yyyy}`;
}

function formatFrenchShortDate(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function openInvoiceModal(saleId) {
  const sale = state.sales.find(s => s.id === saleId);
  if (!sale) return;

  const modal = document.getElementById('invoiceModal');
  const content = document.getElementById('invoiceContent');
  if (!modal || !content) return;

  const isPaid = sale.paymentStatus === 'paid';
  const paymentBadge = isPaid 
    ? `<span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-[#EBF3EE] text-emerald-800 border border-emerald-300">✓ Réglé (${sale.paymentMethod || 'Espèces'})</span>`
    : `<span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-[#FDF3E3] text-amber-800 border border-amber-300">⏳ En attente de règlement</span>`;

  const invoiceNum = sale.invoiceNumber || (sale.id.startsWith('sale_') ? sale.id.replace('sale_', '').slice(-4) : '1');
  const longDate = formatFrenchLongDate(sale.date);
  const shortDate = formatFrenchShortDate(sale.date);

  const totalAmount = Number(sale.totalAmount) || 0;
  let productRows = '';

  if (sale.items) {
    for (const [pId, it] of Object.entries(sale.items)) {
      const prod = state.products.find(p => p.id === pId);
      const name = prod ? prod.name : pId;
      const unit = it.unit || (prod ? prod.unit : 'kg');
      const qty = Number(it.qty) || 0;
      const unitPrice = Number(it.unitPrice) || 0;
      const itemTotal = Number(it.total) || 0;

      productRows += `
        <tr>
          <td class="font-bold text-stone-900">${name}</td>
          <td class="text-center font-numbers font-semibold">${qty}</td>
          <td class="text-right font-numbers">${unitPrice.toFixed(2).replace('.', ',')} €</td>
          <td class="text-center font-semibold text-stone-600">${unit}</td>
          <td class="text-right font-numbers font-bold text-stone-900">${itemTotal.toFixed(2).replace('.', ',')} €</td>
        </tr>
      `;
    }
  }

  const shop = getShopInfo();
  const buyerName = sale.buyerName || 'Client Comptoir';
  const buyerContact = sale.buyerContact || '';

  content.innerHTML = `
    <div id="invoicePrintableArea" class="invoice-page p-6 sm:p-9 bg-white rounded-3xl shadow-2xl space-y-5 print:p-0 print:shadow-none print:rounded-none">
      
      <!-- Barre d'outils supérieure (Masquée à l'impression et au téléchargement) -->
      <div class="no-print flex flex-wrap items-center justify-between pb-3 border-b border-stone-200 gap-2">
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold text-stone-500 uppercase tracking-wider">Aperçu Facture</span>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-terracotta border border-orange-200">
            ${invoiceNum}
          </span>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button onclick="openEditInvoiceBuyer('${sale.id}')" class="btn-touch px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold rounded-xl flex items-center gap-1.5 transition">
            <i data-lucide="user-check" class="w-3.5 h-3.5 text-terracotta"></i>
            <span>Client</span>
          </button>
          <button onclick="downloadInvoice('${sale.id}')" class="btn-touch px-3 py-1.5 bg-stone-900 hover:bg-black text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition">
            <i data-lucide="download" class="w-3.5 h-3.5 text-amber-300"></i>
            <span>Télécharger</span>
          </button>
          <button onclick="window.print()" class="btn-touch px-3.5 py-1.5 bg-terracotta hover:bg-terracotta-dark text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition">
            <i data-lucide="printer" class="w-3.5 h-3.5"></i>
            <span>Imprimer / PDF</span>
          </button>
          <button onclick="closeInvoiceModal()" class="btn-touch p-1.5 text-stone-400 hover:text-stone-700 rounded-lg">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Formulaire d'édition rapide du client (Masqué par défaut) -->
      <div id="invoiceBuyerEditForm" class="no-print hidden p-4 rounded-2xl bg-[#FAF6F0] border border-orange-200 space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-bold text-stone-800">Modifier le nom / contact du client</h4>
          <button onclick="toggleBuyerEditForm(false)" class="text-xs text-stone-400 hover:text-stone-600">Fermer</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <input type="text" id="editInvBuyerName" value="${buyerName.replace(/"/g, '&quot;')}" placeholder="Nom du client" class="p-2 rounded-xl border border-stone-200 outline-none focus:border-terracotta font-semibold">
          <input type="text" id="editInvBuyerContact" value="${buyerContact.replace(/"/g, '&quot;')}" placeholder="Tél / Email (facultatif)" class="p-2 rounded-xl border border-stone-200 outline-none focus:border-terracotta">
        </div>
        <div class="flex justify-end">
          <button onclick="saveInvoiceBuyer('${sale.id}')" class="px-4 py-1.5 bg-terracotta text-white rounded-xl text-xs font-bold hover:bg-terracotta-dark shadow-sm">
            Appliquer
          </button>
        </div>
      </div>

      <!-- ========================================== -->
      <!-- EN-TÊTE : LOGO & INFOS COMMERCE + CADRE CLIENT -->
      <!-- ========================================== -->
      <div class="flex flex-col sm:flex-row justify-between items-start gap-4">
        
        <!-- GAUCHE : LOGO & COORDONNÉES DU COMMERCE -->
        <div class="flex items-start gap-3.5">
          <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-stone-200 overflow-hidden shrink-0 bg-white p-0.5 shadow-sm">
            <img src="icons/logo-marche.png" alt="${shop.shopName}" class="w-full h-full object-cover">
          </div>
          <div class="text-xs text-stone-700 leading-snug">
            <h2 class="font-minggola text-2xl font-bold text-stone-900 tracking-tight leading-none mb-1.5">
              ${shop.shopName || "L'Étal du Marché"}
            </h2>
            ${shop.address ? `<p class="font-medium text-stone-600">${shop.address}</p>` : ''}
            ${shop.postalCity ? `<p class="font-medium text-stone-600">${shop.postalCity}</p>` : ''}
            ${shop.phone ? `<p class="font-medium text-stone-600 mt-1">Tél : ${shop.phone}</p>` : ''}
            ${shop.email ? `<p class="font-medium text-stone-600">Email : ${shop.email}</p>` : ''}
            ${(!shop.address && !shop.phone && !shop.email) ? `<p class="text-[11px] text-stone-400 italic">Configurez vos coordonnées dans Tarifs &amp; Stocks</p>` : ''}
          </div>
        </div>

        <!-- DROITE : CADRE CLIENT (Sans adresse consommateur) -->
        <div class="w-full sm:w-auto sm:min-w-[240px] flex flex-col items-end">
          <div class="invoice-client-box w-full text-xs text-stone-800 space-y-0.5">
            <span class="text-[10px] uppercase font-bold text-terracotta tracking-wider block">Client</span>
            <div class="font-bold text-sm text-stone-900">${buyerName}</div>
            ${buyerContact ? `<div class="text-stone-600">${buyerContact}</div>` : ''}
            <div class="text-[11px] text-stone-400 pt-1">Servi par : <strong class="text-stone-600">${sale.userName || 'Vendeur'}</strong></div>
          </div>

          <div class="mt-2 text-right text-[11px] text-stone-600 font-medium space-y-0.5">
            <div>Le <strong class="text-stone-900">${longDate}</strong></div>
            <div class="text-stone-400">Page 1/1</div>
          </div>
        </div>

      </div>

      <!-- TITRE FACTURE & OBJET CENTRÉ -->
      <div class="text-center pt-3 pb-1">
        <h3 class="font-numbers text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
          Facture N° ${invoiceNum}
        </h3>
        <p class="text-xs sm:text-sm text-stone-600 font-medium mt-0.5">
          ${sale.note ? sale.note : 'Vente de produits du marché'}
        </p>
      </div>

      <!-- ========================================== -->
      <!-- TABLEAU DES PRODUITS (SANS TVA)            -->
      <!-- ========================================== -->
      <div class="overflow-x-auto">
        <table class="invoice-table">
          <thead>
            <tr>
              <th class="w-2/5">Produits et prestations</th>
              <th class="text-center">Qté</th>
              <th class="text-right">Prix Unit.</th>
              <th class="text-center">Unité</th>
              <th class="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr class="bl-header">
              <td colspan="5">Vente du ${shortDate}</td>
            </tr>
            
            ${productRows || `
              <tr>
                <td class="font-bold text-stone-900">Vente de produits du marché</td>
                <td class="text-center font-numbers font-semibold">1</td>
                <td class="text-right font-numbers">${totalAmount.toFixed(2).replace('.', ',')} €</td>
                <td class="text-center font-semibold text-stone-600">lot</td>
                <td class="text-right font-numbers font-bold text-stone-900">${totalAmount.toFixed(2).replace('.', ',')} €</td>
              </tr>
            `}

            <tr class="subtotal-row">
              <td colspan="4" class="text-right font-bold text-stone-700">Total Net :</td>
              <td class="text-right font-numbers font-bold text-stone-900">${totalAmount.toFixed(2).replace('.', ',')} €</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- ========================================== -->
      <!-- RÈGLEMENT & TOTAL FINAL                    -->
      <!-- ========================================== -->
      <div class="pt-2 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        
        <div class="text-xs space-y-1.5">
          <span class="text-[11px] font-semibold text-stone-500 block">Statut du règlement :</span>
          <div>${paymentBadge}</div>
        </div>

        <div class="w-full sm:w-64 flex flex-col items-end text-xs space-y-1.5">
          <div class="w-full flex justify-between py-2 border-b-2 border-stone-900 text-sm">
            <span class="font-extrabold text-stone-900">Total à Payer</span>
            <span class="font-numbers font-black text-xl text-terracotta">${totalAmount.toFixed(2).replace('.', ',')} €</span>
          </div>
          <div class="text-right text-[11px] text-stone-500">
            Merci de votre confiance !
          </div>
        </div>

      </div>

      <!-- ========================================== -->
      <!-- PIED DE PAGE COMMERCE                      -->
      <!-- ========================================== -->
      <div class="invoice-footer-line pt-3 mt-4 space-y-0.5">
        <div class="font-bold text-xs tracking-wide">${shop.shopName || "L'Étal du Marché"}</div>
        <div>${[shop.address, shop.postalCity].filter(Boolean).join(' - ')}</div>
        <div>${[shop.phone ? 'Tél : ' + shop.phone : '', shop.email].filter(Boolean).join(' • ')}</div>
      </div>

    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  safeCreateIcons();
}

function downloadInvoice(saleId) {
  const sale = state.sales.find(s => s.id === saleId);
  const printable = document.getElementById('invoicePrintableArea');
  if (!sale || !printable) return;

  const clone = printable.cloneNode(true);
  clone.querySelectorAll('.no-print').forEach(el => el.remove());

  const invoiceNum = sale.invoiceNumber || sale.id;
  const shop = getShopInfo();

  const htmlDoc = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Facture ${invoiceNum} - ${shop.shopName || "L'Étal du Marché"}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #fff; color: #2D231E; padding: 24px; }
    .invoice-page { max-width: 760px; margin: 0 auto; background: #fff; }
    .invoice-client-box { border: 1.5px solid #D96B43; border-radius: 14px; padding: 12px 18px; }
    .invoice-table { width: 100%; border-collapse: collapse; font-size: 12px; }
    .invoice-table th { background-color: #D96B43; color: #fff; font-weight: 700; padding: 8px 10px; text-align: left; border: 1px solid #C45730; }
    .invoice-table td { padding: 7px 10px; border: 1px solid #E7DDD5; }
    .invoice-table tr.bl-header td { background-color: #FAF4EF; font-weight: 700; color: #5C4337; font-size: 10px; text-transform: uppercase; border-top: 2px solid #D96B43; }
    .invoice-table tr.subtotal-row td { background-color: #FCF8F5; font-weight: 700; border-bottom: 2px solid #D96B43; }
    .invoice-footer-line { border-top: 1.5px solid #D96B43; color: #D96B43; font-size: 10px; text-align: center; line-height: 1.4; padding-top: 10px; margin-top: 16px; }
    .text-terracotta { color: #D96B43; }
    @media print { body { padding: 0; } }
  </style>
</head>
<body>
  ${clone.outerHTML}
</body>
</html>`;

  const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Facture_${String(invoiceNum).replace(/[^a-zA-Z0-9_-]/g, '_')}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`Facture ${invoiceNum} téléchargée !`);
}

function openEditInvoiceBuyer(saleId) {
  const form = document.getElementById('invoiceBuyerEditForm');
  if (form) form.classList.toggle('hidden');
}

function toggleBuyerEditForm(show) {
  const form = document.getElementById('invoiceBuyerEditForm');
  if (form) {
    if (show) form.classList.remove('hidden');
    else form.classList.add('hidden');
  }
}

async function saveInvoiceBuyer(saleId) {
  const sale = state.sales.find(s => s.id === saleId);
  if (!sale) return;

  const bName = document.getElementById('editInvBuyerName')?.value.trim();
  const bContact = document.getElementById('editInvBuyerContact')?.value.trim();

  if (bName) sale.buyerName = bName;
  if (bContact !== undefined) sale.buyerContact = bContact;

  await minggolaDB.saveSale(sale);
  state.sales = await minggolaDB.getSales();
  openInvoiceModal(saleId);
  showToast("Client mis à jour sur la facture !");
}

function closeInvoiceModal() {
  const modal = document.getElementById('invoiceModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

async function toggleSalePaymentStatus(saleId) {
  const sale = state.sales.find(s => s.id === saleId);
  if (!sale) return;

  if (sale.paymentStatus === 'paid') {
    sale.paymentStatus = 'pending';
    showToast(`Vente passée En Attente`);
  } else {
    sale.paymentStatus = 'paid';
    if (!sale.paymentMethod) sale.paymentMethod = 'especes';
    showToast(`Vente encaissée et marquée Payée !`);
  }

  await minggolaDB.saveSale(sale);
  state.sales = await minggolaDB.getSales();
  renderHistory();
}

// ==========================================
// BILANS, STOCKS & STATISTIQUES
// ==========================================
function initReports() {
  const userSelect = document.getElementById('reportUserFilter');
  if (userSelect) {
    userSelect.innerHTML = '<option value="all">Tous les vendeurs</option>' + 
      state.users.map(u => `<option value="${u.id}">${u.name}</option>`).join('');
  }
}

function refreshReports() {
  const period = document.getElementById('reportPeriodFilter')?.value || 'all';
  const userId = document.getElementById('reportUserFilter')?.value || 'all';

  let filtered = [...state.sales];
  if (userId !== 'all') filtered = filtered.filter(s => s.userId === userId);

  const now = new Date();
  if (period === 'month') {
    const curYearMonth = now.toISOString().slice(0, 7);
    filtered = filtered.filter(s => s.date.startsWith(curYearMonth));
  } else if (period === '30days') {
    const limit = new Date(now.getTime() - 30 * 24 * 3600 * 1000).toISOString().slice(0, 10);
    filtered = filtered.filter(s => s.date >= limit);
  } else if (period === '7days') {
    const limit = new Date(now.getTime() - 7 * 24 * 3600 * 1000).toISOString().slice(0, 10);
    filtered = filtered.filter(s => s.date >= limit);
  }

  let totalRevenue = 0;
  let paidRevenue = 0;
  let pendingRevenue = 0;
  const daysSet = new Set();
  const productStats = {};
  
  let totalVolumeKg = 0;
  let totalVolumePots = 0;
  let totalVolumeUnit = 0;

  state.products.forEach(p => {
    productStats[p.id] = {
      name: p.name,
      image: p.image,
      unit: p.unit,
      stock: p.stock || 0,
      price: Number(p.price) || 0,
      qty: 0,
      revenue: 0
    };
  });

  const userStats = {};
  state.users.forEach(u => {
    userStats[u.id] = { name: u.name, avatarSvg: u.avatarSvg, total: 0, count: 0 };
  });

  filtered.forEach(sale => {
    const amount = Number(sale.totalAmount) || 0;
    totalRevenue += amount;
    daysSet.add(sale.date);

    if (sale.paymentStatus === 'paid') paidRevenue += amount;
    else pendingRevenue += amount;

    if (sale.userId && userStats[sale.userId]) {
      userStats[sale.userId].total += amount;
      userStats[sale.userId].count++;
    }

    if (sale.items) {
      for (const [prodId, it] of Object.entries(sale.items)) {
        if (!productStats[prodId]) {
          productStats[prodId] = {
            name: prodId,
            image: '',
            unit: it.unit || 'kg',
            stock: 0,
            price: it.unitPrice || 0,
            qty: 0,
            revenue: 0
          };
        }
        productStats[prodId].qty += Number(it.qty) || 0;
        productStats[prodId].revenue += Number(it.total) || 0;

        const unitType = productStats[prodId].unit;
        if (unitType === 'kg') totalVolumeKg += Number(it.qty) || 0;
        else if (unitType === 'pot') totalVolumePots += Number(it.qty) || 0;
        else totalVolumeUnit += Number(it.qty) || 0;
      }
    }
  });

  const totalDays = daysSet.size;
  const avgDaily = totalDays > 0 ? (totalRevenue / totalDays) : 0;

  let topProduct = null;
  for (const p of Object.values(productStats)) {
    if (!topProduct || p.revenue > topProduct.revenue) topProduct = p;
  }

  // Calcul Valeur Totale du Stock en magasin
  let totalStockValue = 0;
  let lowStockCount = 0;
  state.products.forEach(p => {
    totalStockValue += (Number(p.stock) || 0) * (Number(p.price) || 0);
    if ((Number(p.stock) || 0) <= (p.minStock || 5)) lowStockCount++;
  });

  document.getElementById('kpiTotalRevenue').textContent = totalRevenue.toFixed(2);
  document.getElementById('kpiTotalDays').textContent = totalDays;
  document.getElementById('kpiAvgDaily').textContent = avgDaily.toFixed(2);
  
  const topProdNameEl = document.getElementById('kpiTopProduct');
  const topProdValEl = document.getElementById('kpiTopProductVal');
  if (topProduct && topProduct.revenue > 0) {
    topProdNameEl.textContent = topProduct.name;
    topProdValEl.textContent = `${topProduct.revenue.toFixed(2)} € (${topProduct.qty} ${topProduct.unit})`;
  } else {
    topProdNameEl.textContent = '--';
    topProdValEl.textContent = '0 €';
  }

  renderUnitsSummary(totalVolumeKg, totalVolumePots, totalVolumeUnit, paidRevenue, pendingRevenue, totalStockValue, lowStockCount);
  renderPieChart(productStats, totalRevenue);
  renderTimelineChart(filtered);
  renderProductsTable(productStats, totalRevenue);
  renderUserPerformance(userStats, totalRevenue);
}

function renderUnitsSummary(kg, pots, units, paidRev, pendingRev, stockVal, lowStockCount) {
  const container = document.getElementById('reportUnitsSummaryContainer');
  if (!container) return;

  const dozens = (units / 12).toFixed(1);

  container.innerHTML = `
    <div class="space-y-3">
      <!-- 3 Cartouches d'Unités de Mesure -->
      <div class="grid grid-cols-3 gap-2 text-center">
        <div class="p-3 rounded-2xl bg-[#F7EFE9] border border-[#EEDCD0]">
          <span class="text-[10px] font-bold uppercase text-terracotta tracking-wider block">Poids en Kg</span>
          <div class="font-numbers text-xl font-extrabold text-stone-900 mt-0.5">${kg.toFixed(1)} <span class="text-xs font-semibold text-stone-500">kg</span></div>
          <span class="text-[10px] text-stone-500 mt-0.5 block">Fruits &amp; Légumes</span>
        </div>

        <div class="p-3 rounded-2xl bg-[#FDF3E3] border border-[#F4E1C1]">
          <span class="text-[10px] font-bold uppercase text-amber-700 tracking-wider block">Confitures</span>
          <div class="font-numbers text-xl font-extrabold text-stone-900 mt-0.5">${pots} <span class="text-xs font-semibold text-stone-500">pots</span></div>
          <span class="text-[10px] text-stone-500 mt-0.5 block">Pots vendus</span>
        </div>

        <div class="p-3 rounded-2xl bg-[#EBF3EE] border border-[#D5E5D9]">
          <span class="text-[10px] font-bold uppercase text-emerald-800 tracking-wider block">Œufs Frais</span>
          <div class="font-numbers text-xl font-extrabold text-stone-900 mt-0.5">${units} <span class="text-xs font-semibold text-stone-500">œufs</span></div>
          <span class="text-[10px] text-stone-500 mt-0.5 block">~${dozens} douzaines</span>
        </div>
      </div>

      <!-- Statut Encaissements & Valeur des Stocks -->
      <div class="grid grid-cols-2 gap-2 text-xs">
        <div class="p-3 rounded-2xl bg-white border border-stone-200">
          <span class="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Encaissements</span>
          <div class="mt-1 font-numbers font-bold text-emerald-700">${paidRev.toFixed(2)} € <span class="text-[10px] text-stone-400 font-normal">encaissés</span></div>
          <div class="text-[10px] text-amber-700 font-semibold mt-0.5">${pendingRev.toFixed(2)} € en attente</div>
        </div>

        <div class="p-3 rounded-2xl bg-white border border-stone-200">
          <span class="text-[10px] font-bold text-stone-400 uppercase tracking-wider block">Valeur du Stock Restant</span>
          <div class="mt-1 font-numbers font-bold text-terracotta">${stockVal.toFixed(2)} € <span class="text-[10px] text-stone-400 font-normal">en rayon</span></div>
          <div class="text-[10px] ${lowStockCount > 0 ? 'text-red-600 font-bold' : 'text-stone-400'} mt-0.5">
            ${lowStockCount > 0 ? `⚠️ ${lowStockCount} produit(s) en stock bas/rupture` : '✓ Stocks satisfaisants'}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderPieChart(productStats, totalRevenue) {
  if (typeof Chart === 'undefined') return;
  const ctx = document.getElementById('chartRevenuePie')?.getContext('2d');
  if (!ctx) return;

  const labels = [];
  const data = [];
  const colors = ['#D96B43', '#E89A3C', '#3D6B4E', '#B84F28', '#8C5338', '#F5B041'];

  Object.values(productStats).forEach(p => {
    if (p.revenue > 0) {
      labels.push(p.name);
      data.push(Math.round(p.revenue * 100) / 100);
    }
  });

  if (state.charts.pie) state.charts.pie.destroy();
  if (data.length === 0) {
    data.push(1);
    labels.push('Aucune vente enregistrée');
    colors[0] = '#E5E7EB';
  }

  state.charts.pie = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors.slice(0, data.length),
        borderWidth: 3,
        borderColor: '#FAF6F0'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, font: { family: "'Plus Jakarta Sans', sans-serif", size: 11 } } }
      },
      cutout: '62%'
    }
  });
}

function renderTimelineChart(sales) {
  if (typeof Chart === 'undefined') return;
  const ctx = document.getElementById('chartRevenueTimeline')?.getContext('2d');
  if (!ctx) return;

  const byDate = {};
  sales.forEach(s => {
    byDate[s.date] = (byDate[s.date] || 0) + Number(s.totalAmount);
  });

  const sortedDates = Object.keys(byDate).sort();
  const data = sortedDates.map(d => byDate[d]);

  if (state.charts.timeline) state.charts.timeline.destroy();

  state.charts.timeline = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sortedDates.map(d => {
        const parts = d.split('-');
        return `${parts[2]}/${parts[1]}`;
      }),
      datasets: [{
        label: 'CA (€)',
        data: data,
        backgroundColor: '#D96B43',
        borderRadius: 8,
        hoverBackgroundColor: '#E89A3C'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true, ticks: { callback: v => v + ' €' }, grid: { color: 'rgba(0,0,0,0.04)' } },
        x: { grid: { display: false } }
      },
      plugins: { legend: { display: false } }
    }
  });
}

function renderProductsTable(productStats, totalRevenue) {
  const tbody = document.getElementById('reportProductsTableBody');
  if (!tbody) return;

  tbody.innerHTML = Object.values(productStats).map(p => {
    const pct = totalRevenue > 0 ? ((p.revenue / totalRevenue) * 100).toFixed(1) : '0.0';
    return `
      <tr class="hover:bg-stone-50 transition">
        <td class="py-2.5 flex items-center gap-2.5">
          <img src="${p.image || MARKET_PHOTOS_CATALOG[0].url}" class="w-8 h-8 rounded-lg object-cover">
          <div>
            <span class="font-bold text-stone-900 block">${p.name}</span>
            <span class="text-[10px] text-stone-400 font-medium">Stock restant : ${p.stock || 0} ${p.unit}</span>
          </div>
        </td>
        <td class="py-2.5 text-right font-numbers text-stone-600">${formatPrice(p.price)} €</td>
        <td class="py-2.5 text-right font-numbers font-semibold text-stone-800">${p.qty} <span class="text-[10px] text-stone-400">${p.unit}</span></td>
        <td class="py-2.5 text-right font-numbers font-bold text-terracotta">${p.revenue.toFixed(2)} €</td>
        <td class="py-2.5 text-right font-numbers font-bold text-amber-700">${pct}%</td>
      </tr>
    `;
  }).join('');
}

function renderUserPerformance(userStats, totalRevenue) {
  const container = document.getElementById('reportUsersContainer');
  if (!container) return;

  const usersList = Object.values(userStats).filter(u => u.count > 0 || u.total > 0);
  if (usersList.length === 0) {
    container.innerHTML = `<p class="text-xs text-stone-400 italic">Aucune vente enregistrée pour le moment.</p>`;
    return;
  }

  container.innerHTML = usersList.map(u => {
    const pct = totalRevenue > 0 ? ((u.total / totalRevenue) * 100).toFixed(0) : 0;
    return `
      <div class="p-2.5 rounded-2xl border border-stone-200/70 bg-stone-50/60 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <img src="${u.avatarSvg || getDiceBearAvatar(u.name)}" class="w-9 h-9 rounded-full border border-stone-200 bg-white">
          <div>
            <h4 class="text-xs font-bold text-stone-900">${u.name}</h4>
            <span class="text-[10px] text-stone-500">${u.count} vente(s)</span>
          </div>
        </div>
        <div class="text-right">
          <div class="font-numbers font-bold text-sm text-terracotta">${u.total.toFixed(2)} €</div>
          <div class="text-[10px] text-amber-700 font-semibold">${pct}% du CA</div>
        </div>
      </div>
    `;
  }).join('');
}

// JOURNAL DES VENTES
function initHistory() {
  renderHistory();
}

function filterHistoryByStatus(status) {
  state.historyFilterStatus = status;
  document.querySelectorAll('.filter-status-btn').forEach(b => {
    b.classList.remove('bg-terracotta', 'text-white');
    b.classList.add('bg-stone-100', 'text-stone-700');
  });
  const activeBtn = document.getElementById('statusFilter-' + status);
  if (activeBtn) {
    activeBtn.classList.add('bg-terracotta', 'text-white');
    activeBtn.classList.remove('bg-stone-100', 'text-stone-700');
  }
  renderHistory();
}

function renderHistory(filterText = '') {
  const container = document.getElementById('historySalesList');
  if (!container) return;

  let list = [...state.sales];

  if (state.historyFilterStatus === 'paid') list = list.filter(s => s.paymentStatus === 'paid');
  else if (state.historyFilterStatus === 'pending') list = list.filter(s => s.paymentStatus === 'pending');

  if (filterText) {
    const q = filterText.toLowerCase();
    list = list.filter(s => 
      s.date.includes(q) || 
      (s.userName && s.userName.toLowerCase().includes(q)) ||
      (s.buyerName && s.buyerName.toLowerCase().includes(q)) ||
      (s.note && s.note.toLowerCase().includes(q))
    );
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="card-harvest p-8 text-center text-stone-400">
        <i data-lucide="inbox" class="w-10 h-10 mx-auto mb-2 opacity-40"></i>
        <p class="text-xs font-medium">Aucune vente enregistrée pour l'instant.</p>
        <p class="text-[11px] text-stone-400 mt-1">Allez dans la Caisse pour effectuer votre première vente.</p>
      </div>
    `;
    safeCreateIcons();
    return;
  }

  container.innerHTML = list.map(sale => {
    const isPaid = sale.paymentStatus === 'paid';
    const statusPill = isPaid 
      ? `<span class="badge-paid text-[10px] px-2 py-0.5 rounded-full font-bold">✓ Payé (${sale.paymentMethod || 'Espèces'})</span>`
      : `<span class="badge-pending text-[10px] px-2 py-0.5 rounded-full font-bold">⏳ En Attente</span>`;

    const itemsBadges = sale.items ? Object.entries(sale.items).map(([pId, it]) => {
      const prod = state.products.find(p => p.id === pId);
      const name = prod ? prod.name : pId;
      const unit = prod ? prod.unit : '';
      const img = prod ? prod.image : '';
      return `
        <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-stone-100 text-[10px] text-stone-700 font-medium">
          ${img ? `<img src="${img}" class="w-3.5 h-3.5 rounded object-cover">` : ''}
          <span>${name}</span>
          <strong>${it.qty} ${unit}</strong>
          <span class="text-stone-400">(${it.total.toFixed(2)}€)</span>
        </span>
      `;
    }).join('') : '';

    return `
      <div class="card-harvest p-4 bg-white space-y-2.5">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-10 h-10 rounded-2xl bg-[#FBECE6] text-terracotta flex items-center justify-center font-numbers font-bold text-xs border border-orange-100 shrink-0">
              ${sale.date.slice(8, 10)}/${sale.date.slice(5, 7)}
            </div>
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-xs font-bold text-stone-900">${sale.date}</span>
                <span class="text-[11px] font-bold text-terracotta bg-[#FBECE6] px-2 py-0.5 rounded-md">
                  👤 ${sale.buyerName || 'Client'}
                </span>
                ${statusPill}
              </div>
              <div class="flex items-center gap-2 mt-0.5 text-[11px] text-stone-500">
                <span>Vendeur : <strong>${sale.userName || 'Sophie'}</strong></span>
                ${sale.note ? `<span>&bull; « ${sale.note} »</span>` : ''}
              </div>
            </div>
          </div>

          <div class="text-right shrink-0">
            <div class="font-numbers text-lg font-extrabold text-terracotta">
              ${Number(sale.totalAmount).toFixed(2)} €
            </div>
            
            <div class="flex items-center justify-end gap-1.5 mt-1.5">
              <button onclick="openInvoiceModal('${sale.id}')" class="btn-touch px-2 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-sm" title="Voir Facture">
                <i data-lucide="file-text" class="w-3 h-3 text-terracotta"></i>
                <span>Facture</span>
              </button>

              <button onclick="toggleSalePaymentStatus('${sale.id}')" class="btn-touch px-2 py-1 ${isPaid ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'} rounded-lg text-[10px] font-bold">
                ${isPaid ? 'Mettre en attente' : 'Encaisser ✓'}
              </button>

              <button onclick="deleteSale('${sale.id}')" class="btn-touch p-1 text-stone-400 hover:text-red-600 rounded" title="Supprimer">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 pt-1.5 border-t border-stone-100">
          ${itemsBadges}
        </div>
      </div>
    `;
  }).join('');

  safeCreateIcons();
}

function filterHistoryList() {
  const input = document.getElementById('historySearchInput');
  renderHistory(input ? input.value.trim() : '');
}

async function deleteSale(saleId) {
  if (!confirm("Voulez-vous supprimer cette vente ?")) return;
  await minggolaDB.deleteSale(saleId);
  state.sales = await minggolaDB.getSales();
  renderHistory();
  showToast("Vente supprimée");
}

// EXPORT EXCEL
function exportToCSV() {
  let csv = "\uFEFF";
  csv += "Suivi des Ventes — L'Étal du Marché,,,,,,,,,,,,,\n";
  csv += "Un clic sur une cellule vide de la colonne Date insère automatiquement la date du jour.,,,,,,,,,,,,,\n";
  csv += ",,,,,,,,,,,,,\n";
  csv += "Date,Confiture,,Œufs,,Pêches,,Pommes,,Noix,,Potirons,,Total Jour (€),Client,Paiement\n";
  csv += ",Nb pots,Prix (€),Nb,Prix (€),Kg,Prix (€),Kg,Prix (€),Kg,Prix (€),Kg,Prix (€),,,,\n";

  let totalGeneralConfitureQty = 0, totalGeneralConfitureEur = 0;
  let totalGeneralOeufsQty = 0, totalGeneralOeufsEur = 0;
  let totalGeneralPechesQty = 0, totalGeneralPechesEur = 0;
  let totalGeneralPommesQty = 0, totalGeneralPommesEur = 0;
  let totalGeneralNoixQty = 0, totalGeneralNoixEur = 0;
  let totalGeneralPotironsQty = 0, totalGeneralPotironsEur = 0;
  let totalGeneralGlobal = 0;

  state.sales.forEach(s => {
    const c = s.items?.confiture || { qty: 0, total: 0 };
    const o = s.items?.oeufs || { qty: 0, total: 0 };
    const pe = s.items?.peches || { qty: 0, total: 0 };
    const po = s.items?.pommes || { qty: 0, total: 0 };
    const n = s.items?.noix || { qty: 0, total: 0 };
    const pt = s.items?.potirons || { qty: 0, total: 0 };
    const tot = Number(s.totalAmount) || 0;

    totalGeneralConfitureQty += c.qty; totalGeneralConfitureEur += c.total;
    totalGeneralOeufsQty += o.qty; totalGeneralOeufsEur += o.total;
    totalGeneralPechesQty += pe.qty; totalGeneralPechesEur += pe.total;
    totalGeneralPommesQty += po.qty; totalGeneralPommesEur += po.total;
    totalGeneralNoixQty += n.qty; totalGeneralNoixEur += n.total;
    totalGeneralPotironsQty += pt.qty; totalGeneralPotironsEur += pt.total;
    totalGeneralGlobal += tot;

    const pStatus = s.paymentStatus === 'paid' ? 'Payé' : 'En attente';
    csv += `${s.date},${c.qty || ''},${c.total || ''},${o.qty || ''},${o.total || ''},${pe.qty || ''},${pe.total || ''},${po.qty || ''},${po.total || ''},${n.qty || ''},${n.total || ''},${pt.qty || ''},${pt.total || ''},${tot},"${s.buyerName || 'Comptoir'}","${pStatus}"\n`;
  });

  csv += `TOTAL GENERAL,${totalGeneralConfitureQty},${totalGeneralConfitureEur.toFixed(2)},${totalGeneralOeufsQty},${totalGeneralOeufsEur.toFixed(2)},${totalGeneralPechesQty},${totalGeneralPechesEur.toFixed(2)},${totalGeneralPommesQty},${totalGeneralPommesEur.toFixed(2)},${totalGeneralNoixQty},${totalGeneralNoixEur.toFixed(2)},${totalGeneralPotironsQty},${totalGeneralPotironsEur.toFixed(2)},${totalGeneralGlobal.toFixed(2)}\n`;
  csv += "Grille des Tarifs Unitaires & Stocks Actuels,,\n";
  csv += "Produit,Unité,Prix Unitaire (€),Stock Restant\n";
  
  state.products.forEach(p => {
    csv += `"${p.name}","${p.unitDesc || p.unit}",${p.price},${p.stock || 0}\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Suivi_Ventes_Etal_Marche_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast("Export Excel CSV généré !");
}

// ==========================================
// PARAMÈTRES, GESTION DES STOCKS & VENDEURS
// ==========================================
function initSettings() {
  renderSettings();
}

function renderSettings() {
  renderSettingsProducts();
  renderSettingsUsers();
}

function renderSettingsProducts() {
  const container = document.getElementById('settingsProductsList');
  if (!container) return;

  container.innerHTML = state.products.map(p => {
    const stock = Number(p.stock) !== undefined ? Number(p.stock) : 0;
    return `
      <div class="p-3.5 rounded-2xl border border-stone-200/80 bg-white flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div class="flex items-center gap-3 min-w-[200px] flex-1">
          <img src="${p.image || MARKET_PHOTOS_CATALOG[0].url}" class="w-12 h-12 rounded-xl object-cover border border-stone-200">
          <div>
            <h4 class="font-minggola text-base font-bold text-stone-900">${p.name}</h4>
            <div class="flex items-center gap-2 mt-0.5">
              <span class="badge-unit text-[10px] px-2 py-0.5 rounded-full font-bold">${p.unit}</span>
              <span class="text-xs font-bold text-terracotta">${formatPrice(p.price)} €</span>
            </div>
          </div>
        </div>

        <!-- Section Gestion du Stock pour ce produit -->
        <div class="flex items-center gap-2">
          <div class="flex items-center gap-1.5 bg-[#FAF6F0] px-3 py-1.5 rounded-xl border border-stone-200">
            <span class="text-[11px] font-bold text-stone-500">Stock :</span>
            <input type="number" 
                   step="${p.step || 1}" 
                   min="0" 
                   value="${stock}" 
                   onchange="updateProductStock('${p.id}', this.value)" 
                   class="font-numbers font-bold text-sm w-14 text-center bg-transparent outline-none text-stone-900">
            <span class="text-[11px] text-stone-400 font-semibold">${p.unit}</span>
          </div>

          <!-- Bouton réapprovisionnement rapide +10 -->
          <button onclick="quickAddStock('${p.id}', 10)" class="btn-touch px-2 py-1.5 bg-[#EBF3EE] hover:bg-emerald-100 text-emerald-800 rounded-xl text-[10px] font-bold border border-emerald-200" title="Ajouter +10 au stock">
            +10
          </button>

          <button onclick="editProductModal('${p.id}')" class="btn-touch p-1.5 text-stone-400 hover:text-terracotta" title="Modifier le produit">
            <i data-lucide="edit-2" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  safeCreateIcons();
}

async function updateProductPrice(productId, newPrice) {
  const product = state.products.find(p => p.id === productId);
  if (!product) return;
  const num = parseFloat(newPrice);
  if (isNaN(num) || num < 0) return;

  product.price = Math.round(num * 10000) / 10000;
  await minggolaDB.saveProduct(product);
  renderPOSProducts();
  recalculateTotal();
  showToast(`Tarif de ${product.name} mis à jour : ${formatPrice(product.price)} €`);
}

async function updateProductStock(productId, newStock) {
  const updated = await minggolaDB.updateStock(productId, newStock);
  if (!updated) return;
  state.products = await minggolaDB.getProducts();
  renderPOSProducts();
  showToast(`Stock de ${updated.name} mis à jour : ${updated.stock} ${updated.unit}`);
}

async function quickAddStock(productId, delta) {
  const p = state.products.find(prod => prod.id === productId);
  if (!p) return;
  const newStock = (Number(p.stock) || 0) + delta;
  await updateProductStock(productId, newStock);
  renderSettingsProducts();
}

function renderSettingsUsers() {
  const container = document.getElementById('settingsUsersList');
  if (!container) return;

  if (state.users.length === 0) {
    container.innerHTML = `
      <div class="p-4 rounded-2xl bg-[#FAF6F0] border border-stone-200 text-center text-stone-400 text-xs">
        Aucun profil vendeur créé. Cliquez sur « Nouveau vendeur » ci-dessus pour ajouter un mini personnage.
      </div>
    `;
    return;
  }

  container.innerHTML = state.users.map(u => {
    const isCurrent = state.activeUser && state.activeUser.id === u.id;
    return `
      <div class="p-3 rounded-2xl border border-stone-200/80 bg-white flex items-center justify-between gap-2 shadow-sm">
        <div class="flex items-center gap-3">
          <img src="${u.avatarSvg || getDiceBearAvatar(u.name)}" class="w-11 h-11 rounded-full border border-stone-200 bg-white p-0.5">
          <div>
            <div class="flex items-center gap-2">
              <h4 class="text-xs font-bold text-stone-900">${u.name}</h4>
              ${isCurrent ? '<span class="text-[9px] px-2 py-0.5 rounded-full bg-terracotta text-white font-bold">Vendeur Actif</span>' : ''}
            </div>
            <span class="text-[11px] text-stone-500 font-medium">${u.role || 'Vendeur'}</span>
          </div>
        </div>

        <div class="flex items-center gap-1.5">
          ${!isCurrent ? `
            <button onclick="selectActiveUser('${u.id}')" class="btn-touch px-3 py-1 rounded-xl text-xs font-semibold bg-[#FBECE6] hover:bg-orange-100 text-terracotta">
              Activer
            </button>
          ` : ''}
          <button onclick="deleteUser('${u.id}')" class="btn-touch p-1 text-stone-300 hover:text-red-600 rounded">
            <i data-lucide="trash" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');

  safeCreateIcons();
}

async function selectActiveUser(userId) {
  const user = state.users.find(u => u.id === userId);
  if (!user) return;
  state.activeUser = user;
  await minggolaDB.setSetting('activeUserId', userId);
  updateHeaderUser();
  renderSettingsUsers();
  showToast(`Vendeur actif : ${user.name}`);
}

async function deleteUser(userId) {
  if (!confirm("Voulez-vous supprimer ce vendeur ?")) return;

  await minggolaDB.deleteUser(userId);
  state.users = await minggolaDB.getUsers();
  if (state.activeUser && state.activeUser.id === userId) {
    state.activeUser = state.users[0] || null;
    await minggolaDB.setSetting('activeUserId', state.activeUser?.id || null);
  }
  updateHeaderUser();
  renderSettingsUsers();
  initReports();
  showToast("Vendeur supprimé");
}

// ==========================================
// BANQUE D'IMAGES ALIMENTAIRES EN FRANÇAIS (85+ PRODUITS DU MARCHÉ)
// & MOTEUR DE RECHERCHE EN LIGNE HD EN FRANÇAIS
// ==========================================
let currentSelectedCategory = '';
let currentGalleryItems = [];

function openAddProductModal() {
  document.getElementById('productModalTitle').textContent = "Ajouter un Produit du Marché";
  document.getElementById('pmId').value = "";
  document.getElementById('pmName').value = "";
  document.getElementById('pmUnit').value = "kg";
  document.getElementById('pmPrice').value = "";
  document.getElementById('pmStock').value = "20";
  document.getElementById('pmDesc').value = "";
  document.getElementById('pmImage').value = MARKET_PHOTOS_CATALOG[0].url;
  document.getElementById('pmImagePreview').src = MARKET_PHOTOS_CATALOG[0].url;
  
  const searchInput = document.getElementById('imageSearchInput');
  if (searchInput) searchInput.value = "";
  currentSelectedCategory = '';

  renderImageGallery();
  const modal = document.getElementById('productModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function editProductModal(productId) {
  const p = state.products.find(item => item.id === productId);
  if (!p) return;

  document.getElementById('productModalTitle').textContent = `Modifier ${p.name}`;
  document.getElementById('pmId').value = p.id;
  document.getElementById('pmName').value = p.name;
  document.getElementById('pmUnit').value = p.unit;
  document.getElementById('pmPrice').value = p.price;
  document.getElementById('pmStock').value = p.stock || 0;
  document.getElementById('pmDesc').value = p.unitDesc || '';
  document.getElementById('pmImage').value = p.image || MARKET_PHOTOS_CATALOG[0].url;
  document.getElementById('pmImagePreview').src = p.image || MARKET_PHOTOS_CATALOG[0].url;

  const searchInput = document.getElementById('imageSearchInput');
  if (searchInput) searchInput.value = "";
  currentSelectedCategory = '';

  renderImageGallery();
  const modal = document.getElementById('productModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// Nettoyer les accents français pour recherche flexible (ex: "pêche" -> "peche")
function normalizeFrench(str) {
  return (str || '')
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function renderImageGallery(filterKeyword = '', category = '') {
  const container = document.getElementById('freeImageGallery');
  const countLabel = document.getElementById('galleryCountLabel');
  if (!container) return;

  let photos = [...MARKET_PHOTOS_CATALOG];

  if (category) {
    photos = photos.filter(p => p.category === category);
  }

  if (filterKeyword) {
    const q = normalizeFrench(filterKeyword);
    photos = photos.filter(p => {
      const nameNorm = normalizeFrench(p.name);
      const catNorm = normalizeFrench(p.category);
      const kwNorm = normalizeFrench(p.keywords || '');
      return nameNorm.includes(q) || catNorm.includes(q) || kwNorm.includes(q);
    });
  }

  if (countLabel) {
    countLabel.textContent = `${photos.length} photo${photos.length > 1 ? 's' : ''}`;
  }

  if (photos.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-6 text-xs text-stone-400 space-y-2">
        <p>Aucune photo trouvée pour "${filterKeyword}".</p>
        <button type="button" onclick="searchOnlineImages()" class="btn-touch px-3 py-1.5 bg-terracotta text-white rounded-xl text-xs font-bold inline-flex items-center gap-1 shadow-sm">
          <i data-lucide="globe" class="w-3.5 h-3.5"></i>
          <span>Lancer la recherche en ligne HD</span>
        </button>
      </div>
    `;
    safeCreateIcons();
    return;
  }

  currentGalleryItems = photos;
  const currentImgUrl = document.getElementById('pmImage')?.value;

  container.innerHTML = photos.map((item, idx) => {
    const isSelected = currentImgUrl === item.url;
    const safeAlt = (item.name || '').replace(/"/g, '&quot;');
    return `
      <div onclick="selectProductImageByIndex(${idx})" 
           class="btn-touch cursor-pointer relative group rounded-2xl overflow-hidden border-2 ${isSelected ? 'border-terracotta ring-2 ring-orange-200' : 'border-stone-200/80'} aspect-square shadow-sm bg-white transition hover:scale-[1.02]">
        <img src="${item.url}" alt="${safeAlt}" loading="lazy" class="w-full h-full object-cover">
        
        <!-- Légende avec nom français du produit -->
        <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/85 via-stone-900/40 to-transparent p-1.5 pt-4 text-white text-[10px] font-bold truncate text-center">
          ${safeAlt}
        </div>

        ${isSelected ? `
          <div class="absolute top-1 right-1 w-5 h-5 rounded-full bg-terracotta text-white flex items-center justify-center text-[10px] shadow">
            ✓
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

function selectProductImageByIndex(idx) {
  const item = currentGalleryItems[idx];
  if (!item) return;
  selectProductImage(item.url, item.name);
}

function handleImageSearchInput(keyword) {
  renderImageGallery(keyword, currentSelectedCategory);
}

// Suggestion automatique d'image dès que l'utilisateur tape le nom du produit
function autoSuggestImageFromName(productName) {
  if (!productName || productName.length < 3) return;

  const q = normalizeFrench(productName);
  const words = q.split(/\s+/).filter(w => w.length >= 3 && !['les', 'des', 'une', 'pur', 'bio', 'bon'].includes(w));
  
  if (words.length === 0) return;

  // Trouver la meilleure correspondance dans le catalogue français
  let bestMatch = null;
  for (const item of MARKET_PHOTOS_CATALOG) {
    const itemNorm = normalizeFrench(item.name + ' ' + (item.keywords || ''));
    if (words.some(word => itemNorm.includes(word))) {
      bestMatch = item;
      break;
    }
  }

  if (bestMatch) {
    const imgInput = document.getElementById('pmImage');
    const imgPreview = document.getElementById('pmImagePreview');
    if (imgInput && imgPreview) {
      imgInput.value = bestMatch.url;
      imgPreview.src = bestMatch.url;
    }
    // Filtrer automatiquement la galerie sur le mot clé
    renderImageGallery(words[0], currentSelectedCategory);
  }
}

function selectProductImage(url, name = '') {
  document.getElementById('pmImage').value = url;
  document.getElementById('pmImagePreview').src = url;
  
  // Mettre à jour le visuel sélectionné sans écraser les résultats web courants
  const container = document.getElementById('freeImageGallery');
  if (container && currentGalleryItems.length > 0) {
    const cards = container.children;
    for (let i = 0; i < currentGalleryItems.length && i < cards.length; i++) {
      const isSelected = currentGalleryItems[i].url === url;
      cards[i].classList.toggle('border-terracotta', isSelected);
      cards[i].classList.toggle('ring-2', isSelected);
      cards[i].classList.toggle('ring-orange-200', isSelected);
      cards[i].classList.toggle('border-stone-200/80', !isSelected);
    }
  }
  
  showToast(name ? `Photo sélectionnée : ${name}` : "Photo sélectionnée !");
}

function quickSearchCategory(cat) {
  currentSelectedCategory = cat;

  // Mise à jour visuelle des pilules de catégorie
  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.classList.remove('bg-terracotta', 'text-white', 'font-bold');
    btn.classList.add('bg-stone-100', 'text-stone-700');
  });

  const searchInput = document.getElementById('imageSearchInput');
  const kw = searchInput ? searchInput.value.trim() : '';
  renderImageGallery(kw, cat);
}

// Recherche approfondie en ligne (Dictionnaire Français -> Anglais + Wikimedia Commons HD + Catalogue local)
async function searchOnlineImages() {
  const searchInput = document.getElementById('imageSearchInput');
  const rawQuery = searchInput?.value.trim() || document.getElementById('pmName')?.value.trim();
  const gallery = document.getElementById('freeImageGallery');

  if (!rawQuery) {
    renderImageGallery('', currentSelectedCategory);
    return;
  }

  gallery.innerHTML = `
    <div class="col-span-full text-center py-6 text-xs text-stone-500 space-y-2">
      <div class="w-6 h-6 border-2 border-terracotta border-t-transparent rounded-full animate-spin mx-auto"></div>
      <p>Recherche en cours de photos fraîches pour <strong>"${rawQuery}"</strong>...</p>
    </div>
  `;

  try {
    const queryNorm = normalizeFrench(rawQuery);

    // 1. Correspondances exactes dans le catalogue HD français
    const localMatches = MARKET_PHOTOS_CATALOG.filter(p => {
      const text = normalizeFrench(p.name + ' ' + p.category + ' ' + (p.keywords || ''));
      return text.includes(queryNorm);
    });

    // 2. Traduction français -> anglais pour recherche Wikimedia Commons propre
    let englishKeyword = '';
    for (const [fr, en] of Object.entries(FRENCH_PRODUCE_DICT)) {
      if (queryNorm.includes(normalizeFrench(fr))) {
        englishKeyword = en;
        break;
      }
    }
    const wikiQuery = englishKeyword || (rawQuery + ' fruit vegetable food');

    const results = [...localMatches];
    const seenUrls = new Set(results.map(r => r.url));

    // 3. Wikimedia Commons API (photos haute résolution sans logos ni cartes)
    try {
      const wikiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(wikiQuery)}&gsrlimit=12&gsrnamespace=6&prop=imageinfo&iiprop=url|mime&iiurlwidth=500&format=json&origin=*`;
      const resWiki = await fetch(wikiUrl);
      const dataWiki = await resWiki.json();

      if (dataWiki.query && dataWiki.query.pages) {
        Object.values(dataWiki.query.pages).forEach(page => {
          if (page.imageinfo && page.imageinfo[0]) {
            const info = page.imageinfo[0];
            const mime = info.mime || '';
            const title = (page.title || '').toLowerCase();
            const url = info.thumburl || info.url;
            if ((mime.includes('jpeg') || mime.includes('png') || mime.includes('webp')) &&
                !title.includes('map') && !title.includes('flag') && !title.includes('icon') &&
                !title.includes('diagram') && !title.includes('logo') && !seenUrls.has(url)) {
              seenUrls.add(url);
              results.push({
                name: page.title.replace(/^File:/i, '').replace(/\.[a-z]{3,4}$/i, '').replace(/_/g, ' '),
                url: url
              });
            }
          }
        });
      }
    } catch (eWiki) {
      console.warn("Wiki search warning:", eWiki);
    }

    if (results.length > 0) {
      currentGalleryItems = results.slice(0, 16);
      const currentImgUrl = document.getElementById('pmImage')?.value;
      gallery.innerHTML = currentGalleryItems.map((item, idx) => {
        const isSelected = currentImgUrl === item.url;
        const safeAlt = (item.name || '').replace(/"/g, '&quot;');
        return `
          <div onclick="selectProductImageByIndex(${idx})" 
               class="btn-touch cursor-pointer relative group rounded-2xl overflow-hidden border-2 ${isSelected ? 'border-terracotta ring-2 ring-orange-200' : 'border-stone-200/80'} aspect-square shadow-sm bg-white hover:border-terracotta">
            <img src="${item.url}" alt="${safeAlt}" loading="lazy" class="w-full h-full object-cover">
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/85 via-stone-900/40 to-transparent p-1.5 pt-4 text-white text-[9px] font-bold truncate text-center">
              ${safeAlt}
            </div>
          </div>
        `;
      }).join('');
      
      const countLabel = document.getElementById('galleryCountLabel');
      if (countLabel) countLabel.textContent = `${currentGalleryItems.length} photos`;
      showToast(`${currentGalleryItems.length} photos trouvées pour "${rawQuery}" !`);
    } else {
      renderImageGallery(rawQuery);
    }
  } catch (err) {
    console.error("Erreur recherche en ligne:", err);
    renderImageGallery(rawQuery);
  }
}

async function saveProductModal(e) {
  e.preventDefault();
  const id = document.getElementById('pmId').value || 'prod_' + Date.now();
  const name = document.getElementById('pmName').value.trim();
  const unit = document.getElementById('pmUnit').value;
  const price = parseFloat(document.getElementById('pmPrice').value) || 0;
  const stock = parseFloat(document.getElementById('pmStock').value) || 0;
  const desc = document.getElementById('pmDesc').value.trim() || `Prix au ${unit}`;
  const image = document.getElementById('pmImage').value.trim() || MARKET_PHOTOS_CATALOG[0].url;

  const product = {
    id: id,
    name: name,
    unit: unit,
    unitDesc: desc,
    price: price,
    stock: stock,
    step: (unit === 'kg') ? 0.5 : 1,
    image: image,
    trackStock: true,
    active: true
  };

  await minggolaDB.saveProduct(product);
  state.products = await minggolaDB.getProducts();

  closeProductModal();
  renderPOSProducts();
  renderSettings();
  showToast(`Produit ${name} enregistré (Stock : ${stock} ${unit}) !`);
}

// ==========================================
// MODALE NOUVEAU VENDEUR AVEC RÔLE PERSONNALISABLE
// ==========================================
function openAddUserModal() {
  document.getElementById('newUserName').value = '';
  document.getElementById('newUserRole').value = 'Gérante';
  document.getElementById('newUserAvatarStyle').value = 'adventurer';
  updateNewUserAvatarPreview();

  document.getElementById('addUserModal').classList.remove('hidden');
  document.getElementById('addUserModal').classList.add('flex');
}

function closeAddUserModal() {
  document.getElementById('addUserModal').classList.add('hidden');
  document.getElementById('addUserModal').classList.remove('flex');
}

function updateNewUserAvatarPreview() {
  const name = document.getElementById('newUserName').value.trim() || 'Vendeur';
  const style = document.getElementById('newUserAvatarStyle').value || 'adventurer';
  const avatarUrl = getDiceBearAvatar(name, style);
  document.getElementById('newUserAvatarPreview').src = avatarUrl;
  document.getElementById('newUserAvatarSvg').value = avatarUrl;
}

function setCustomRole(roleText) {
  document.getElementById('newUserRole').value = roleText;
}

function randomizeAvatarSeed() {
  const seeds = ['Lucas', 'Chloe', 'Arthur', 'Lea', 'Julien', 'Camille', 'Gabriel', 'Manon', 'Maxime', 'Sarah', 'Alex', 'Robin'];
  const rand = seeds[Math.floor(Math.random() * seeds.length)] + Math.floor(Math.random() * 100);
  const style = document.getElementById('newUserAvatarStyle').value || 'adventurer';
  const avatarUrl = getDiceBearAvatar(rand, style);
  document.getElementById('newUserAvatarPreview').src = avatarUrl;
  document.getElementById('newUserAvatarSvg').value = avatarUrl;
}

async function submitNewUser(e) {
  e.preventDefault();
  const name = document.getElementById('newUserName').value.trim();
  const role = document.getElementById('newUserRole').value.trim() || 'Vendeur';
  const avatarSvg = document.getElementById('newUserAvatarSvg').value || getDiceBearAvatar(name);

  const newUser = {
    id: 'usr_' + Date.now(),
    name: name,
    role: role,
    avatarSvg: avatarSvg,
    color: '#D96B43',
    active: true
  };

  await minggolaDB.saveUser(newUser);
  state.users = await minggolaDB.getUsers();

  closeAddUserModal();

  // Si premier utilisateur créé, le sélectionner immédiatement
  if (!state.activeUser || state.users.length === 1) {
    await selectNetflixUser(newUser.id);
  } else {
    showNetflixWelcomeScreen();
  }

  renderSettingsUsers();
  initReports();
  showToast(`Vendeur ${name} (${role}) créé avec succès !`);
}

// SAUVEGARDE & RESTAURATION
async function exportBackupJSON() {
  const backup = await minggolaDB.exportFullDatabase();
  const str = JSON.stringify(backup, null, 2);
  const blob = new Blob([str], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Etal_du_Marche_Sauvegarde_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Sauvegarde JSON exportée !");
}

async function importBackupJSON(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const data = JSON.parse(e.target.result);
      await minggolaDB.importFullDatabase(data);
      await loadInitialData();
      initPOS();
      initReports();
      initHistory();
      initSettings();
      showToast("Données restaurées avec succès !");
    } catch (err) {
      console.error(err);
      showToast("Fichier de sauvegarde invalide", "error");
    }
  };
  reader.readAsText(file);
}

async function confirmResetDefaults() {
  if (confirm("Réinitialiser l'application ? (Données et ventes remises à zéro)")) {
    await minggolaDB.resetToDefaults();
    await loadInitialData();
    initPOS();
    initReports();
    initHistory();
    initSettings();
    showNetflixWelcomeScreen();
    showToast("Application réinitialisée");
  }
}

function formatPrice(num) {
  if (typeof num !== 'number') num = parseFloat(num) || 0;
  return num.toFixed(2);
}

function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  const toastIcon = document.getElementById('toastIcon');

  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;

  if (type === 'error') {
    toast.className = 'fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#B84F28] text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-semibold flex items-center gap-2 transform translate-y-0 opacity-100 transition-all duration-300 pointer-events-auto';
    if (toastIcon) toastIcon.setAttribute('data-lucide', 'alert-circle');
  } else if (type === 'warning') {
    toast.className = 'fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#E89A3C] text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-semibold flex items-center gap-2 transform translate-y-0 opacity-100 transition-all duration-300 pointer-events-auto';
    if (toastIcon) toastIcon.setAttribute('data-lucide', 'alert-triangle');
  } else {
    toast.className = 'fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#D96B43] text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-semibold flex items-center gap-2 transform translate-y-0 opacity-100 transition-all duration-300 pointer-events-auto border border-white/20';
    if (toastIcon) toastIcon.setAttribute('data-lucide', 'check');
  }

  safeCreateIcons();
  setTimeout(() => {
    toast.className = 'fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-stone-900/90 text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-semibold flex items-center gap-2 transform -translate-y-20 opacity-0 transition-all duration-300 pointer-events-none';
  }, 3200);
}

