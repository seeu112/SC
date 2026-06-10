    /* ============================================================
     * 【配置区】后续修改请优先看这里
     * ============================================================ */

    /** 【三大分类】推光漆 / 变涂 / 螺钿 — 筛选下拉与珠子 material 字段对应 */
    const MATERIAL_CATEGORIES = [
      "Gloss Lacquer",
      "Variegated Lacquer",
      "Mother-of-Pearl Inlay",
    ];

    /**
     * 【哪里改珠子图片 & 价格】
     * 格式：[id, 英文寓意名, material分类, price, diameterMm, lacquer纹理id]
     * image 可在生成后单独覆盖：{ ..., image: "images/xxx.jpg" }
     */
    /**
     * 【哪里改价格】每颗单价 ≤ $2（推光漆约 $1.0–1.4 · 变涂约 $1.2–1.7 · 螺钿约 $1.6–2.0）
     */
    const BEAD_DEFS = [
      /* —— Gloss Lacquer · 推光漆（14）—— */
      ["g01", "Veil of Stillness", "Gloss Lacquer", 1.2, 10, "g01"],
      ["g02", "Meridian of Jade Breath", "Gloss Lacquer", 1.0, 8, "g02"],
      ["g03", "Lantern of Ten Thousand Quietudes", "Gloss Lacquer", 1.3, 10, "g03"],
      ["g04", "Mirror of the Unwritten Lake", "Gloss Lacquer", 1.25, 10, "g04"],
      ["g05", "Silk Road Moon", "Gloss Lacquer", 1.0, 8, "g05"],
      ["g06", "Breath Between Coats", "Gloss Lacquer", 1.15, 10, "g06"],
      ["g07", "Hall of Polished Time", "Gloss Lacquer", 1.4, 10, "g07"],
      ["g08", "Whisper of Vermilion Seal", "Gloss Lacquer", 1.05, 8, "g08"],
      ["g09", "Lacquer Hour at Dawn", "Gloss Lacquer", 1.2, 10, "g09"],
      ["g10", "Chamber of Soft Light", "Gloss Lacquer", 1.15, 10, "g10"],
      ["g11", "Ode to Uncarved Stone", "Gloss Lacquer", 1.35, 12, "g11"],
      ["g12", "River Without Ripples", "Gloss Lacquer", 1.1, 10, "g12"],
      ["g13", "Gilded Pause", "Gloss Lacquer", 1.4, 8, "g13"],
      ["g14", "Cathedral of Gloss", "Gloss Lacquer", 1.4, 10, "g14"],
      /* —— Variegated Lacquer · 变涂工艺（13）—— */
      ["v01", "Dream of Swirling Clouds", "Variegated Lacquer", 1.5, 10, "v01"],
      ["v02", "Kiln of Changing Skies", "Variegated Lacquer", 1.55, 10, "v02"],
      ["v03", "Rhyme of Nine Hues", "Variegated Lacquer", 1.4, 8, "v03"],
      ["v04", "Autumn in Three Coats", "Variegated Lacquer", 1.45, 10, "v04"],
      ["v05", "Phoenix Feather Gradient", "Variegated Lacquer", 1.6, 10, "v05"],
      ["v06", "Mist Over Mount Wu", "Variegated Lacquer", 1.4, 8, "v06"],
      ["v07", "Crackle of Forgotten Dynasties", "Variegated Lacquer", 1.65, 10, "v07"],
      ["v08", "Tides of Cinnabar and Ash", "Variegated Lacquer", 1.55, 10, "v08"],
      ["v09", "Garden After Rain", "Variegated Lacquer", 1.45, 8, "v09"],
      ["v10", "Ember Under Ice Lacquer", "Variegated Lacquer", 1.5, 10, "v10"],
      ["v11", "Wandering Saffron Mist", "Variegated Lacquer", 1.48, 10, "v11"],
      ["v12", "Spectrum of the Bodiless Body", "Variegated Lacquer", 1.7, 8, "v12"],
      ["v13", "Twilight Vermilion Fade", "Variegated Lacquer", 1.6, 10, "v13"],
      /* —— Mother-of-Pearl Inlay · 螺钿镶嵌（13）—— */
      ["m01", "Shell Chronicle of Min River", "Mother-of-Pearl Inlay", 1.75, 10, "m01"],
      ["m02", "Silver Script on Ebony Water", "Mother-of-Pearl Inlay", 1.9, 10, "m02"],
      ["m03", "Constellation in Nacre", "Mother-of-Pearl Inlay", 1.85, 8, "m03"],
      ["m04", "Petal of Luoyang Peony", "Mother-of-Pearl Inlay", 1.8, 10, "m04"],
      ["m05", "Ruyi Cloud in Mother-of-Pearl", "Mother-of-Pearl Inlay", 1.85, 10, "m05"],
      ["m06", "Moonlit Pavilion Fragments", "Mother-of-Pearl Inlay", 1.8, 8, "m06"],
      ["m07", "Lute String in Iridescent Shell", "Mother-of-Pearl Inlay", 1.82, 10, "m07"],
      ["m08", "Han Dynasty Star Map", "Mother-of-Pearl Inlay", 2.0, 10, "m08"],
      ["m09", "Orchid Letter on Dark Lacquer", "Mother-of-Pearl Inlay", 1.78, 8, "m09"],
      ["m10", "Fisherman's Lantern Shards", "Mother-of-Pearl Inlay", 1.7, 10, "m10"],
      ["m11", "Robe of the Bodiless Immortal", "Mother-of-Pearl Inlay", 2.0, 10, "m11"],
      ["m12", "Phoenix Tail Inlay", "Mother-of-Pearl Inlay", 1.95, 10, "m12"],
      ["m13", "Tide of Pearl at Fuzhou Bay", "Mother-of-Pearl Inlay", 1.88, 10, "m13"],
    ];

    const BEADS_CATALOG = BEAD_DEFS.map(([id, name, material, price, diameterMm, lacquer]) => ({
      id,
      name,
      material,
      price,
      diameterMm,
      lacquer,
      image: "",
    }));

    /**
     * 【哪里改手串尺寸 & 手围算法参数】
     * ringPathRadiusPx：圆环线条半径（珠子中心落在此线上）
     * beadOnBraceletPx：中号珠基础显示像素
     * stageSizePx：预览舞台最大边长
     * snapStepDeg / snapThresholdDeg：松弛吸附（近吸附点则吸附，否则自由角度）
     */
    const BRACELET_CONFIG = {
      ringPathRadiusPx: 136,
      beadOnBraceletPx: 52,
      stageSizePx: 440,
      minBeadPx: 11,
      beadGapPx: 2,
      safetyGapPx: 8,
      snapStepDeg: 6,
      snapThresholdDeg: 5,
      slackMinCm: 0.8,
      slackMaxCm: 1.5,
      cmPerInch: 2.54,
      minBeadAngleDeg: 12,
    };

    /** 【珠子大中小】scale=显示缩放，diameterScale=手围（价格不按尺寸加价）
     *  轨道周长 = 2 * π * 136px ≈ 854px ≈ 200mm (20cm)
     *  S: 10mm, M: 12mm, L: 14mm
     */
    const SIZE_TIERS = {
      S: { scale: 0.833, diameterScale: 0.833, label: "Small (10mm)" },
      M: { scale: 1, diameterScale: 1, label: "Medium (12mm)" },
      L: { scale: 1.167, diameterScale: 1.167, label: "Large (14mm)" },
    };

    /* ============================================================
     * 40 种脱胎漆器纹理色板（lacquer id → 配色）
     * 【哪里改珠子纹理配色】在此对象增减或修改
     * ============================================================ */
    const LACQUER_PALETTES = {
      g01: { base: "#1a0a0a", mid: "#6b1818", hi: "#c03030", accent: "#f0d8a8", seed: 11 },
      g02: { base: "#0e1a14", mid: "#1e4a38", hi: "#5a9a78", accent: "#d8f0e0", seed: 22 },
      g03: { base: "#12100a", mid: "#4a3a18", hi: "#a08040", accent: "#ffe8b0", seed: 33 },
      g04: { base: "#0a1018", mid: "#1a3050", hi: "#5080b0", accent: "#c8e0ff", seed: 44 },
      g05: { base: "#18141a", mid: "#3a3048", hi: "#8878a0", accent: "#e8d8f8", seed: 55 },
      g06: { base: "#141210", mid: "#383028", hi: "#887868", accent: "#f0e4d0", seed: 66 },
      g07: { base: "#0a0a0c", mid: "#282830", hi: "#686878", accent: "#d0d0e0", seed: 77 },
      g08: { base: "#200808", mid: "#882020", hi: "#d84848", accent: "#ffd0a0", seed: 88 },
      g09: { base: "#1a1408", mid: "#6a5020", hi: "#c89840", accent: "#fff0c8", seed: 99 },
      g10: { base: "#101418", mid: "#304050", hi: "#7898b0", accent: "#e0f0ff", seed: 12 },
      g11: { base: "#181614", mid: "#484038", hi: "#989080", accent: "#f0ece4", seed: 23 },
      g12: { base: "#0c1418", mid: "#284858", hi: "#68a0b0", accent: "#c0e8f0", seed: 34 },
      g13: { base: "#1a1408", mid: "#5a4010", hi: "#c89830", accent: "#ffe878", seed: 45 },
      g14: { base: "#08080a", mid: "#202028", hi: "#505060", accent: "#c0c0d0", seed: 56 },
      v01: { base: "#280818", mid: "#682848", hi: "#b06088", accent: "#ffd0e8", seed: 67 },
      v02: { base: "#081828", mid: "#184868", hi: "#4890b8", accent: "#b0e8ff", seed: 78 },
      v03: { base: "#201008", mid: "#604018", hi: "#c08030", accent: "#ffe0a0", seed: 89 },
      v04: { base: "#281008", mid: "#883818", hi: "#d07038", accent: "#ffd8b0", seed: 13 },
      v05: { base: "#180818", mid: "#581858", hi: "#a04098", accent: "#ffc0f0", seed: 24 },
      v06: { base: "#101820", mid: "#284058", hi: "#6890a8", accent: "#d0f0ff", seed: 35 },
      v07: { base: "#300808", mid: "#701818", hi: "#c04040", accent: "#f8e8d8", seed: 46 },
      v08: { base: "#180808", mid: "#581010", hi: "#983030", accent: "#a0a0a8", seed: 57 },
      v09: { base: "#0a2010", mid: "#185830", hi: "#48a068", accent: "#c8ffd8", seed: 68 },
      v10: { base: "#081018", mid: "#103050", hi: "#3080c0", accent: "#ff8040", seed: 79 },
      v11: { base: "#201808", mid: "#886020", hi: "#e0a848", accent: "#fff8d0", seed: 90 },
      v12: { base: "#180828", mid: "#481868", hi: "#9040b0", accent: "#80ffe8", seed: 14 },
      v13: { base: "#280810", mid: "#781828", hi: "#c04050", accent: "#ffc8a0", seed: 25 },
      m01: { base: "#0a0c10", mid: "#1a2030", hi: "#c0d0e8", accent: "#f8f8ff", seed: 36 },
      m02: { base: "#060608", mid: "#181820", hi: "#d0d8e8", accent: "#ffffff", seed: 47 },
      m03: { base: "#0c0818", mid: "#201040", hi: "#b0a0e8", accent: "#ffe0ff", seed: 58 },
      m04: { base: "#140810", mid: "#401828", hi: "#e8a0b8", accent: "#fff0f8", seed: 69 },
      m05: { base: "#0a1008", mid: "#183020", hi: "#90d8b0", accent: "#f0fff8", seed: 80 },
      m06: { base: "#080c14", mid: "#182838", hi: "#a8c8e8", accent: "#fff8ff", seed: 91 },
      m07: { base: "#100818", mid: "#301848", hi: "#c8a0d8", accent: "#e8f0ff", seed: 15 },
      m08: { base: "#060610", mid: "#141428", hi: "#d0d0f0", accent: "#fffacd", seed: 26 },
      m09: { base: "#0a140a", mid: "#183818", hi: "#90c890", accent: "#f8fff0", seed: 37 },
      m10: { base: "#101008", mid: "#303018", hi: "#d8d090", accent: "#ffffe0", seed: 48 },
      m11: { base: "#0c0810", mid: "#281838", hi: "#e8c0e8", accent: "#ffffff", seed: 59 },
      m12: { base: "#180808", mid: "#581818", hi: "#e8a060", accent: "#fff0e0", seed: 70 },
      m13: { base: "#081018", mid: "#183050", hi: "#90c8e8", accent: "#f0ffff", seed: 81 },
    };

    /* ============================================================
     * 应用逻辑
     * ============================================================ */

    const catalogMap = Object.fromEntries(BEADS_CATALOG.map((b) => [b.id, b]));
    let braceletItems = [];
    let instanceSeq = 0;
    let selectedLibraryId = null;
    let activeLibraryBeadId = null;
    let selectedRingInstanceId = null;
    let defaultSizeTier = "M";
    let drag = null;
    let ghostEl = null;
    let hoverAngle = null;
    let suppressNextClick = false;
    let insertionPreviewEl = null;
    let gapHighlightEls = [];
    let currentLayout = {
      pathRadius: BRACELET_CONFIG.ringPathRadiusPx,
      baseBeadPx: BRACELET_CONFIG.beadOnBraceletPx,
      maxBeadPx: BRACELET_CONFIG.beadOnBraceletPx,
      stagePx: BRACELET_CONFIG.stageSizePx,
    };
    let stageScale = 1;
    let startAngle = 0;
    let hasStartPoint = false;
    
    let history = [];
    let historyIndex = -1;
    const MAX_HISTORY = 50;

    const beadGrid = document.getElementById("beadGrid");
    const catalogCount = document.getElementById("catalogCount");
    const materialFilter = document.getElementById("materialFilter");
    const searchInput = document.getElementById("searchInput");
    const libraryPanel = document.getElementById("libraryPanel");
    const appGrid = document.getElementById("appGrid");
    const libraryCollapseBtn = document.getElementById("libraryCollapseBtn");
    const previewCanvas = document.getElementById("previewCanvas");
    const braceletStage = document.getElementById("braceletStage");
    const braceletRing = document.getElementById("braceletRing");
    const braceletHit = document.getElementById("braceletHit");
    const braceletBeadsEl = document.getElementById("braceletBeads");
    const wristDisplay = document.getElementById("wristDisplay");
    const undoBtn = document.getElementById("undoBtn");
    const redoBtn = document.getElementById("redoBtn");
    const deleteBtn = document.getElementById("deleteBtn");
    const wristSub = document.getElementById("wristSub");
    const countDisplay = document.getElementById("countDisplay");
    const priceDisplay = document.getElementById("priceDisplay");
    const replaceHint = document.getElementById("replaceHint");
    const sizeBtns = document.getElementById("sizeBtns");
    const saveBtn = document.getElementById("saveBtn");
    const clearAllBtn = document.getElementById("clearAllBtn");
    const toast = document.getElementById("toast");
    const startMarker = document.getElementById("startMarker");
    const resetStartBtn = document.getElementById("resetStartBtn");

    const imageCache = new Map();

    function nextInstanceId() {
      instanceSeq += 1;
      return "inst-" + instanceSeq;
    }

    function getBeadPx(sizeTier) {
      return currentLayout.baseBeadPx * SIZE_TIERS[sizeTier || "M"].scale;
    }

    function getActiveSizeTier() {
      return sizeBtns.querySelector("button.active")?.dataset.size || defaultSizeTier;
    }

    /** 单颗珠子价格 = catalog 单价（≤ $2，与尺寸无关） */
    function getItemPrice(item) {
      return catalogMap[item.beadId]?.price ?? 0;
    }

    function getSelectedRingItem() {
      return braceletItems.find((it) => it.instanceId === selectedRingInstanceId) || null;
    }

    function updateReplaceHint() {
      const item = getSelectedRingItem();
      if (item) {
        const bead = catalogMap[item.beadId];
        replaceHint.textContent =
          "Selected: " + bead.name + " · library click = replace · another ring bead = swap position & style";
      } else if (activeLibraryBeadId) {
        const bead = catalogMap[activeLibraryBeadId];
        replaceHint.textContent =
          "Placing: " + bead.name + " (" + getActiveSizeTier() + ") · click the ring repeatedly to add";
      } else {
        replaceHint.textContent = "Same size & material unlimited · pick library bead, then click the ring";
      }
      braceletHit.classList.toggle("place-mode", !!activeLibraryBeadId && !selectedRingInstanceId);
    }

    /** 交换两颗珠的位置、材质、尺寸 */
    function swapRingBeads(instanceIdA, instanceIdB) {
      const a = braceletItems.find((it) => it.instanceId === instanceIdA);
      const b = braceletItems.find((it) => it.instanceId === instanceIdB);
      if (!a || !b || a === b) return;
      const tBead = a.beadId;
      const tSize = a.size;
      const tAngle = a.angle;
      a.beadId = b.beadId;
      a.size = b.size;
      a.angle = b.angle;
      b.beadId = tBead;
      b.size = tSize;
      b.angle = tAngle;
    }

    function clearAllBeads() {
      braceletItems = [];
      selectedRingInstanceId = null;
      selectedLibraryId = null;
      activeLibraryBeadId = null;
      renderBracelet();
      renderLibrary();
      updateStats();
      updateReplaceHint();
      syncSizeButtons();
      showToast("All beads cleared");
    }

    function syncSizeButtons() {
      const tier = getSelectedRingItem()?.size || defaultSizeTier;
      sizeBtns.querySelectorAll("button").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.size === tier);
      });
    }

    function patternTypeForMaterial(material) {
      if (material === "Gloss Lacquer") return "gloss";
      if (material === "Variegated Lacquer") return "variegated";
      return "mop";
    }

    function glossLayer(uid, pal, s) {
      return `
        <!-- 主高光 - 更亮更柔和 -->
        <ellipse cx="${s*0.32}" cy="${s*0.26}" rx="${s*0.22}" ry="${s*0.14}" fill="#fff" opacity="0.45"/>
        <!-- 次高光 -->
        <ellipse cx="${s*0.28}" cy="${s*0.3}" rx="${s*0.12}" ry="${s*0.08}" fill="#fff" opacity="0.25"/>
        <!-- 边缘反光 -->
        <path d="M ${s*0.15} ${s*0.5} Q ${s*0.5} ${s*0.78} ${s*0.85} ${s*0.48}" fill="none" stroke="${pal.accent}" stroke-width="1.2" opacity="0.35"/>
        <!-- 底部阴影反射 -->
        <ellipse cx="${s*0.5}" cy="${s*0.82}" rx="${s*0.25}" ry="${s*0.08}" fill="#000" opacity="0.15"/>
        <!-- 通透感内发光 -->
        <circle cx="${s*0.5}" cy="${s*0.5}" r="${s*0.35}" fill="url(#${uid}-g)" opacity="0.12"/>
      `;
    }

    function variegatedLayer(uid, pal, s) {
      return `
        <!-- 主纹理线条 -->
        <path d="M ${s*0.08} ${s*0.28} C ${s*0.38} ${s*0.08}, ${s*0.62} ${s*0.48}, ${s*0.92} ${s*0.33}" fill="none" stroke="${pal.hi}" stroke-width="1.8" opacity="0.5"/>
        <path d="M ${s*0.12} ${s*0.62} C ${s*0.32} ${s*0.82}, ${s*0.68} ${s*0.52}, ${s*0.88} ${s*0.72}" fill="none" stroke="${pal.accent}" stroke-width="1.2" opacity="0.45"/>
        <!-- 细微裂纹纹理 -->
        <path d="M ${s*0.22} ${s*0.18} L ${s*0.42} ${s*0.42} M ${s*0.58} ${s*0.52} L ${s*0.78} ${s*0.28}" stroke="#000" stroke-width="0.5" opacity="0.2"/>
        <path d="M ${s*0.35} ${s*0.65} L ${s*0.55} ${s*0.75}" stroke="#000" stroke-width="0.35" opacity="0.15"/>
        <!-- 高光区域 -->
        <ellipse cx="${s*0.3}" cy="${s*0.28}" rx="${s*0.18}" ry="${s*0.11}" fill="#fff" opacity="0.35"/>
        <!-- 装饰圆圈 -->
        <circle cx="${s*0.72}" cy="${s*0.58}" r="${s*0.1}" fill="none" stroke="${pal.mid}" stroke-width="0.7" opacity="0.5"/>
        <!-- 底部阴影 -->
        <ellipse cx="${s*0.5}" cy="${s*0.85}" rx="${s*0.22}" ry="${s*0.06}" fill="#000" opacity="0.12"/>
      `;
    }

    function mopLayer(uid, pal, s) {
      return `
        <!-- 珍珠母贝片状反光 -->
        <polygon points="${s*0.18},${s*0.32} ${s*0.42},${s*0.22} ${s*0.38},${s*0.48}" fill="${pal.accent}" opacity="0.5"/>
        <polygon points="${s*0.52},${s*0.26} ${s*0.75},${s*0.34} ${s*0.68},${s*0.55}" fill="${pal.hi}" opacity="0.55"/>
        <polygon points="${s*0.28},${s*0.58} ${s*0.5},${s*0.52} ${s*0.46},${s*0.75}" fill="#fff" opacity="0.4"/>
        <polygon points="${s*0.6},${s*0.62} ${s*0.78},${s*0.68} ${s*0.72},${s*0.82}" fill="${pal.accent}" opacity="0.35"/>
        <!-- 连接线条 -->
        <line x1="${s*0.22}" y1="${s*0.38}" x2="${s*0.72}" y2="${s*0.42}" stroke="${pal.accent}" stroke-width="0.55" opacity="0.6"/>
        <line x1="${s*0.35}" y1="${s*0.55}" x2="${s*0.65}" y2="${s*0.62}" stroke="${pal.hi}" stroke-width="0.4" opacity="0.45"/>
        <!-- 高光 -->
        <ellipse cx="${s*0.32}" cy="${s*0.3}" rx="${s*0.15}" ry="${s*0.1}" fill="#fff" opacity="0.4"/>
        <!-- 彩虹光泽 -->
        <ellipse cx="${s*0.65}" cy="${s*0.45}" rx="${s*0.12}" ry="${s*0.08}" fill="${pal.hi}" opacity="0.25"/>
      `;
    }

    /** 【哪里改珠子图片】有 image 用图片；否则按 lacquer id 生成 40 种独立 SVG 纹理 */
    function buildLacquerSvg(bead, size) {
      const pal = LACQUER_PALETTES[bead.lacquer] || LACQUER_PALETTES.g01;
      const uid = "x" + bead.lacquer + size;
      const pt = patternTypeForMaterial(bead.material);
      const seed = pal.seed;
      const s = size;
      const extra = pt === "gloss" ? glossLayer(uid, pal, s) : pt === "variegated" ? variegatedLayer(uid, pal, s) : mopLayer(uid, pal, s);
      const freq = pt === "gloss" ? "0.75" : pt === "variegated" ? "1.1" : "0.95";

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}">
  <defs>
    <!-- 主渐变 - 增强通透感 -->
    <radialGradient id="${uid}-g" cx="32%" cy="26%" r="72%">
      <stop offset="0%" stop-color="${pal.hi}" stop-opacity="0.95"/>
      <stop offset="35%" stop-color="${pal.mid}" stop-opacity="0.9"/>
      <stop offset="70%" stop-color="${pal.base}" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="${pal.base}" stop-opacity="1"/>
    </radialGradient>
    <!-- 内发光渐变 -->
    <radialGradient id="${uid}-inner" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${pal.hi}" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="${pal.base}" stop-opacity="0"/>
    </radialGradient>
    <!-- 边缘高光 -->
    <linearGradient id="${uid}-edge" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.4"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#fff" stop-opacity="0.2"/>
    </linearGradient>
    <filter id="${uid}-n"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="4" seed="${seed}"/>
    <feColorMatrix type="saturate" values="0"/><feBlend in="SourceGraphic" mode="overlay" opacity="0.42"/></filter>
    <pattern id="${uid}-p" width="7" height="7" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="2" r="0.55" fill="${pal.accent}" opacity="0.5"/>
      <circle cx="5.5" cy="5" r="0.35" fill="${pal.hi}" opacity="0.35"/>
    </pattern>
    <clipPath id="${uid}-c"><circle cx="${s/2}" cy="${s/2}" r="${s/2-1}"/></clipPath>
  </defs>
  <g clip-path="url(#${uid}-c)">
    <!-- 底色 -->
    <circle cx="${s/2}" cy="${s/2}" r="${s/2-1}" fill="${pal.base}"/>
    <!-- 主色渐变 -->
    <circle cx="${s/2}" cy="${s/2}" r="${s/2-1}" fill="url(#${uid}-g)" filter="url(#${uid}-n)"/>
    <!-- 纹理图案 -->
    <circle cx="${s/2}" cy="${s/2}" r="${s/2-1}" fill="url(#${uid}-p)" opacity="0.55"/>
    <!-- 内发光 -->
    <circle cx="${s/2}" cy="${s/2}" r="${s/2-3}" fill="url(#${uid}-inner)" opacity="0.6"/>
    <!-- 装饰层 -->
    ${extra}
    <!-- 边缘高光 -->
    <circle cx="${s/2}" cy="${s/2}" r="${s/2-2}" fill="none" stroke="url(#${uid}-edge)" stroke-width="1.5" opacity="0.7"/>
  </g>
