const cards = [
  { id: "golem", name: "Golem", emoji: "🗿", category: "tank", elixir: 8, tags: ["heavy", "beatdown"] },
  { id: "giant", name: "Dev", emoji: "👹", category: "tank", elixir: 5, tags: ["beatdown"] },
  { id: "royalgiant", name: "Asil Dev", emoji: "👑", category: "tank", elixir: 6, tags: ["siege"] },
  { id: "pekka", name: "P.E.K.K.A", emoji: "🤖", category: "tank", elixir: 7, tags: ["tank-killer"] },
  { id: "megaknight", name: "Mega Şövalye", emoji: "⚔️", category: "tank", elixir: 7, tags: ["splash", "defensive"] },
  { id: "egiant", name: "Elektro Dev", emoji: "⚡", category: "tank", elixir: 7, tags: ["beatdown", "zap"] },
  { id: "knight", name: "Şövalye", emoji: "🛡️", category: "tank", elixir: 3, tags: ["mini-tank", "defensive"] },
  { id: "valkyrie", name: "Valkür", emoji: "💃", category: "tank", elixir: 4, tags: ["splash", "defensive"] },

  { id: "lavahound", name: "Lav Tazısı", emoji: "🔥", category: "air", elixir: 7, tags: ["air", "beatdown"] },
  { id: "balloon", name: "Balon", emoji: "🎈", category: "air", elixir: 5, tags: ["air", "win-condition"] },
  { id: "babydragon", name: "Yavru Ejderha", emoji: "🐉", category: "air", elixir: 4, tags: ["air", "splash"] },
  { id: "megaminion", name: "Mega Minyon", emoji: "👿", category: "air", elixir: 3, tags: ["air"] },
  { id: "minions", name: "Minyonlar", emoji: "😈", category: "air", elixir: 3, tags: ["air", "swarm"] },
  { id: "minionhorde", name: "Minyon Sürüsü", emoji: "👾", category: "air", elixir: 5, tags: ["air", "swarm"] },
  { id: "infernodragon", name: "Cehennem Ejderhası", emoji: "🐲", category: "air", elixir: 4, tags: ["air", "tank-killer"] },
  { id: "bats", name: "Yarasalar", emoji: "🦇", category: "air", elixir: 2, tags: ["air", "swarm", "cycle"] },

  { id: "fireball", name: "Ateş Topu", emoji: "🔴", category: "spell", elixir: 4, tags: ["damage", "medium"] },
  { id: "lightning", name: "Yıldırım", emoji: "⚡", category: "spell", elixir: 6, tags: ["damage", "heavy"] },
  { id: "rocket", name: "Roket", emoji: "🚀", category: "spell", elixir: 6, tags: ["damage", "heavy"] },
  { id: "poison", name: "Zehir", emoji: "☠️", category: "spell", elixir: 4, tags: ["damage", "area"] },
  { id: "arrows", name: "Oklar", emoji: "🏹", category: "spell", elixir: 3, tags: ["damage", "light"] },
  { id: "log", name: "Kütük", emoji: "🪵", category: "spell", elixir: 2, tags: ["damage", "light", "cycle"] },
  { id: "zap", name: "Şok", emoji: "💥", category: "spell", elixir: 2, tags: ["damage", "light", "cycle", "stun"] },
  { id: "freeze", name: "Dondurma", emoji: "❄️", category: "spell", elixir: 4, tags: ["control"] },
  { id: "tornado", name: "Kasırga", emoji: "🌪️", category: "spell", elixir: 3, tags: ["control", "pull"] },
  { id: "earthquake", name: "Deprem", emoji: "🌋", category: "spell", elixir: 3, tags: ["damage", "building"] },

  { id: "inferno", name: "Cehennem Kulesi", emoji: "🔥", category: "building", elixir: 5, tags: ["defensive", "tank-killer"] },
  { id: "tesla", name: "Tesla", emoji: "⚡", category: "building", elixir: 4, tags: ["defensive", "air"] },
  { id: "cannon", name: "Top", emoji: "💣", category: "building", elixir: 3, tags: ["defensive", "cycle"] },
  { id: "bombtower", name: "Bomba Kulesi", emoji: "💥", category: "building", elixir: 4, tags: ["defensive", "splash"] },
  { id: "xbow", name: "X-Yayı", emoji: "🎯", category: "building", elixir: 6, tags: ["siege", "win-condition"] },
  { id: "mortar", name: "Havan", emoji: "🏴", category: "building", elixir: 4, tags: ["siege", "win-condition"] },
  { id: "goblinHut", name: "Goblin Kulübesi", emoji: "🏚️", category: "building", elixir: 5, tags: ["spawner"] },

  { id: "skeletonarmy", name: "İskelet Ordusu", emoji: "💀", category: "swarm", elixir: 3, tags: ["swarm", "defensive"] },
  { id: "goblins", name: "Goblinler", emoji: "👺", category: "swarm", elixir: 2, tags: ["swarm", "cycle"] },
  { id: "speargoblins", name: "Mızraklı Goblinler", emoji: "🗡️", category: "swarm", elixir: 2, tags: ["swarm", "cycle"] },
  { id: "goblingang", name: "Goblin Çetesi", emoji: "🎭", category: "swarm", elixir: 3, tags: ["swarm"] },
  { id: "skeletons", name: "İskeletler", emoji: "☠️", category: "swarm", elixir: 1, tags: ["swarm", "cycle"] },
  { id: "guards", name: "Muhafızlar", emoji: "🛡️", category: "swarm", elixir: 3, tags: ["swarm", "shield"] },
  { id: "elitebarbarians", name: "Elit Barbarlar", emoji: "⚔️", category: "swarm", elixir: 6, tags: ["punish", "aggressive"] },

  { id: "hogrider", name: "Domuz Binicisi", emoji: "🐗", category: "support", elixir: 4, tags: ["win-condition", "fast"] },
  { id: "musketeer", name: "Silahşör", emoji: "🔫", category: "support", elixir: 4, tags: ["ranged", "air"] },
  { id: "wizard", name: "Büyücü", emoji: "🧙", category: "support", elixir: 5, tags: ["splash", "air"] },
  { id: "witch", name: "Cadı", emoji: "🧹", category: "support", elixir: 5, tags: ["splash", "spawner"] },
  { id: "executioner", name: "Cellat", emoji: "🪓", category: "support", elixir: 5, tags: ["splash", "air"] },
  { id: "hunter", name: "Avcı", emoji: "🎯", category: "support", elixir: 4, tags: ["tank-killer"] },
  { id: "lumberjack", name: "Oduncu", emoji: "🪵", category: "support", elixir: 4, tags: ["fast", "rage"] },
  { id: "princess", name: "Prenses", emoji: "👸", category: "support", elixir: 3, tags: ["bait", "ranged"] },
  { id: "goblinbarrel", name: "Goblin Fıçısı", emoji: "🛢️", category: "support", elixir: 3, tags: ["bait", "win-condition"] },
  { id: "miner", name: "Madenci", emoji: "⛏️", category: "support", elixir: 3, tags: ["win-condition", "chip"] },
  { id: "bandit", name: "Haydut", emoji: "🎭", category: "support", elixir: 3, tags: ["dash", "bridge-spam"] },
  { id: "ramrider", name: "Koç Binicisi", emoji: "🐏", category: "support", elixir: 5, tags: ["win-condition", "snare"] },
  { id: "royalhogs", name: "Kraliyet Domuzları", emoji: "🐷", category: "support", elixir: 5, tags: ["win-condition", "split"] },
  { id: "graveyard", name: "Mezarlık", emoji: "⚰️", category: "support", elixir: 5, tags: ["win-condition", "spell"] },
  { id: "nightwitch", name: "Gece Cadısı", emoji: "🦇", category: "support", elixir: 4, tags: ["spawner", "beatdown"] },
  { id: "electrowizard", name: "Elektro Büyücü", emoji: "⚡", category: "support", elixir: 4, tags: ["stun", "air"] },
  { id: "icegolem", name: "Buz Golemi", emoji: "🧊", category: "support", elixir: 2, tags: ["cycle", "kite"] },
  { id: "firecracker", name: "Havai Fişekçi", emoji: "🎆", category: "support", elixir: 3, tags: ["ranged", "knockback"] },
  { id: "bowler", name: "Atıcı", emoji: "🎳", category: "support", elixir: 5, tags: ["splash", "defensive"] }
];

