export const TARGET_PHONES = [
  {
    id: "xiaomi-18-pro-max",
    name: "Xiaomi 18 Pro Max",
    kind: "phone",
    dashboardGroup: "main",
    soloTodoCategoryId: 6,
    discordWebhookEnv: "DISCORD_WEBHOOK_URL",
    thresholds: {
      specificPaymentMax: 1300000,
      anyPaymentMax: 1300000
    },
    minPlausiblePrice: 500000,
    soloTodoSearches: ["Xiaomi 18 Pro Max"],
    directSearches: ["xiaomi 18 pro max"],
    knastaSearches: ["xiaomi 18 pro max"],
    matchesTitle(text) {
      const s = normalize(text);
      return /\bxiaomi\s*18\s*pro\s*max\b/.test(s);
    }
  },
  {
    id: "xiaomi-18-pro",
    name: "Xiaomi 18 Pro",
    kind: "phone",
    dashboardGroup: "main",
    soloTodoCategoryId: 6,
    discordWebhookEnv: "DISCORD_WEBHOOK_URL",
    thresholds: {
      specificPaymentMax: 1300000,
      anyPaymentMax: 1300000
    },
    minPlausiblePrice: 500000,
    soloTodoSearches: ["Xiaomi 18 Pro"],
    directSearches: ["xiaomi 18 pro"],
    knastaSearches: ["xiaomi 18 pro"],
    matchesTitle(text) {
      const s = normalize(text);
      return /\bxiaomi\s*18\s*pro\b/.test(s) && !/\bpro\s*max\b/.test(s);
    }
  },
  {
    id: "xiaomi-17-ultra",
    name: "Xiaomi 17 Ultra",
    kind: "phone",
    dashboardGroup: "main",
    soloTodoCategoryId: 6,
    discordWebhookEnv: "DISCORD_WEBHOOK_URL",
    thresholds: {
      specificPaymentMax: 950000,
      anyPaymentMax: 950000
    },
    minPlausiblePrice: 500000,
    soloTodoSearches: ["Xiaomi 17 Ultra"],
    directSearches: ["xiaomi 17 ultra"],
    knastaSearches: ["xiaomi 17 ultra", "xiaomi 17 ultra 1tb"],
    matchesTitle(text) {
      const s = normalize(text);
      return /\bxiaomi\s*17\s*ultra\b/.test(s) || (/\b17\s*ultra\b/.test(s) && /\bxiaomi\b/.test(s));
    }
  },
  {
    id: "wayu-santoku-pakka-tokai",
    name: "Wayu — Cuchillo Santoku Pakka Tokai",
    kind: "home",
    dashboardGroup: "pancho",
    fixedCapacity: "Estándar",
    skipSoloTodo: true,
    discordWebhookEnv: "DISCORD_WEBHOOK_WAYU",
    thresholds: {
      specificPaymentMax: 19990,
      anyPaymentMax: 19990
    },
    minPlausiblePrice: 5000,
    soloTodoSearches: [],
    directSearches: ["cuchillo santoku pakka tokai"],
    knastaSearches: ["santoku pakka tokai", "cuchillo santoku pakka tokai wayu"],
    matchesTitle(text) {
      const s = normalize(text);
      return /\bsantoku\b/.test(s) && /\bpakka\b/.test(s) && /\btokai\b/.test(s);
    }
  },
  {
    id: "wayu-pesa-madera",
    name: "Wayu — Pesa Madera (Balanza Cocina)",
    kind: "home",
    dashboardGroup: "pancho",
    fixedCapacity: "5 kg",
    skipSoloTodo: true,
    discordWebhookEnv: "DISCORD_WEBHOOK_WAYU",
    thresholds: {
      specificPaymentMax: 14235,
      anyPaymentMax: 14235
    },
    minPlausiblePrice: 5000,
    soloTodoSearches: [],
    directSearches: ["pesa madera wayu"],
    knastaSearches: ["pesa madera wayu", "balanza peso madera wayu"],
    matchesTitle(text) {
      const s = normalize(text);
      return (
        /\bwayu\b/.test(s) &&
        /\b(pesa|balanza|peso)\b/.test(s) &&
        /\bmadera\b/.test(s)
      );
    }
  },
  {
    id: "wayu-delantal-premium-ajustable",
    name: "Wayu — Delantal Premium Ajustable",
    kind: "home",
    dashboardGroup: "pancho",
    fixedCapacity: "Estándar",
    skipSoloTodo: true,
    discordWebhookEnv: "DISCORD_WEBHOOK_WAYU",
    thresholds: {
      specificPaymentMax: 19990,
      anyPaymentMax: 19990
    },
    minPlausiblePrice: 5000,
    soloTodoSearches: [],
    directSearches: ["delantal premium ajustable wayu"],
    knastaSearches: ["delantal premium ajustable wayu"],
    matchesTitle(text) {
      const s = normalize(text);
      return (
        /\bwayu\b/.test(s) &&
        /\bdelantal\b/.test(s) &&
        /\bpremium\b/.test(s) &&
        /\bajustable\b/.test(s)
      );
    }
  },
  {
    id: "galaxy-watch-8-44mm",
    name: "Samsung Galaxy Watch 8 (44 mm)",
    kind: "wearable",
    dashboardGroup: "pancho",
    fixedCapacity: "44 mm",
    soloTodoCategoryId: 48,
    discordWebhookEnv: "DISCORD_WEBHOOK_WAYU",
    samsungSkus: [
      { sku: "SM-L330NDAACHO", color: "Graphite" },
      { sku: "SM-L330NZSACHO", color: "Silver" }
    ],
    thresholds: {
      specificPaymentMax: 263990,
      anyPaymentMax: 263990
    },
    minPlausiblePrice: 120000,
    soloTodoSearches: ["Galaxy Watch8 44mm", "Galaxy Watch 8 44mm"],
    directSearches: ["galaxy watch 8 44mm"],
    knastaSearches: ["galaxy watch 8 44mm", "galaxy watch8 44mm"],
    matchesTitle(text) {
      const s = normalize(text);
      return (
        /\bwatch\s*8\b/.test(s) &&
        /\b44\s*mm\b/.test(s) &&
        !/\b(40\s*mm|46\s*mm|classic|ultra|correa|pulsera|malla|brazalete|protector|carcasa|mica|vidrio|cargador|cable)\b/.test(s)
      );
    }
  },
  {
    id: "galaxy-watch-9-44mm",
    name: "Samsung Galaxy Watch 9 (44 mm)",
    kind: "wearable",
    dashboardGroup: "pancho",
    fixedCapacity: "44 mm",
    soloTodoCategoryId: 48,
    discordWebhookEnv: "DISCORD_WEBHOOK_WAYU",
    samsungSkus: [
      { sku: "SM-L350NZKACHO", color: "Black" },
      { sku: "SM-L350NZSACHO", color: "Silver" }
    ],
    thresholds: {
      specificPaymentMax: 300990,
      anyPaymentMax: 300990
    },
    minPlausiblePrice: 150000,
    soloTodoSearches: ["Galaxy Watch9 44mm", "Galaxy Watch 9 44mm"],
    directSearches: ["galaxy watch 9 44mm"],
    knastaSearches: ["galaxy watch 9 44mm", "galaxy watch9 44mm"],
    matchesTitle(text) {
      const s = normalize(text);
      return (
        /\bwatch\s*9\b/.test(s) &&
        /\b44\s*mm\b/.test(s) &&
        !/\b(40\s*mm|46\s*mm|classic|ultra|correa|pulsera|malla|brazalete|protector|carcasa|mica|vidrio|cargador|cable)\b/.test(s)
      );
    }
  },
  {
    id: "galaxy-buds-4",
    name: "Samsung Galaxy Buds 4 (Clásicos)",
    kind: "audio",
    dashboardGroup: "pancho",
    fixedCapacity: "Clásicos (SM-R540)",
    soloTodoCategoryId: 50,
    discordWebhookEnv: "DISCORD_WEBHOOK_WAYU",
    samsungSkus: [
      { sku: "SM-R540NZKACHO", color: "Negro / Black" },
      { sku: "SM-R540NZWACHO", color: "Blanco / White" }
    ],
    thresholds: {
      specificPaymentMax: 127537,
      anyPaymentMax: 127537
    },
    minPlausiblePrice: 70000,
    soloTodoSearches: ["Galaxy Buds4", "Galaxy Buds 4"],
    directSearches: ["galaxy buds 4"],
    knastaSearches: ["galaxy buds 4", "galaxy buds4"],
    matchesTitle(text) {
      const s = normalize(text);
      return (
        /\bgalaxy\s*buds\s*4\b/.test(s) &&
        !/\b(pro|fe|lite|active|redmi|xiaomi|jbl|tecno|carcasa|funda|estuche|almohadilla|cargador|cable)\b/.test(s)
      );
    }
  }
];