</svg>`;
      return "data:image/svg+xml," + encodeURIComponent(svg.trim());
    }

    function getBeadImage(bead) {
      if (bead.image) return bead.image;
      if (!imageCache.has(bead.id)) imageCache.set(bead.id, buildLacquerSvg(bead, 120));
      return imageCache.get(bead.id);
    }

    function computeLayout() {
      const cfg = BRACELET_CONFIG;
      const n = braceletItems.length;
      let maxBeadPx = cfg.beadOnBraceletPx * SIZE_TIERS.L.scale;
      if (n > 0) {
        braceletItems.forEach((it) => {
          const px = cfg.beadOnBraceletPx * SIZE_TIERS[it.size || "M"].scale;
          maxBeadPx = Math.max(maxBeadPx, px);
        });
      }
      const pathRadius = cfg.ringPathRadiusPx;
      const stagePx = Math.min(Math.max(cfg.stageSizePx, pathRadius * 2 + maxBeadPx + 88), 580);
      return { pathRadius, baseBeadPx: cfg.beadOnBraceletPx, maxBeadPx, stagePx };
    }

    function applyLayout(layout) {
      currentLayout = layout;
      const r = document.documentElement;
      r.style.setProperty("--ring-path-radius", layout.pathRadius + "px");
      r.style.setProperty("--max-bead-size", layout.maxBeadPx + "px");
      r.style.setProperty("--bracelet-stage-size", layout.stagePx + "px");
    }

    function getStageCenter() {
      const rect = braceletStage.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }

    function pointerToAngle(clientX, clientY) {
      const { x, y } = getStageCenter();
      let deg = (Math.atan2(clientY - y, clientX - x) * 180) / Math.PI + 90;
      if (deg < 0) deg += 360;
      return deg;
    }

    function angleDiff(a, b) {
      let d = Math.abs(a - b) % 360;
      return d > 180 ? 360 - d : d;
    }

    function relaxedSnapAngle(deg) {
      return ((deg % 360) + 360) % 360;
    }

    function isPointOnRingBand(clientX, clientY) {
      const { x, y } = getStageCenter();
      const dist = Math.hypot(clientX - x, clientY - y);
      const band = 30;
      return Math.abs(dist - currentLayout.pathRadius) <= band;
    }

    function isAngleOccupied(targetAngle, excludeInstanceId = null, thresholdDeg = 8) {
      return braceletItems.some((item) => {
        if (item.instanceId === excludeInstanceId) return false;
        const diff = angleDiff(targetAngle, item.angle);
        return diff < thresholdDeg;
      });
    }

    function tryPlaceOnRing(clientX, clientY) {
      if (!activeLibraryBeadId || selectedRingInstanceId) return false;
      if (!isPointOnRingBand(clientX, clientY)) return false;
      if (document.elementFromPoint(clientX, clientY)?.closest(".bracelet-bead")) return false;
      const angle = pointerToAngle(clientX, clientY);
      addBeadAtAngle(activeLibraryBeadId, angle, getActiveSizeTier());
      return true;
    }

    function initMaterialFilter() {
      MATERIAL_CATEGORIES.forEach((m) => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        materialFilter.appendChild(opt);
      });
    }

    function getFilteredCatalog() {
      const q = searchInput.value.trim().toLowerCase();
      const mat = materialFilter.value;
      return BEADS_CATALOG.filter((b) => {
        const matchQ = !q || b.name.toLowerCase().includes(q) || b.material.toLowerCase().includes(q);
        const matchM = !mat || b.material === mat;
        return matchQ && matchM;
      });
    }

    function renderLibrary() {
      const list = getFilteredCatalog();
      catalogCount.textContent = list.length + " of " + BEADS_CATALOG.length + " beads shown";
      beadGrid.innerHTML = "";
      list.forEach((bead) => {
        const card = document.createElement("div");
        card.className = "bead-card" + (selectedLibraryId === bead.id ? " selected" : "");
        card.dataset.beadId = bead.id;
        card.innerHTML = `
          <div class="bead-thumb-wrap">
            <img class="bead-thumb" src="${getBeadImage(bead)}" alt="${bead.name}" draggable="false" />
          </div>
          <span class="bead-name">${bead.name}</span>
          <span class="bead-price">$${bead.price.toFixed(2)}</span>
        `;
        card.addEventListener("pointerdown", (e) => {
          if (!selectedRingInstanceId) activeLibraryBeadId = bead.id;
          onPointerDown(e, { source: "library", beadId: bead.id, el: card });
        });
        card.addEventListener("click", (e) => {
          if (suppressNextClick) { suppressNextClick = false; return; }
          e.stopPropagation();
          selectedLibraryId = bead.id;
          if (selectedRingInstanceId) {
            replaceSelectedBead(bead.id);
            renderLibrary();
            updateReplaceHint();
            return;
          }
          activeLibraryBeadId = bead.id;
          selectedRingInstanceId = null;
          renderLibrary();
          updateReplaceHint();
        });
        beadGrid.appendChild(card);
      });
    }

    /** 库中珠替换：更新材质，尺寸同步为当前 BEAD SIZE 档位 */
    function replaceSelectedBead(beadId) {
      saveHistory("replace");
      const item = getSelectedRingItem();
      if (!item) return;
      item.beadId = beadId;
      item.size = getActiveSizeTier();
      rearrangeBeads();
      renderBracelet();
      updateStats();
      updateReplaceHint();
      showToast("Bead replaced");
    }

    function saveHistory(action) {
      const state = {
        items: JSON.parse(JSON.stringify(braceletItems)),
        startAngle: startAngle,
        hasStartPoint: hasStartPoint,
        action: action
      };
      
      historyIndex++;
      if (historyIndex < history.length) {
        history.length = historyIndex;
      }
      history.push(state);
      
      if (history.length > MAX_HISTORY) {
        history.shift();
        historyIndex--;
      }
      
      updateHistoryButtons();
    }

    function undo() {
      if (historyIndex <= 0) return;
      
      historyIndex--;
      const state = history[historyIndex];
      braceletItems = JSON.parse(JSON.stringify(state.items));
      startAngle = state.startAngle;
      hasStartPoint = state.hasStartPoint;
      
      renderBracelet();
      updateStats();
      updateHistoryButtons();
      showToast("Undo");
    }

    function redo() {
      if (historyIndex >= history.length - 1) return;
      
      historyIndex++;
      const state = history[historyIndex];
      braceletItems = JSON.parse(JSON.stringify(state.items));
      startAngle = state.startAngle;
      hasStartPoint = state.hasStartPoint;
      
      renderBracelet();
      updateStats();
      updateHistoryButtons();
      showToast("Redo");
    }

    function updateHistoryButtons() {
      if (undoBtn) {
        undoBtn.disabled = historyIndex <= 0;
        undoBtn.classList.toggle("disabled", historyIndex <= 0);
      }
      if (redoBtn) {
        redoBtn.disabled = historyIndex >= history.length - 1;
        redoBtn.classList.toggle("disabled", historyIndex >= history.length - 1);
      }
    }

    function getBeadRadiusPx(item) {
      const cfg = BRACELET_CONFIG;
      return (cfg.beadOnBraceletPx * SIZE_TIERS[item.size || "M"].scale) / 2;
    }

    function getBeadAngleSize(item) {
      const cfg = BRACELET_CONFIG;
      const radius = getBeadRadiusPx(item);
      const circumference = 2 * Math.PI * currentLayout.pathRadius;
      return radius / circumference * 360;
    }

    function getAngleBetweenBeads(item1, item2) {
      const radius1 = getBeadRadiusPx(item1);
      const radius2 = getBeadRadiusPx(item2);
      const circumference = 2 * Math.PI * currentLayout.pathRadius;
      return (radius1 + radius2) / circumference * 360;
    }

    function isBraceletFull() {
      if (braceletItems.length === 0) return false;
      
      let totalAngle = 0;
      for (let i = 0; i < braceletItems.length; i++) {
        const current = braceletItems[i];
        const next = braceletItems[(i + 1) % braceletItems.length];
        totalAngle += getAngleBetweenBeads(current, next);
      }
      
      const minBeadAngle = getBeadAngleSize({ size: "S" });
      return (360 - totalAngle) < minBeadAngle + 0.5;
    }

    function wouldOverlapWithFirst(lastItem, newItem) {
      if (braceletItems.length === 0) return false;
      
      const firstItem = braceletItems[0];
      const angleBetweenLastAndNew = getAngleBetweenBeads(lastItem, newItem);
      const angleBetweenNewAndFirst = getAngleBetweenBeads(newItem, firstItem);
      
      const lastAngle = lastItem.angle;
      const newAngle = relaxedSnapAngle(lastAngle + angleBetweenLastAndNew);
      const firstAngle = firstItem.angle;
      
      let gapAngle = firstAngle - newAngle;
      if (gapAngle < 0) gapAngle += 360;
      
      return gapAngle < angleBetweenNewAndFirst;
    }

    function calculateNextBeadAngle() {
      if (braceletItems.length === 0) {
        return hasStartPoint ? startAngle : 0;
      }
      
      const lastItem = braceletItems[braceletItems.length - 1];
      const lastAngle = lastItem.angle;
      
      const virtualNewItem = { beadId: "", size: defaultSizeTier };
      const angleBetween = getAngleBetweenBeads(lastItem, virtualNewItem);
      
      return relaxedSnapAngle(lastAngle + angleBetween);
    }

    function addBeadAtAngle(beadId, angle, sizeTier) {
      if (isBraceletFull()) {
        showToast("Bracelet is full, cannot add more beads");
        return;
      }
      
      const newItemSize = sizeTier || defaultSizeTier;
      
      if (braceletItems.length > 0) {
        const lastItem = braceletItems[braceletItems.length - 1];
        const virtualNewItem = { beadId: "", size: newItemSize };
        
        if (wouldOverlapWithFirst(lastItem, virtualNewItem)) {
          showToast("Cannot add bead, would overlap with first bead");
          return;
        }
      }
      
      saveHistory("add");
      
      const actualAngle = braceletItems.length === 0 
        ? (hasStartPoint ? startAngle : angle)
        : calculateNextBeadAngle();
      
      const newItem = {
        instanceId: nextInstanceId(),
        beadId,
        angle: relaxedSnapAngle(actualAngle),
        size: newItemSize,
      };
      braceletItems.push(newItem);
      rearrangeBeads();
      renderBracelet();
      updateStats();
    }

    function rearrangeBeads() {
      if (braceletItems.length <= 1) return;
      
      const start = hasStartPoint ? startAngle : braceletItems[0].angle;
      braceletItems[0].angle = start;
      
      let totalRequiredAngle = 0;
      for (let i = 0; i < braceletItems.length; i++) {
        const current = braceletItems[i];
        const next = braceletItems[(i + 1) % braceletItems.length];
        totalRequiredAngle += getAngleBetweenBeads(current, next);
      }
      
      const minBeadAngle = getBeadAngleSize({ size: "S" });
      const remainingSpace = 360 - totalRequiredAngle;
      const hasEnoughSpace = remainingSpace >= minBeadAngle + 1;
      
      if (hasEnoughSpace) {
        for (let i = 1; i < braceletItems.length; i++) {
          const prevItem = braceletItems[i - 1];
          const angleBetween = getAngleBetweenBeads(prevItem, braceletItems[i]);
          braceletItems[i].angle = relaxedSnapAngle(prevItem.angle + angleBetween);
        }
      } else {
        const gapToClose = remainingSpace;
        const spacingPerGap = gapToClose / braceletItems.length;
        
        let currentAngle = start;
        braceletItems[0].angle = currentAngle;
        
        for (let i = 1; i < braceletItems.length; i++) {
          const prevItem = braceletItems[i - 1];
          const baseAngleBetween = getAngleBetweenBeads(prevItem, braceletItems[i]);
          const adjustedAngle = baseAngleBetween + spacingPerGap;
          currentAngle = relaxedSnapAngle(currentAngle + adjustedAngle);
          braceletItems[i].angle = currentAngle;
        }
      }
    }

    function normalizeAngle(angle) {
      return ((angle % 360) + 360) % 360;
    }

    function angleDiff(a, b) {
      const diff = normalizeAngle(a - b);
      return diff > 180 ? 360 - diff : diff;
    }

    function findInsertionIndex(angle) {
      if (braceletItems.length === 0) return 0;
      
      braceletItems.sort((a, b) => a.angle - b.angle);
      
      const normAngle = normalizeAngle(angle);
      
      for (let i = 0; i < braceletItems.length; i++) {
        const itemAngle = normalizeAngle(braceletItems[i].angle);
        const nextIndex = (i + 1) % braceletItems.length;
        const nextAngle = normalizeAngle(braceletItems[nextIndex].angle);
        
        let isBetween;
        if (itemAngle < nextAngle) {
          isBetween = normAngle >= itemAngle && normAngle < nextAngle;
        } else {
          isBetween = normAngle >= itemAngle || normAngle < nextAngle;
        }
        
        if (isBetween) {
          return i + 1;
        }
      }
      return braceletItems.length;
    }

    function insertBeadAtAngle(instanceId, targetAngle) {
      const itemIndex = braceletItems.findIndex((it) => it.instanceId === instanceId);
      if (itemIndex === -1) return;
      
      const item = braceletItems.splice(itemIndex, 1)[0];
      const insertIndex = findInsertionIndex(targetAngle);
      
      braceletItems.splice(insertIndex, 0, item);
      saveHistory("move");
      rearrangeBeads();
    }

    function removeBeadInstance(instanceId) {
      const idx = braceletItems.findIndex((it) => it.instanceId === instanceId);
      if (idx === -1) return;
      saveHistory("remove");
      braceletItems.splice(idx, 1);
      if (selectedRingInstanceId === instanceId) selectedRingInstanceId = null;
      rearrangeBeads();
      renderBracelet();
      updateStats();
      updateReplaceHint();
      syncSizeButtons();
      updateDeleteButton();
    }

    function renderBracelet() {
      const oldRadius = currentLayout.pathRadius;
      applyLayout(computeLayout());
      
      if (braceletItems.length > 0 && Math.abs(currentLayout.pathRadius - oldRadius) > 1) {
        rearrangeBeads();
      }
      
      if (emptyHintText) {
        emptyHintText.style.display = braceletItems.length === 0 ? 'block' : 'none';
      }
      braceletBeadsEl.innerHTML = "";

      braceletItems.forEach((item) => {
        const bead = catalogMap[item.beadId];
        const beadPx = getBeadPx(item.size);
        const el = document.createElement("div");
        el.className = "bracelet-bead";
        if (item.instanceId === selectedRingInstanceId) el.classList.add("selected-ring");
        el.dataset.instanceId = item.instanceId;
        el.dataset.beadId = item.beadId;
        el.style.setProperty("--angle", item.angle + "deg");
        el.style.setProperty("--bead-size", beadPx + "px");
        el.innerHTML = `<img src="${getBeadImage(bead)}" alt="${bead.name}" draggable="false" />`;
        el.draggable = true;
        
        el.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("text/plain", item.instanceId);
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setDragImage(el, el.offsetWidth / 2, el.offsetHeight / 2);
          el.classList.add("dragging");
          el.style.opacity = "0.3";
        });
        
        el.addEventListener("dragend", (e) => {
          el.classList.remove("dragging");
          el.style.opacity = "1";
        });
        
        el.addEventListener("pointerdown", (e) => {
          e.stopPropagation(); // 阻止事件冒泡，避免触发旋转
          selectedRingInstanceId = item.instanceId;
          selectedLibraryId = null;
          updateReplaceHint();
          syncSizeButtons();
          updateDeleteButton();
          renderLibrary();
          renderBracelet();
          onPointerDown(e, { source: "bracelet", beadId: item.beadId, instanceId: item.instanceId, el });
        });
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          if (suppressNextClick) return;
          if (selectedRingInstanceId && selectedRingInstanceId !== item.instanceId) {
            swapRingBeads(selectedRingInstanceId, item.instanceId);
            selectedRingInstanceId = item.instanceId;
            selectedLibraryId = null;
            renderLibrary();
            renderBracelet();
            updateStats();
            updateReplaceHint();
            syncSizeButtons();
            showToast("Ring beads swapped");
            return;
          }
          selectedRingInstanceId = item.instanceId;
          selectedLibraryId = null;
          updateDeleteButton();
          renderLibrary();
          renderBracelet();
          updateReplaceHint();
          syncSizeButtons();
        });
        braceletBeadsEl.appendChild(el);
      });
    }

    function createGhost(src, sizePx) {
      ghostEl = document.createElement('di' + 'v');
      ghostEl.className = "drag-ghost";
      const px = sizePx || 48;
      ghostEl.style.width = px + "px";
      ghostEl.style.height = px + "px";
      ghostEl.innerHTML = `<img src="${src}" alt="" />`;
      document.body.appendChild(ghostEl);
    }

    function moveGhost(x, y) {
      if (ghostEl) { ghostEl.style.left = x + "px"; ghostEl.style.top = y + "px"; }
    }

    function destroyGhost() { ghostEl?.remove(); ghostEl = null; }

    function createInsertionPreview() {
      insertionPreviewEl = document.createElement('div');
      insertionPreviewEl.className = 'insertion-preview';
      braceletBeadsEl.appendChild(insertionPreviewEl);
    }

    function createGapHighlights(excludeInstanceId) {
      destroyGapHighlights();
      
      if (braceletItems.length < 2) return;
      
      const sortedItems = [...braceletItems].sort((a, b) => a.angle - b.angle);
      
      for (let i = 0; i < sortedItems.length; i++) {
        const current = sortedItems[i];
        const next = sortedItems[(i + 1) % sortedItems.length];
        
        if (excludeInstanceId && (current.instanceId === excludeInstanceId || next.instanceId === excludeInstanceId)) {
          continue;
        }
        
        const angleBetween = getAngleBetweenBeads(current, next);
        const midAngle = relaxedSnapAngle(current.angle + angleBetween / 2);
        
        const gapEl = document.createElement('div');
        gapEl.className = 'gap-highlight';
        
        const radius = currentLayout.pathRadius;
        const rad = (midAngle - 90) * (Math.PI / 180);
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        
        gapEl.style.transform = `translate(${x}px, ${y + radius}px)`;
        gapEl.dataset.midAngle = midAngle;
        
        braceletBeadsEl.appendChild(gapEl);
        gapHighlightEls.push(gapEl);
      }
    }

    function updateActiveGapHighlight(angle) {
      gapHighlightEls.forEach(el => el.classList.remove('active'));
      
      const normAngle = normalizeAngle(angle);
      let closestGap = null;
      let closestDist = Infinity;
      
      gapHighlightEls.forEach(el => {
        const gapAngle = parseFloat(el.dataset.midAngle);
        let dist = Math.abs(normalizeAngle(normAngle) - normalizeAngle(gapAngle));
        if (dist > 180) dist = 360 - dist;
        
        if (dist < closestDist && dist < 15) {
          closestDist = dist;
          closestGap = el;
        }
      });
      
      if (closestGap) {
        closestGap.classList.add('active');
      }
    }

    function destroyGapHighlights() {
      gapHighlightEls.forEach(el => el.remove());
      gapHighlightEls = [];
    }

    function moveInsertionPreview(angle) {
      if (!insertionPreviewEl) return;
      
      const radius = currentLayout.pathRadius;
      const rad = (angle - 90) * (Math.PI / 180);
      const x = Math.cos(rad) * radius;
      const y = Math.sin(rad) * radius;
      
      insertionPreviewEl.style.transform = `translate(${x}px, ${y + radius}px)`;
    }

    function destroyInsertionPreview() {
      insertionPreviewEl?.remove();
      insertionPreviewEl = null;
    }

    function onPointerDown(e, payload) {
      if (e.button !== 0) return;
      const imgSrc = getBeadImage(catalogMap[payload.beadId]);
      let ghostPx = getBeadPx(defaultSizeTier);
      if (payload.source === "bracelet") {
        const it = braceletItems.find((b) => b.instanceId === payload.instanceId);
        if (it) ghostPx = getBeadPx(it.size);
      }
      drag = { ...payload, imgSrc, ghostPx, startX: e.clientX, startY: e.clientY, moved: false };
      payload.el.setPointerCapture(e.pointerId);
      payload.el.classList.add("is-dragging-source");
      
      // 标记正在拖拽珠子，禁用旋转
      isDraggingBead = true;
      
      // 停止旋转（当拖拽珠子时）
      if (isRotating) {
        isRotating = false;
        velocity = 0;
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      }
      
      createGhost(imgSrc, ghostPx);
      moveGhost(e.clientX, e.clientY);
      
      if (drag.source === "bracelet") {
        ghostEl.style.transform = "translate(-50%, -50%) scale(1.2)";
        createInsertionPreview();
        createGapHighlights(drag.instanceId);
      }

      const onMove = (ev) => {
        if (!drag) return;
        if (!drag.moved && Math.hypot(ev.clientX - drag.startX, ev.clientY - drag.startY) > 5) drag.moved = true;
        moveGhost(ev.clientX, ev.clientY);
        updateDropUi(ev.clientX, ev.clientY);
        
        document.querySelectorAll(".bracelet-bead.drag-target").forEach(el => el.classList.remove("drag-target"));
        
        if (drag.source === "bracelet" && drag.moved) {
          const onRing = isPointOnRingBand(ev.clientX, ev.clientY);
          if (onRing) {
            const angle = pointerToAngle(ev.clientX, ev.clientY);
            
            const draggedItem = braceletItems.find((it) => it.instanceId === drag.instanceId);
            if (draggedItem) {
              draggedItem.angle = relaxedSnapAngle(angle);
              moveInsertionPreview(angle);
              updateActiveGapHighlight(angle);
            }
            renderBracelet();
          }
        }
      };

      const onUp = (ev) => {
        if (!drag) return;
        if (drag.moved) suppressNextClick = true;
        finishDrop(ev.clientX, ev.clientY);
        payload.el.releasePointerCapture(ev.pointerId);
        payload.el.classList.remove("is-dragging-source");
        previewCanvas.classList.remove("discard-active");
        document.querySelectorAll(".bracelet-bead.drag-target").forEach(el => el.classList.remove("drag-target"));
        destroyGhost();
        destroyInsertionPreview();
        destroyGapHighlights();
        drag = null;
        
        // 延迟重置拖拽标记，防止松手时误触发旋转
        setTimeout(() => {
          isDraggingBead = false;
        }, 50);
        
        payload.el.removeEventListener("pointermove", onMove);
        payload.el.removeEventListener("pointerup", onUp);
        payload.el.removeEventListener("pointercancel", onUp);
      };

      payload.el.addEventListener("pointermove", onMove);
      payload.el.addEventListener("pointerup", onUp);
      payload.el.addEventListener("pointercancel", onUp);
    }

    function updateDropUi(x, y) {
      const onRing = isPointOnRingBand(x, y);
      const isDiscard = drag?.source === "bracelet" && !onRing;
      
      previewCanvas.classList.toggle("discard-active", isDiscard);
      ghostEl?.classList.toggle("delete-preview", isDiscard);

      if (onRing) {
        hoverAngle = pointerToAngle(x, y);
      } else {
        hoverAngle = null;
      }
    }

    function finishDrop(x, y) {
      if (!drag?.moved) return;
      const onRing = isPointOnRingBand(x, y);
      const inLibrary = libraryPanel.contains(document.elementFromPoint(x, y));

      if (drag.source === "library") {
        if (onRing) {
          const angle = pointerToAngle(x, y);
          const targetBead = document.elementFromPoint(x, y)?.closest(".bracelet-bead");
          
          if (targetBead) {
            const targetInstance = targetBead.dataset.instanceId;
            const item = braceletItems.find((it) => it.instanceId === targetInstance);
            if (item) {
              saveHistory("replace");
              item.beadId = drag.beadId;
              item.size = getActiveSizeTier();
              rearrangeBeads();
              showToast("Bead replaced");
              renderBracelet();
              updateStats();
              updateReplaceHint();
              return;
            }
          }
          
          addBeadAtAngle(drag.beadId, angle, defaultSizeTier);
          renderBracelet();
          updateStats();
          updateReplaceHint();
        }
        return;
      }

      if (drag.source === "bracelet") {
        if (inLibrary || !onRing) {
          removeBeadInstance(drag.instanceId);
          renderBracelet();
          return;
        }
        
        const finalAngle = pointerToAngle(x, y);
        insertBeadAtAngle(drag.instanceId, finalAngle);
        renderBracelet();
        updateStats();
      }
    }

    function calcWristRange() {
      if (braceletItems.length === 0) return null;
      let totalDiameterMm = 0;
      braceletItems.forEach((it) => {
        const base = catalogMap[it.beadId].diameterMm || 8;
        totalDiameterMm += base * SIZE_TIERS[it.size || "M"].diameterScale;
      });
      const strandLengthCm = totalDiameterMm / 10;
      const minWrist = Math.max(0, strandLengthCm - BRACELET_CONFIG.slackMaxCm);
      const maxWrist = Math.max(minWrist, strandLengthCm - BRACELET_CONFIG.slackMinCm);
      return {
        minCm: minWrist, maxCm: maxWrist,
        minIn: minWrist / BRACELET_CONFIG.cmPerInch,
        maxIn: maxWrist / BRACELET_CONFIG.cmPerInch,
        strandCm: strandLengthCm,
      };
    }

    function calcTotalPrice() {
      return braceletItems.reduce((sum, it) => sum + getItemPrice(it), 0);
    }

    function updateStats() {
      countDisplay.textContent = String(braceletItems.length);
      priceDisplay.textContent = "$" + calcTotalPrice().toFixed(2);
      const wrist = calcWristRange();
      if (!wrist) {
        wristDisplay.textContent = "—";
        wristSub.textContent = "Add beads to calculate";
        return;
      }
      wristDisplay.textContent = wrist.minCm.toFixed(1) + " – " + wrist.maxCm.toFixed(1) + " cm";
      wristSub.textContent = "≈ " + wrist.minIn.toFixed(1) + " – " + wrist.maxIn.toFixed(1) + " in · strand " + wrist.strandCm.toFixed(1) + " cm";
    }

    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => toast.classList.remove("show"), 2800);
    }

    searchInput.addEventListener("input", renderLibrary);
    materialFilter.addEventListener("change", renderLibrary);

    libraryCollapseBtn.addEventListener("click", () => {
      const collapsed = libraryPanel.classList.toggle("collapsed");
      appGrid.classList.toggle("library-collapsed", collapsed);
      libraryCollapseBtn.setAttribute("aria-expanded", String(!collapsed));
      libraryCollapseBtn.title = collapsed ? "Expand library" : "Collapse library";
    });

    sizeBtns.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tier = btn.dataset.size;
        const selected = getSelectedRingItem();
        if (selected) {
          const oldSize = selected.size;
          selected.size = tier;
          
          if (braceletItems.length > 1) {
            const firstItem = braceletItems[0];
            const lastItem = braceletItems[braceletItems.length - 1];
            const angleBetween = getAngleBetweenBeads(lastItem, firstItem);
            
            let lastAngle = lastItem.angle;
            for (let i = 1; i < braceletItems.length; i++) {
              const prevItem = braceletItems[i - 1];
              const ab = getAngleBetweenBeads(prevItem, braceletItems[i]);
              braceletItems[i].angle = relaxedSnapAngle(prevItem.angle + ab);
              lastAngle = braceletItems[i].angle;
            }
            
            let gapAngle = firstItem.angle - lastAngle;
            if (gapAngle < 0) gapAngle += 360;
            
            if (gapAngle < angleBetween - 1) {
              selected.size = oldSize;
              showToast("Cannot resize, would cause overlap");
              renderBracelet();
              syncSizeButtons();
              return;
            }
          }
          
          saveHistory("resize");
          rearrangeBeads();
          renderBracelet();
          updateStats();
        } else {
          defaultSizeTier = tier;
        }
        syncSizeButtons();
      });
    });

    braceletHit.addEventListener("click", (e) => {
      if (suppressNextClick) return;
      e.stopPropagation();
      
      if (!activeLibraryBeadId) {
        setStartPoint(e.clientX, e.clientY);
      } else {
        tryPlaceOnRing(e.clientX, e.clientY);
      }
    });

    previewCanvas.addEventListener("click", (e) => {
      if (tryPlaceOnRing(e.clientX, e.clientY)) {
        e.stopPropagation();
        return;
      }
      selectedRingInstanceId = null;
      renderBracelet();
      updateReplaceHint();
      syncSizeButtons();
    });

    braceletBeadsEl.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
    });

    braceletBeadsEl.addEventListener("drop", (e) => {
      e.preventDefault();
      const instanceId = e.dataTransfer.getData("text/plain");
      if (!instanceId) return;
      
      const sourceIndex = braceletItems.findIndex(it => it.instanceId === instanceId);
      if (sourceIndex < 0) return;
      
      const beadEl = e.target.closest(".bracelet-bead");
      
      if (beadEl && beadEl.dataset.instanceId !== instanceId) {
        const targetIndex = braceletItems.findIndex(it => it.instanceId === beadEl.dataset.instanceId);
        if (targetIndex >= 0) {
          const [item] = braceletItems.splice(sourceIndex, 1);
          const insertIndex = sourceIndex < targetIndex ? targetIndex : targetIndex + 1;
          braceletItems.splice(insertIndex, 0, item);
          
          saveHistory("move");
          rearrangeBeads();
          updateStats();
          renderBracelet();
        }
      } else {
        const finalAngle = pointerToAngle(e.clientX, e.clientY);
        insertBeadAtAngle(instanceId, finalAngle);
        renderBracelet();
        updateStats();
      }
    });

    clearAllBtn.addEventListener("click", () => {
      if (braceletItems.length === 0) return;
      clearAllBeads();
    });

    undoBtn?.addEventListener("click", undo);
    redoBtn?.addEventListener("click", redo);
    
    deleteBtn?.addEventListener("click", () => {
      if (!selectedRingInstanceId) return;
      removeBeadInstance(selectedRingInstanceId);
    });

    function updateDeleteButton() {
      if (deleteBtn) {
        const hasSelection = !!selectedRingInstanceId;
        deleteBtn.disabled = !hasSelection;
        deleteBtn.classList.toggle("disabled", !hasSelection);
      }
    }

    saveBtn.addEventListener("click", () => {
      const design = {
        beads: braceletItems.map((it) => ({
          instanceId: it.instanceId,
          id: it.beadId,
          name: catalogMap[it.beadId].name,
          unitPrice: getItemPrice(it),
          material: catalogMap[it.beadId].material,
          angle: it.angle,
          size: it.size,
        })),
        count: braceletItems.length,
        totalPrice: calcTotalPrice(),
        wrist: calcWristRange(),
        savedAt: new Date().toISOString(),
      };
      console.log("Saved design:", design);
      try {
        localStorage.setItem("lacquer_bracelet_design", JSON.stringify(design));
        showToast("Design saved locally");
      } catch {
        showToast("Design logged to console (F12)");
      }
      
      // DOM截图下载功能
      captureAndDownloadBraceletImage();
    });

    // 捕获手串预览区域并下载图片
    async function captureAndDownloadBraceletImage() {
      if (braceletItems.length === 0) {
        showToast("No beads to capture");
        return;
      }

      try {
        // 获取braceletStage元素
        const element = document.getElementById('braceletStage');
        if (!element) {
          showToast("Preview area not found");
          return;
        }

        // 获取元素尺寸
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        // 使用html-to-image库捕获元素
        const dataUrl = await htmlToImage.toPng(element, {
          backgroundColor: '#f4f1ec',
          pixelRatio: 2, // 高清输出
          width: size,
          height: size,
          style: {
            transform: 'none',
            borderRadius: '0'
          }
        });

        // 转换为Blob
        const blob = await (await fetch(dataUrl)).blob();
        
        // 尝试使用File System Access API保存（仅Chrome支持）
        if ('showSaveFilePicker' in window) {
          try {
            const handle = await window.showSaveFilePicker({
              suggestedName: '手串设计.png',
              types: [{
                description: 'PNG Image',
                accept: { 'image/png': ['.png'] }
              }],
              excludeAcceptAllOption: false
            });
            
            const writable = await handle.createWritable();
            await writable.write(blob);
            await writable.close();
            
            showToast("Image saved successfully!");
            return;
          } catch (err) {
            if (err.name !== 'AbortError') {
              console.log('File save cancelled or error, using fallback download');
            }
          }
        }
        
        // 降级方案：使用传统下载方式（浏览器会弹出保存对话框）
        const link = document.createElement('a');
        link.download = '手串设计.png';
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showToast("Image downloaded: 手串设计.png");
        
      } catch (err) {
        console.error('Capture failed:', err);
        showToast("Capture failed, please try again");
      }
    }

    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");
    const zoomValue = document.getElementById("zoomValue");

    function updateZoom() {
      braceletStage.style.transform = `scale(${stageScale})`;
      zoomValue.textContent = Math.round(stageScale * 100) + "%";
    }

    zoomInBtn.addEventListener("click", () => {
      if (stageScale < 2) {
        stageScale = Math.min(2, stageScale + 0.1);
        updateZoom();
      }
    });

    zoomOutBtn.addEventListener("click", () => {
      if (stageScale > 0.5) {
        stageScale = Math.max(0.5, stageScale - 0.1);
        updateZoom();
      }
    });

    function setStartPoint(clientX, clientY) {
      const angle = pointerToAngle(clientX, clientY);
      startAngle = angle;
      hasStartPoint = true;
      
      const rad = (angle * Math.PI) / 180;
      const px = Math.sin(rad) * currentLayout.pathRadius;
      const py = -Math.cos(rad) * currentLayout.pathRadius;
      
      startMarker.style.transform = `translate(${px}px, ${py}px)`;
      startMarker.classList.add("active");
      showToast("Starting point set at angle: " + Math.round(angle) + "°");
    }

    function resetStartPoint() {
      hasStartPoint = false;
      startAngle = 0;
      startMarker.classList.remove("active");
      showToast("Starting point reset");
    }

    resetStartBtn.addEventListener("click", resetStartPoint);

    // 导出3D按钮 - 截图复制到剪贴板并打开混元3D
    const export3dBtn = document.getElementById("export3dBtn");
    export3dBtn.addEventListener("click", async () => {
      if (braceletItems.length === 0) {
        showToast("No beads to capture");
        return;
      }

      try {
        // 获取braceletStage元素
        const element = document.getElementById('braceletStage');
        if (!element) {
          showToast("Preview area not found");
          return;
        }

        // 获取元素尺寸并捕获图片
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);

        // 使用html-to-image库捕获元素
        const dataUrl = await htmlToImage.toPng(element, {
          backgroundColor: '#f4f1ec',
          pixelRatio: 2,
          width: size,
          height: size,
          style: {
            transform: 'none',
            borderRadius: '0'
          }
        });

        // 尝试复制图片到剪贴板
        const blob = await (await fetch(dataUrl)).blob();
        let clipboardSuccess = false;

        if (navigator.clipboard && navigator.clipboard.write) {
          try {
            // 创建PNG文件的ClipboardItem
            const clipboardItem = new ClipboardItem({
              'image/png': blob
            });
            await navigator.clipboard.write([clipboardItem]);
            clipboardSuccess = true;
          } catch (clipErr) {
            console.log('Clipboard write failed:', clipErr);
          }
        }

        // 弹出简化版提示框
        if (clipboardSuccess) {
          showToast("Image copied! 1. Open Hunyuan 3D, press Ctrl+V in upload box; 2. Select 500k + geometry + texture; 3. Click Generate");
        } else {
          // 复制失败，降级为下载方式
          const link = document.createElement('a');
          link.download = '手串设计.png';
          link.href = dataUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          showToast("Download image, then: 1. Open Hunyuan 3D; 2. Upload the downloaded image; 3. Select 500k + geometry + texture; 4. Click Generate");
        }

        // 自动打开混元3D「图生3D」页面
        window.open("https://3d.hunyuan.tencent.com/", "_blank");

      } catch (err) {
        console.error('Export failed:', err);
        showToast("Export failed, please try again");
      }
    });

    // ========== Add to Cart 按钮 ==========
    const addToCartBtn = document.getElementById("addToCartBtn");
    addToCartBtn.addEventListener("click", () => {
      // 读取当前总价金额
      const priceDisplay = document.getElementById("priceDisplay");
      const priceText = priceDisplay.textContent.trim();
      
      // 提取数字部分（移除$符号，只保留纯数字）
      const priceValue = priceText.replace(/^\$/, '');
      
      // 生成结算链接：商品页面 + price参数
      const checkoutUrl = `https://daqiart.org/product/diy-定制商品/?price=${encodeURIComponent(priceValue)}`;
      
      // 在新窗口打开结算链接
      window.open(checkoutUrl, '_blank');
    });

    // ========== 手串旋转功能 ==========
    let isRotating = false;
    let rotationStartAngle = 0;
    let currentRotation = 0;
    let velocity = 0;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let animationFrameId = null;
    let isDraggingBead = false; // 标记是否正在拖拽珠子，用于禁用旋转
    let rotationModeEnabled = false; // 旋转模式是否开启
    let clickCount = 0; // 点击计数器
    let lastClickTime = 0; // 上次点击时间

    const rotationContainer = document.createElement('div');
    rotationContainer.className = 'rotation-container';
    braceletStage.appendChild(rotationContainer);
    
    // 获取原始的中心标记和空提示文字（不旋转）
    const originalCenterMark = braceletStage.querySelector('.ring-center-mark');
    const emptyHintText = braceletStage.querySelector('.empty-hint-text');
    
    // 将需要旋转的元素移动到旋转容器中（排除中心标记和空提示文字）
    const childrenToRotate = [];
    braceletStage.childNodes.forEach(child => {
      if (child !== rotationContainer && 
          child !== originalCenterMark && 
          child !== emptyHintText && 
          child.nodeType === Node.ELEMENT_NODE) {
        childrenToRotate.push(child);
      }
    });
    
    childrenToRotate.forEach(child => {
      rotationContainer.appendChild(child);
    });
    
    // 确保中心标记和空提示文字在最后，且不参与旋转
    if (originalCenterMark) {
      braceletStage.appendChild(originalCenterMark);
    }
    if (emptyHintText) {
      braceletStage.appendChild(emptyHintText);
    }

    function getAngleFromCenter(clientX, clientY) {
      const rect = braceletStage.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      return Math.atan2(clientY - centerY, clientX - centerX) * (180 / Math.PI);
    }

    function startRotation(e) {
      if (e.button !== 0) return; // 只响应左键
      
      // 如果正在拖拽珠子，禁止触发旋转
      if (isDraggingBead) {
        return;
      }
      
      // 检查是否点击了珠子，如果是则不触发旋转
      const target = e.target;
      if (target.closest('.bracelet-bead')) {
        return;
      }
      
      // 双击检测（300ms内两次点击）
      const now = Date.now();
      if (now - lastClickTime < 300) {
        clickCount++;
      } else {
        clickCount = 1;
      }
      lastClickTime = now;
      
      // 连续点击2下，切换旋转模式
      if (clickCount >= 2) {
        rotationModeEnabled = !rotationModeEnabled;
        clickCount = 0;
        showToast(rotationModeEnabled ? 'Rotation mode enabled' : 'Rotation mode disabled');
        return;
      }
      
      // 如果旋转模式未开启，不触发旋转
      if (!rotationModeEnabled) {
        return;
      }
      
      isRotating = true;
      rotationStartAngle = getAngleFromCenter(e.clientX, e.clientY) - currentRotation;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      velocity = 0;
      
      // 停止惯性动画
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    }

    function updateRotation(e) {
      if (!isRotating) return;
      
      const currentAngle = getAngleFromCenter(e.clientX, e.clientY);
      let deltaAngle = currentAngle - rotationStartAngle - currentRotation;
      
      // 处理角度环绕（超过360度或低于-360度）
      if (deltaAngle > 180) deltaAngle -= 360;
      if (deltaAngle < -180) deltaAngle += 360;
      
      // 应用阻尼系数降低灵敏度
      const damping = 0.35;
      deltaAngle *= damping;
      
      currentRotation += deltaAngle;
      rotationStartAngle = currentAngle - currentRotation;
      
      // 计算速度用于惯性
      const deltaX = e.clientX - lastMouseX;
      const deltaY = e.clientY - lastMouseY;
      velocity = Math.sqrt(deltaX * deltaX + deltaY * deltaY) * Math.sign(deltaX);
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      
      applyRotation();
    }

    function endRotation() {
      if (!isRotating) return;
      isRotating = false;
      
      // 启动惯性动画
      if (Math.abs(velocity) > 0.5) {
        animateInertia();
      }
    }

    function animateInertia() {
      if (isRotating) return;
      
      const friction = 0.975; // 摩擦系数，值越大停止越慢
      const minVelocity = 0.15; // 最小速度阈值
      
      velocity *= friction;
      
      if (Math.abs(velocity) > minVelocity) {
        // 将速度转换为角度变化（灵敏度调整），系数更小使惯性更平缓
        const angleDelta = velocity * 0.15;
        currentRotation += angleDelta;
        applyRotation();
        animationFrameId = requestAnimationFrame(animateInertia);
      } else {
        velocity = 0;
        animationFrameId = null;
      }
    }

    function applyRotation() {
      rotationContainer.style.transform = `rotate(${currentRotation}deg)`;
    }

    // 添加旋转事件监听
    braceletStage.addEventListener('mousedown', startRotation);
    document.addEventListener('mousemove', updateRotation);
    document.addEventListener('mouseup', endRotation);
    document.addEventListener('mouseleave', endRotation);
    
    // 禁止双击选中文字
    braceletStage.addEventListener('dblclick', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });
    
    // 禁止拖拽选中文字
    braceletStage.addEventListener('selectstart', (e) => {
      e.preventDefault();
    });

    // 触摸支持
    braceletStage.addEventListener('touchstart', (e) => {
      // 如果正在拖拽珠子或触摸目标是珠子，禁止触发旋转
      if (isDraggingBead || e.target.closest('.bracelet-bead')) {
        return;
      }
      const touch = e.touches[0];
      startRotation({ clientX: touch.clientX, clientY: touch.clientY, button: 0 });
    });

    document.addEventListener('touchmove', (e) => {
      const touch = e.touches[0];
      updateRotation({ clientX: touch.clientX, clientY: touch.clientY });
    });

    document.addEventListener('touchend', endRotation);

    initMaterialFilter();
    renderLibrary();
    renderBracelet();
    updateStats();
    updateReplaceHint();
    syncSizeButtons();