const archetypeNames = {
  beatdown: "Beatdown",
  cycle: "Cycle",
  siege: "Siege",
  bait: "Bait",
  air: "Hava Baskısı",
  control: "Control",
  bridgespam: "Bridge Spam"
};

const counterStrategies = {
  beatdown: {
    counters: ["pekka", "inferno", "infernodragon", "tornado", "hunter", "minions", "skeletonarmy", "cannon"],
    weaknesses: [
      "Ağır iksir maliyeti yüzünden erken baskıya açıktır.",
      "Cehennem Kulesi ve Cehennem Ejderhası gibi tank eriten kartlara karşı zorlanır.",
      "Tank arkası destek dizmeden önce cezalandırılabilir."
    ],
    strengths: [
      "Çift iksirde çok güçlü baskı kurar.",
      "Tank arkasına destek kartları dizildiğinde durdurması zorlaşır.",
      "Tek büyüyle tamamen temizlenmesi zordur."
    ],
    strategy: "Rakip tankı arkadan koyduğunda karşı koridordan baskı yap. Ana tankı Cehennem Kulesi, Cehennem Ejderhası veya P.E.K.K.A ile erit. Savunmadan sonra kalan birliklerle hızlı karşı saldırı kur.",
    winChance: 65
  },

  cycle: {
    counters: ["tornado", "valkyrie", "bombtower", "poison", "executioner", "megaknight", "bowler", "firecracker"],
    weaknesses: [
      "Alan hasarı veren kartlara karşı değer kaybedebilir.",
      "Ağır ve sağlam savunmaları aşmakta zorlanabilir.",
      "Bir hata yaptığında hızlı cezalandırılır."
    ],
    strengths: [
      "Kart döngüsü çok hızlıdır.",
      "Sürekli kule baskısı kurabilir.",
      "Pozitif iksir takası yapmaya uygundur."
    ],
    strategy: "Binalar ve alan hasarıyla savunma yap. Domuz Binicisi veya hızlı saldırıları merkeze çek. Rakibin döngüsünü takip ederek ana savunma kartını boşa çıkarmaya çalış.",
    winChance: 55
  },

  siege: {
    counters: ["royalgiant", "miner", "earthquake", "balloon", "hogrider", "lightning", "fireball", "rocket"],
    weaknesses: [
      "Köprü baskısına karşı savunma yapmak zorunda kalır.",
      "X-Yayı veya Havan yıkılırsa saldırı planı bozulur.",
      "Deprem ve ağır büyülerden çok etkilenir."
    ],
    strengths: [
      "Kendi sahasından kuleye hasar verebilir.",
      "Savunma kurulumları genellikle güçlüdür.",
      "Rakibi acele karar vermeye zorlar."
    ],
    strategy: "Siege binasını çıkar çıkmaz hedef al. Deprem, Roket veya Ateş Topu ile değer al. Köprüden baskı kurarak rakibin rahat kurulum yapmasını engelle.",
    winChance: 60
  },

  bait: {
    counters: ["valkyrie", "babydragon", "arrows", "log", "bombtower", "tornado", "firecracker", "executioner"],
    weaknesses: [
      "Kütük ve Oklar gibi küçük büyülere bağımlıdır.",
      "Alan hasarı olan birlikler bait kartlarını kolay temizler.",
      "Ana büyünü doğru saklarsan saldırısı etkisiz kalabilir."
    ],
    strengths: [
      "Rakibin büyülerini boşa harcatır.",
      "Sürekli küçük baskı kurar.",
      "Düşük iksir maliyetiyle hızlı döner."
    ],
    strategy: "Küçük büyünü Goblin Fıçısı gibi ana tehdit için sakla. Prenses ve Goblin Çetesi gibi kartlara alan hasarıyla cevap ver. Panik büyü kullanma.",
    winChance: 58
  },

  air: {
    counters: ["musketeer", "wizard", "electrowizard", "tesla", "minions", "bats", "inferno", "firecracker"],
    weaknesses: [
      "Güçlü hava savunmasına karşı saldırısı kesilir.",
      "Yerden gelen hızlı baskıya cevap vermekte zorlanabilir.",
      "Balon durdurulursa hasar planı zayıflar."
    ],
    strengths: [
      "Çoğu kara birliği hava kartlarına vuramaz.",
      "Balon kuleye ulaşırsa büyük hasar verir.",
      "Lav Tazısı ile uzun süreli baskı kurabilir."
    ],
    strategy: "Hava savunma kartlarını boşa harcama. Tesla, Silahşör veya Elektro Büyücüyü Balon için sakla. Lav Tazısı geldiğinde karşı koridordan baskı yapmayı değerlendir.",
    winChance: 62
  },

  bridgespam: {
    counters: ["megaknight", "pekka", "tornado", "bombtower", "valkyrie", "bowler", "guards", "hunter"],
    weaknesses: [
      "Mega Şövalye ve P.E.K.K.A gibi kartlara karşı zorlanır.",
      "Kasırga saldırı temposunu bozabilir.",
      "Kötü iksir yönetimi yaparsa hızlıca savunmasız kalır."
    ],
    strengths: [
      "Köprüden ani baskı kurar.",
      "İksir avantajını hemen cezalandırır.",
      "Karşı saldırıda çok hızlıdır."
    ],
    strategy: "Elinde her zaman köprü baskısına cevap bırak. Mega Şövalye, P.E.K.K.A veya Valkür ile girişleri durdur. Savunmadan sonra karşı saldırıya kontrollü çık.",
    winChance: 60
  },

  control: {
    counters: ["graveyard", "miner", "poison", "hogrider", "balloon", "xbow", "royalhogs", "ramrider"],
    weaknesses: [
      "Sürekli çift koridor baskısında zorlanabilir.",
      "Spell cycle ve chip hasara karşı dikkatli oynamalıdır.",
      "Baskı altında iksir avantajını kaybedebilir."
    ],
    strengths: [
      "Çoğu saldırıya net cevap verebilir.",
      "Savunmadan karşı saldırıya iyi çıkar.",
      "Oyunu yavaşlatıp kontrol etmeyi sever."
    ],
    strategy: "Rakibin savunma kartlarını say. Tek koridora aşırı yüklenmek yerine baskıyı böl. Küçük hasarları biriktirerek uzatmada avantaj almaya çalış.",
    winChance: 50
  }
};