export const PRIORITY_STORES = [
  /falabella/i,
  /paris/i,
  /lider/i,
  /ripley/i,
  /maconline/i,
  /mercado\s*libre/i,
  /movistar/i,
  /samsung/i,
  /xiaomi/i,
  /\babc|abcdin/i,
  /entel/i,
  /pc\s*factory/i,
  /sp\s*digital/i,
  /nice\s*one/i
];

export const EXCLUDED_CONDITION_REGEX =
  /\b(reacondicionado|reacondicionados|refurbished|refurb|seminuevo|semi\s*nuevo|usado|usados|open\s*box|caja\s*abierta|exhibici[oó]n|vitrina|segunda\s*mano|grado\s*[abc]|como\s*nuevo|renewed|remanufacturado|outlet\s*usado)\b/i;

export const EXCLUDED_ACCESSORY_OR_PLAN_REGEX =
  /(?:^\s*(carcasa|funda|estuche|case|l[aá]mina|vidrio\s*templado|mica|protector|cargador|cable|adaptador|soporte|aud[ií]fono|correa|skin)\b|\b(carcasa|funda|estuche|l[aá]mina|vidrio\s*templado|mica|protector\s+de\s+pantalla|plan\s+libre|cuota\s+de\s+arriendo|arriendo|portabilidad|movistar\s*one|claro\s*up)\b)/i;

export const STORE_SPECIFIC_PAYMENT_LABELS = [
  { match: /falabella/i, label: "Tarjeta CMR Falabella" },
  { match: /ripley/i, label: "Tarjeta Ripley / Chek" },
  { match: /paris/i, label: "Tarjeta Cencosud Scotiabank" },
  { match: /lider/i, label: "Tarjeta Lider Bci" },
  { match: /\babc|abcdin/i, label: "Tarjeta abc Visa" },
  { match: /hites/i, label: "Tarjeta Hites" },
  { match: /la\s*polar/i, label: "Tarjeta La Polar" },
  { match: /entel/i, label: "Medio de pago específico Entel" },
  { match: /movistar/i, label: "Medio de pago específico Movistar" },
  { match: /maconline/i, label: "Medio de pago promocional MacOnline" },
  { match: /samsung/i, label: "Medio de pago promocional Samsung Chile" },
  {
    match: /(pc\s*factory|nice\s*one|notebooksya|infor-?ingen|megadrive|eylstore|pc\s*express|sandos|centrale|sp\s*digital|winpy|myshop|wei|bip|gsmpro|prophone|opc\s*store|alltec|ttchile|dust2)/i,
    label: "Transferencia / Efectivo"
  }
];

export function normalize(str = "") {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function getSpecificPaymentLabel(storeName = "") {
  for (const entry of STORE_SPECIFIC_PAYMENT_LABELS) {
    if (entry.match.test(storeName)) return entry.label;
  }
  return `Medio de pago específico (${storeName || "tienda"})`;
}

export function isPriorityStore(storeName = "") {
  return PRIORITY_STORES.some((rx) => rx.test(storeName));
}

export function formatCLP(amount) {
  if (typeof amount !== "number" || !Number.isFinite(amount)) return "N/A";
  return `$${Math.round(amount).toLocaleString("es-CL")}`;
}

export function extractCapacity(text = "") {
  const s = normalize(text);
  const tb = s.match(/(?:^|[^0-9])([12])\s*tb(?![a-z])/);
  if (tb) return `${tb[1]} TB`;
  const gb = s.match(/(?:^|[^0-9])(128|256|512|1024)\s*gb(?![a-z])/);
  if (gb) return gb[1] === "1024" ? "1 TB" : `${gb[1]} GB`;
  return "No especificada";
}

export function extractGpuVariant(text = "") {
  const variants = [
    ["PowerColor Reaper", /powercolor.*reaper|\breaper\b/i],
    ["PowerColor Hellhound", /hellhound/i],
    ["PowerColor Red Devil", /red\s*devil/i],
    ["ASUS Dual", /asus.*dual|\bdual\b.*9060/i],
    ["ASUS Prime", /asus.*prime|\bprime\b.*9060/i],
    ["ASUS TUF", /\btuf\b/i],
    ["ASRock Challenger", /challenger/i],
    ["ASRock Steel Legend", /steel\s*legend/i],
    ["Sapphire Pulse", /sapphire.*pulse|\bpulse\b/i],
    ["Sapphire Pure", /sapphire.*pure|\bpure\b/i],
    ["Sapphire Nitro+", /nitro/i],
    ["Gigabyte Gaming", /gigabyte.*gaming/i],
    ["Gigabyte Aorus", /aorus/i],
    ["XFX Swift / Quicksilver", /\bxfx\b/i],
    ["MSI Gaming / Ventus", /\bmsi\b/i]
  ];
  for (const [label, rx] of variants) {
    if (rx.test(text)) return label;
  }
  return "Estándar";
}

export function extractColor(text = "") {
  const known = [
    ["Cosmic Orange", /\b(cosmic\s*orange|naranj[oa]|orange)\b/i],
    ["Deep Blue", /\b(deep\s*blue|azul\s*profundo|azul\s*oscuro)\b/i],
    ["Sky Blue", /\b(sky\s*blue|azul\s*cielo|celeste)\b/i],
    ["Cobalt Violet", /\b(cobalt\s*violet|violeta\s*cobalto|violeta|morado|purple)\b/i],
    ["Starlit Green", /\b(starlit\s*green|verde\s*estelar|verde|green)\b/i],
    ["Silver Shadow", /\b(silver\s*shadow|plateado|plata|silver)\b/i],
    ["Pink Gold", /\b(pink\s*gold|oro\s*rosa|rosado)\b/i],
    ["Graphite", /\b(graphite|grafito)\b/i],
    ["Lavender", /\b(lavender|lavanda)\b/i],
    ["Cream", /\b(cream|crema)\b/i],
    ["Gris / Titanium", /\b(gris|gray|grey|titanium|titanio)\b/i],
    ["Negro / Black", /\b(negro|black)\b/i],
    ["Blanco / White", /\b(blanco|white)\b/i],
    ["Azul / Blue", /\b(azul|blue)\b/i]
  ];
  for (const [label, regex] of known) {
    if (regex.test(text)) return label;
  }
  return "No especificado";
}