let selectedDeck = [];
let currentCategory = "all";

const cardsGrid = document.getElementById("cardsGrid");
const selectedCardsEl = document.getElementById("selectedCards");
const deckCountEl = document.getElementById("deckCount");
const analyzeBtn = document.getElementById("analyzeBtn");
const results = document.getElementById("results");

function renderCards() {
  const filteredCards = currentCategory === "all"
    ? cards
    : cards.filter(card => card.category === currentCategory);

  cardsGrid.innerHTML = filteredCards.map(card => {
    const isSelected = selectedDeck.includes(card.id);

    return `
      <button class="card-item ${isSelected ? "selected" : ""}" data-id="${card.id}">
        <span class="card-emoji">${card.emoji}</span>
        <span class="card-name">${card.name}</span>
        <span class="card-elixir">⚡ ${card.elixir}</span>
      </button>
    `;
  }).join("");
}

function renderSelectedDeck() {
  deckCountEl.textContent = selectedDeck.length;
  analyzeBtn.disabled = selectedDeck.length !== 8;

  if (selectedDeck.length === 0) {
    selectedCardsEl.innerHTML = `<span class="empty-text">Henüz kart seçilmedi.</span>`;
    return;
  }

  selectedCardsEl.innerHTML = selectedDeck.map(id => {
    const card = cards.find(item => item.id === id);

    return `
      <div class="selected-card">
        <span>${card.emoji} ${card.name}</span>
        <button class="remove-card" data-remove="${card.id}">×</button>
      </div>
    `;
  }).join("");
}

function toggleCard(cardId) {
  const exists = selectedDeck.includes(cardId);

  if (exists) {
    selectedDeck = selectedDeck.filter(id => id !== cardId);
  } else {
    if (selectedDeck.length >= 8) return;
    selectedDeck.push(cardId);
  }

  renderCards();
  renderSelectedDeck();
}

function detectArchetype(deckIds) {
  const deckCards = deckIds.map(id => cards.find(card => card.id === id));
  const tags = deckCards.flatMap(card => card.tags);
  const avgElixir = deckCards.reduce((total, card) => total + card.elixir, 0) / deckCards.length;

  const tagCounts = {};

  tags.forEach(tag => {
    tagCounts[tag] = (tagCounts[tag] || 0) + 1;
  });

  if (tagCounts["beatdown"] >= 2 || avgElixir > 4.3) return "beatdown";
  if (tagCounts["cycle"] >= 3 || avgElixir < 3) return "cycle";
  if (tagCounts["siege"] >= 1) return "siege";
  if (tagCounts["bait"] >= 2) return "bait";
  if (tagCounts["air"] >= 3) return "air";
  if (tagCounts["bridge-spam"] >= 1 || tagCounts["dash"] >= 1) return "bridgespam";

  return "control";
}

function analyzeDeck() {
  const archetype = detectArchetype(selectedDeck);
  const strategy = counterStrategies[archetype];

  document.getElementById("archetypeLabel").textContent = archetypeNames[archetype];

  document.getElementById("weaknessList").innerHTML = strategy.weaknesses
    .map(item => `<li>${item}</li>`)
    .join("");

  document.getElementById("strengthList").innerHTML = strategy.strengths
    .map(item => `<li>${item}</li>`)
    .join("");

  let totalElixir = 0;

  document.getElementById("counterCards").innerHTML = strategy.counters.map(id => {
    const card = cards.find(item => item.id === id);
    totalElixir += card.elixir;

    return `
      <div class="counter-card">
        <span class="card-emoji">${card.emoji}</span>
        <span class="card-name">${card.name}</span>
        <span class="card-elixir">⚡ ${card.elixir}</span>
      </div>
    `;
  }).join("");

  document.getElementById("elixirCost").textContent =
    `Ortalama İksir: ${(totalElixir / strategy.counters.length).toFixed(1)}`;

  document.getElementById("strategyText").textContent = strategy.strategy;
  document.getElementById("meterIndicator").style.left = `${strategy.winChance}%`;

  results.classList.add("show");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

cardsGrid.addEventListener("click", event => {
  const cardButton = event.target.closest(".card-item");
  if (!cardButton) return;

  toggleCard(cardButton.dataset.id);
});

selectedCardsEl.addEventListener("click", event => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;

  toggleCard(removeButton.dataset.remove);
});

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");

    currentCategory = tab.dataset.category;
    renderCards();
  });
});

analyzeBtn.addEventListener("click", analyzeDeck);

renderCards();
renderSelectedDeck();
