const INITIAL_LIVES = 3;
const WINDOW_SECONDS = 25.0;
const VIRUS_PAUSE_SECONDS = 3.0;
const BEST_KEY = "organelle_rescue_best_v3_4";

const VIRUS_LINES = [
  "Again?!",
  "Ugh...",
  "Oh no!",
  "Not again...",
  "Agh, inside me!",
  "Seriously?!"
];

const ORGANELLES = [
  {
    id: "ribosome",
    code: "ORG-01",
    name: "Ribosome",
    color: "#38bdf8",
    accent: "#bae6fd",
    visualType: "dots",
    functionSummary: "Small part with no outer cover that builds proteins from basic blocks in almost all living cells.",
    clues: [
      "Has no cover around it and builds proteins from smaller blocks in almost all living cells.",
      "Floats in the cell liquid or sits on rough ER; without it, the cell cannot build proteins.",
      "Made of RNA and protein; helps make proteins in simple and complex cells."
    ],
    tags: ["No Cover", "Makes Protein", "In Most Cells"]
  },
  {
    id: "centrosome",
    code: "ORG-02",
    name: "Centrosome",
    color: "#a78bfa",
    accent: "#ddd6fe",
    visualType: "tubes",
    functionSummary: "Two small tubes at right angles with no cover that help pull chromosomes apart when a cell divides.",
    clues: [
      "Has two small tubes at right angles with no cover; helps pull chromosomes apart during cell division.",
      "Found in most animal cells and algae, but not in higher plants, fungi, or mature red blood cells.",
      "Copies itself before the cell divides and guides the division threads."
    ],
    tags: ["Two Small Tubes", "Cell Division", "Animal Cells"]
  },
  {
    id: "rough-er",
    code: "ORG-03",
    name: "Rough Endoplasmic Reticulum",
    color: "#f472b6",
    accent: "#fbcfe8",
    visualType: "folded",
    functionSummary: "Folded tubes covered with tiny dots (ribosomes) that help make and pack proteins for the cell.",
    clues: [
      "Folded tubes covered with tiny dots; helps make and pack proteins that leave or stay on the cell.",
      "Has a bumpy surface because of tiny protein-making dots attached to it.",
      "Connects near the nucleus and helps prepare proteins and support cell shape."
    ],
    tags: ["Bumpy Tubes", "Makes Proteins", "Cell Support"]
  },
  {
    id: "smooth-er",
    code: "ORG-04",
    name: "Smooth Endoplasmic Reticulum",
    color: "#2dd4bf",
    accent: "#99f6e4",
    visualType: "smooth",
    functionSummary: "Smooth tubes with no dots that make fats/hormones, clean out harmful drugs, and store calcium.",
    clues: [
      "Smooth tubes with no dots on them; makes fats and hormones and cleans out harmful substances.",
      "Helps the body clear out poisons or drugs and stores calcium for muscle moves.",
      "No protein dots here—focused on fats, hormones, cleanup, and calcium."
    ],
    tags: ["Smooth Tubes", "Fats & Cleanup", "Stores Calcium"]
  },
  {
    id: "golgi",
    code: "ORG-05",
    name: "Golgi Apparatus",
    color: "#fb923c",
    accent: "#fed7aa",
    visualType: "stack",
    functionSummary: "Stack of flat bags that sorts, packs, and ships cell materials and helps build lysosomes or cell walls.",
    clues: [
      "Looks like a stack of flat bags; sorts, packs, and ships materials inside or outside the cell.",
      "Very busy in cells that release liquids or hormones, like sweat or gland cells.",
      "Helps make lysosomes and vacuoles and helps build the new wall when plant cells split."
    ],
    tags: ["Flat Bags", "Packs & Ships", "Glands & Plants"]
  },
  {
    id: "lysosome",
    code: "ORG-06",
    name: "Lysosome",
    color: "#ef4444",
    accent: "#fecaca",
    visualType: "sac",
    functionSummary: "Tiny cleanup bag filled with strong enzymes that break down waste, food, or worn-out cell parts.",
    clues: [
      "Works like the cell's cleanup bag; uses strong enzymes to break down waste and worn-out parts.",
      "Found in animal cells, not in higher plants or fungi; if it bursts, it digests the cell itself.",
      "Gets its cleaning enzymes from the cell's protein makers and packing bags."
    ],
    tags: ["Cleanup Bag", "Breaks Down Waste", "Animal Cells"]
  },
  {
    id: "peroxisome",
    code: "ORG-07",
    name: "Peroxisome",
    color: "#818cf8",
    accent: "#c7d2fe",
    visualType: "sac",
    functionSummary: "Small single-layer bag (common in liver and kidney) that breaks down harmful peroxide and fats without making energy (ATP).",
    clues: [
      "Small bag with one layer that breaks down harmful hydrogen peroxide into safe water and oxygen.",
      "Common in liver and kidney cells; breaks down long fats without making cell energy (ATP).",
      "Uses oxygen to break down fats and clean up peroxide, but does not produce ATP."
    ],
    tags: ["Cleans Peroxide", "Breaks Down Fats", "No ATP Energy"]
  },
  {
    id: "vacuole",
    code: "ORG-08",
    name: "Vacuole",
    color: "#38bdf8",
    accent: "#e0f2fe",
    visualType: "sac",
    functionSummary: "Storage sac that is very large in older plant cells, small in animal cells, and pumps out extra water in some tiny organisms.",
    clues: [
      "Becomes one big storage sac in older plant cells, while staying small and numerous in animal cells.",
      "Stores water, waste, acids, and color in plants; pumps out extra water in tiny pond organisms.",
      "Can hold food or waste and helps keep plant cells firm with water."
    ],
    tags: ["Storage Sac", "Big in Plants", "Holds Water & Waste"]
  },
  {
    id: "mitochondria",
    code: "ORG-09",
    name: "Mitochondria",
    color: "#f97316",
    accent: "#ffedd5",
    visualType: "mito",
    functionSummary: "The cell's energy maker that uses oxygen to make ATP, has folded inner layers, and comes from the mother in humans.",
    clues: [
      "Makes most of the cell's energy (ATP) using oxygen; has a folded inner layer inside.",
      "Has its own small circle of DNA and is passed down from the mother in humans.",
      "Powers active cells, though mature human red blood cells do not have it."
    ],
    tags: ["Makes Energy (ATP)", "Folded Inside", "From Mother"]
  },
  {
    id: "chloroplast",
    code: "ORG-10",
    name: "Chloroplast",
    color: "#22c55e",
    accent: "#bbf7d0",
    visualType: "chloro",
    functionSummary: "Green part in plants and algae (not animals or fungi) that uses sunlight to make food and oxygen.",
    clues: [
      "Found in plants and algae, not animals or fungi; uses green pigment and sunlight to make food and oxygen.",
      "Has green stacks inside and liquid around them; can change into a colored part as fruit ripens.",
      "Turns light into sugar for the plant; turns a green tomato red as it changes."
    ],
    tags: ["Uses Sunlight", "Makes Food & O2", "Plants & Algae"]
  },
  {
    id: "chromoplast",
    code: "ORG-11",
    name: "Chromoplast",
    color: "#facc15",
    accent: "#fef08a",
    visualType: "sac",
    functionSummary: "Colored part in plants and algae (orange, yellow, red) that helps attract animals for pollination and seed spread.",
    clues: [
      "Gives plants and algae bright orange, yellow, or red colors instead of green.",
      "Helps flowers attract helpers for pollination and helps fruits spread seeds.",
      "Not in animals or fungi; green chloroplasts can turn into this when fruit ripens."
    ],
    tags: ["Orange / Red / Yellow", "Attracts Helpers", "Plants & Algae"]
  },
  {
    id: "leucoplast",
    code: "ORG-12",
    name: "Leucoplast",
    color: "#e2e8f0",
    accent: "#f8fafc",
    visualType: "dots",
    functionSummary: "Colorless part in dark plant areas like roots, seeds, and potatoes that stores starch, oil, or protein.",
    clues: [
      "Colorless part found in plant parts without sunlight, such as roots, seeds, and tubers.",
      "Stores food reserves like starch, fats, and proteins for the plant.",
      "Found in plants and algae, not animals or fungi; works as a quiet food store."
    ],
    tags: ["Colorless", "Stores Starch & Oil", "Roots & Seeds"]
  }
];

const state = {
  mode: "menu", // "menu" | "briefing" | "playing" | "virus_pause" | "dead"
  lives: INITIAL_LIVES,
  score: 0,
  saved: 0,
  best: Number(localStorage.getItem(BEST_KEY) || 0),
  target: null,
  clueIndex: 0,
  timeLeft: WINDOW_SECONDS,
  pauseLeft: 0,
  heroSpeech: "",
  speechLineIndex: 0,
  startAfterBriefing: true,
  lastFrameMs: null,
  rafId: null,
  soundOn: true,
  audioCtx: null,
  heroMood: "idle",
  heroAnimUntilMs: 0,
  cloudOffset: 0
};

const el = {
  lives: document.getElementById("lives-display"),
  score: document.getElementById("score-display"),
  saved: document.getElementById("saved-display"),
  best: document.getElementById("best-display"),
  menuOpenBtn: document.getElementById("menu-open-btn"),
  soundBtn: document.getElementById("sound-btn"),
  startMenuModal: document.getElementById("start-menu-modal"),
  menuStartBtn: document.getElementById("menu-start-btn"),
  menuDirectBtn: document.getElementById("menu-direct-btn"),
  menuBriefingOnlyBtn: document.getElementById("menu-briefing-only-btn"),
  briefingModal: document.getElementById("briefing-modal"),
  skipBriefingBtn: document.getElementById("skip-briefing-btn"),
  briefingContinueBtn: document.getElementById("briefing-continue-btn"),
  startBtn: document.getElementById("start-btn"),
  briefingBtn: document.getElementById("briefing-btn"),
  alertTitle: document.getElementById("alert-title"),
  timerText: document.getElementById("timer-text"),
  timerBar: document.getElementById("timer-bar"),
  clueText: document.getElementById("clue-text"),
  clueTags: document.getElementById("clue-tags"),
  feedback: document.getElementById("feedback-banner"),
  cellStatus: document.getElementById("cell-status"),
  pocketGrid: document.getElementById("pocket-grid"),
  modal: document.getElementById("gameover-modal"),
  gameoverReason: document.getElementById("gameover-reason"),
  diagTarget: document.getElementById("diag-target"),
  diagChoice: document.getElementById("diag-choice"),
  diagExplanation: document.getElementById("diag-explanation"),
  finalScore: document.getElementById("final-score"),
  finalSaved: document.getElementById("final-saved"),
  finalBest: document.getElementById("final-best"),
  modalRetryBtn: document.getElementById("modal-retry-btn"),
  modalMenuBtn: document.getElementById("modal-menu-btn"),
  canvas: document.getElementById("scene-canvas")
};

const ctx = el.canvas ? el.canvas.getContext("2d") : null;

const BASE_BUILDINGS = [
  { xRatio: 0.02, w: 68, h: 96, shade: "#6b9ec2" },
  { xRatio: 0.09, w: 54, h: 132, shade: "#5e91b6" },
  { xRatio: 0.15, w: 80, h: 88, shade: "#74a6c9" },
  { xRatio: 0.23, w: 62, h: 118, shade: "#5a8db2" },
  { xRatio: 0.30, w: 88, h: 146, shade: "#689bc0" },
  { xRatio: 0.39, w: 58, h: 102, shade: "#77a8cb" },
  { xRatio: 0.46, w: 76, h: 126, shade: "#5c8fb4" },
  { xRatio: 0.54, w: 66, h: 94, shade: "#6fa2c5" },
  { xRatio: 0.62, w: 84, h: 136, shade: "#588ab0" },
  { xRatio: 0.71, w: 62, h: 110, shade: "#73a5c8" },
  { xRatio: 0.78, w: 78, h: 128, shade: "#6395b9" },
  { xRatio: 0.86, w: 68, h: 100, shade: "#6d9fc3" },
  { xRatio: 0.93, w: 76, h: 118, shade: "#5d90b5" }
];

const CHAR_SPRITE = [
  "....BBBBBBBB....",
  "...BBBBBBBBBB...",
  "..BBBBBBBBBBBB..",
  "..BBBBBBBBBBBB..",
  "..BBSSSSSSSSBB..",
  "..SSSSSSSSSSSS..",
  "..SSPPSSSSPPSS..",
  "..SSPPSSSSPPSS..",
  "..SPSSSSSSSSPS..",
  "..SSSSSSSSSSSS..",
  "...SSSSSSSSSS...",
  "....NNNNNNNN....",
  "...LLLLLLLLLL...",
  "..LLCCCCCCCCLL..",
  "..L.CCCCCCCC.L..",
  "..L.CCCCCCCC.L..",
  "....CCCCCCCC....",
  "....TT....TT....",
  "....TT....TT....",
  "....TT....TT....",
  "....PP....PP....",
  "....PP....PP....",
  "....PP....PP....",
  "....KK....KK...."
];

const SPRITE_COLORS = {
  K: "#16131c",
  B: "#5a3826",
  S: "#f7c6a8",
  P: "#f29d9d",
  N: "#3b2318",
  L: "#dce3ec",
  C: "#6e5c55",
  T: "#594b45"
};

function resizeCanvas() {
  if (!el.canvas) return;
  el.canvas.width = window.innerWidth;
  el.canvas.height = window.innerHeight;
}

function setHeroMood(mood, durationMs = 900) {
  state.heroMood = mood;
  state.heroAnimUntilMs = performance.now() + durationMs;
}

function drawCloud(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#e8f3fa";
  ctx.beginPath();
  ctx.arc(0, 12, 20, 0, Math.PI * 2);
  ctx.arc(22, 6, 24, 0, Math.PI * 2);
  ctx.arc(48, 12, 18, 0, Math.PI * 2);
  ctx.roundRect(-8, 10, 68, 20, 9);
  ctx.fill();
  ctx.restore();
}

function drawSpeechBubble(x, y, text) {
  if (!text) return;
  ctx.save();
  ctx.font = "bold 13px ui-sans-serif, system-ui, sans-serif";
  const padX = 12;
  const textW = ctx.measureText(text).width;
  const boxW = Math.max(72, textW + padX * 2);
  const boxH = 30;
  const bx = Math.round(x - boxW / 2);
  const by = Math.round(y - boxH - 12);

  ctx.fillStyle = "rgba(15, 20, 25, 0.92)";
  ctx.strokeStyle = "#f87171";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(bx, by, boxW, boxH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(15, 20, 25, 0.92)";
  ctx.beginPath();
  ctx.moveTo(x - 6, by + boxH);
  ctx.lineTo(x + 6, by + boxH);
  ctx.lineTo(x, by + boxH + 7);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fef2f2";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, by + boxH / 2 + 0.5);
  ctx.restore();
}

function drawPixelCharacter(centerX, groundY, nowMs) {
  if (state.heroAnimUntilMs && nowMs > state.heroAnimUntilMs) {
    state.heroMood = "idle";
    state.heroAnimUntilMs = 0;
  }

  let jumpOffset = 0;
  let shakeOffset = 0;

  if (state.mode === "virus_pause") {
    shakeOffset = Math.sin(nowMs * 0.055) * 5;
    jumpOffset = -Math.abs(Math.sin(nowMs * 0.012)) * 6;
  } else if (state.heroMood === "happy") {
    jumpOffset = -Math.abs(Math.sin(nowMs * 0.018)) * 22;
  } else if (state.heroMood === "hurt") {
    shakeOffset = Math.sin(nowMs * 0.06) * 8;
  } else {
    jumpOffset = -Math.abs(Math.sin(nowMs * 0.004)) * 3;
  }

  const px = Math.max(5, Math.min(7, Math.round(window.innerWidth / 220)));
  const rows = CHAR_SPRITE.length;
  const cols = CHAR_SPRITE[0].length;
  const spriteW = cols * px;
  const spriteH = rows * px;
  const startX = Math.round(centerX - spriteW / 2 + shakeOffset);
  const startY = Math.round(groundY - spriteH + jumpOffset);

  ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
  ctx.beginPath();
  ctx.ellipse(centerX + shakeOffset, groundY + 2, spriteW * 0.45, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = CHAR_SPRITE[r][c];
      const color = SPRITE_COLORS[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(startX + c * px, startY + r * px, px, px);
    }
  }

  if (state.mode === "virus_pause" && state.heroSpeech) {
    drawSpeechBubble(centerX + shakeOffset, startY, state.heroSpeech);
  }
}

function drawOrganelleVisual(org, x, y, nowMs) {
  const bob = Math.sin(nowMs * 0.005) * 5;
  ctx.save();
  ctx.translate(x, y + bob);

  ctx.fillStyle = "rgba(15, 20, 25, 0.78)";
  ctx.strokeStyle = org.color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-46, -42, 92, 84, 14);
  ctx.fill();
  ctx.stroke();

  if (org.visualType === "mito") {
    ctx.fillStyle = org.color;
    ctx.beginPath();
    ctx.ellipse(0, -4, 28, 16, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = org.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-16, -4);
    ctx.lineTo(-8, -11);
    ctx.lineTo(0, 2);
    ctx.lineTo(8, -10);
    ctx.lineTo(16, -3);
    ctx.stroke();
  } else if (org.visualType === "chloro") {
    ctx.fillStyle = org.color;
    ctx.beginPath();
    ctx.ellipse(0, -4, 28, 16, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = org.accent;
    ctx.beginPath();
    ctx.arc(-8, -4, 5, 0, Math.PI * 2);
    ctx.arc(5, -6, 5, 0, Math.PI * 2);
    ctx.arc(12, 2, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (org.visualType === "tubes") {
    ctx.fillStyle = org.color;
    ctx.fillRect(-18, -14, 10, 22);
    ctx.fillRect(-2, -6, 22, 10);
    ctx.fillStyle = org.accent;
    ctx.fillRect(-16, -12, 6, 4);
    ctx.fillRect(12, -4, 4, 6);
  } else if (org.visualType === "folded" || org.visualType === "smooth") {
    ctx.strokeStyle = org.color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-22, -12);
    ctx.lineTo(18, -12);
    ctx.lineTo(-16, 0);
    ctx.lineTo(20, 0);
    ctx.lineTo(-14, 12);
    ctx.stroke();
    if (org.visualType === "folded") {
      ctx.fillStyle = org.accent;
      [[-10, -14], [4, -14], [-6, -2], [8, -2], [-2, 10]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(dx, dy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  } else if (org.visualType === "stack") {
    ctx.fillStyle = org.color;
    [-12, -2, 8].forEach((sy, i) => {
      ctx.beginPath();
      ctx.roundRect(-22 + i * 2, sy, 44 - i * 4, 7, 3);
      ctx.fill();
    });
  } else if (org.visualType === "dots") {
    ctx.fillStyle = org.color;
    [[-14, -10], [4, -12], [16, -4], [-4, 2], [-16, 8], [10, 10]].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  } else {
    ctx.fillStyle = org.color;
    ctx.beginPath();
    ctx.arc(0, -4, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = org.accent;
    ctx.beginPath();
    ctx.arc(-6, -9, 5, 0, Math.PI * 2);
    ctx.arc(7, 2, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#94a3b8";
  ctx.font = "bold 9.5px ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.fillText("BIO-SCAN", 0, 31);

  ctx.restore();
}

function drawVirusVisual(x, y, nowMs, scale = 1) {
  const pulse = scale * (1 + Math.sin(nowMs * 0.012) * 0.08);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);

  ctx.strokeStyle = "#ef4444";
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + nowMs * 0.001;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * 18, Math.sin(ang) * 18);
    ctx.lineTo(Math.cos(ang) * 28, Math.sin(ang) * 28);
    ctx.stroke();
    ctx.fillStyle = "#fca5a5";
    ctx.beginPath();
    ctx.arc(Math.cos(ang) * 29, Math.sin(ang) * 29, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#dc2626";
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(-6, -2, 4, 0, Math.PI * 2);
  ctx.arc(6, -2, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#111827";
  ctx.beginPath();
  ctx.arc(-5, -2, 2, 0, Math.PI * 2);
  ctx.arc(7, -2, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function renderScene(nowMs) {
  if (!ctx || !el.canvas) return;
  const w = el.canvas.width;
  const h = el.canvas.height;
  const groundTopY = Math.round(h * 0.36);
  const grassH = 16;
  const brickY = groundTopY + grassH;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, groundTopY);
  skyGrad.addColorStop(0, "#8fd3ef");
  skyGrad.addColorStop(1, "#cbeaf7");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, groundTopY);

  state.cloudOffset = (nowMs * 0.018) % (w + 200);
  const baseClouds = [
    { xRatio: 0.07, y: 64, s: 1.05 },
    { xRatio: 0.30, y: 84, s: 0.9 },
    { xRatio: 0.56, y: 58, s: 1.15 },
    { xRatio: 0.80, y: 78, s: 0.95 }
  ];
  baseClouds.forEach((cl) => {
    const startX = cl.xRatio * w;
    const cx = ((startX + state.cloudOffset) % (w + 180)) - 90;
    drawCloud(cx, cl.y, cl.s);
  });

  BASE_BUILDINGS.forEach((b, idx) => {
    const bx = Math.round(b.xRatio * w);
    const by = groundTopY - b.h;
    ctx.fillStyle = b.shade;
    ctx.fillRect(bx, by, b.w, b.h);

    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    for (let wy = by + 10; wy < groundTopY - 12; wy += 16) {
      for (let wx = bx + 10; wx < bx + b.w - 10; wx += 14) {
        if ((wx + wy + idx) % 3 !== 0) {
          ctx.fillRect(wx, wy, 6, 8);
        }
      }
    }
  });

  ctx.fillStyle = "#56b847";
  ctx.fillRect(0, groundTopY, w, grassH);
  ctx.fillStyle = "#3c8f32";
  for (let gx = 0; gx < w; gx += 12) {
    ctx.fillRect(gx, groundTopY + grassH - 4, 8, 4);
  }

  ctx.fillStyle = "#a85a3a";
  ctx.fillRect(0, brickY, w, h - brickY);
  const brickW = 54;
  const brickH = 22;
  ctx.strokeStyle = "#6e351e";
  ctx.lineWidth = 2;
  for (let row = 0; row * brickH < h - brickY + brickH; row++) {
    const ry = brickY + row * brickH;
    const offset = row % 2 === 1 ? brickW / 2 : 0;
    for (let bx = -offset; bx < w + brickW; bx += brickW) {
      ctx.strokeRect(bx, ry, brickW, brickH);
    }
  }

  const activeOrg = state.target || ORGANELLES[0];
  const charX = w / 2;
  const charChestY = groundTopY - 56;
  const rightStartX = Math.min(w - 85, w * 0.78);
  const rightStartY = groundTopY - 56;

  drawOrganelleVisual(activeOrg, Math.max(85, w * 0.22), groundTopY - 56, nowMs);

  let virusX = rightStartX;
  let virusY = rightStartY;
  let virusScale = 1;

  if (state.mode === "virus_pause") {
    const elapsed = Math.max(0, VIRUS_PAUSE_SECONDS - state.pauseLeft);
    const travelT = Math.min(1, elapsed / 0.65);
    const ease = 1 - Math.pow(1 - travelT, 3);
    virusX = rightStartX + (charX - rightStartX) * ease;
    virusY = rightStartY + (charChestY - rightStartY) * ease;
    virusScale = 1 - ease * 0.35;
  }

  drawVirusVisual(virusX, virusY, nowMs, virusScale);
  drawPixelCharacter(charX, groundTopY, nowMs);
}

function playTone(freq, durationSec, type = "sine", gainVal = 0.06) {
  if (!state.soundOn) return;
  try {
    if (!state.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      state.audioCtx = new AudioContextClass();
    }
    if (state.audioCtx.state === "suspended") {
      state.audioCtx.resume();
    }
    const osc = state.audioCtx.createOscillator();
    const gain = state.audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(gainVal, state.audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, state.audioCtx.currentTime + durationSec);
    osc.connect(gain);
    gain.connect(state.audioCtx.destination);
    osc.start();
    osc.stop(state.audioCtx.currentTime + durationSec);
  } catch (_) {}
}

function renderStaticStructures() {
  el.pocketGrid.innerHTML = ORGANELLES.map((org) => `
    <button class="pocket-card" type="button" data-pick-id="${org.id}" disabled>
      <span class="pocket-code">${org.code}</span>
      <span class="pocket-name">${org.name}</span>
    </button>
  `).join("");

  el.pocketGrid.querySelectorAll(".pocket-card").forEach((btn) => {
    btn.addEventListener("click", () => handleSelection(btn.dataset.pickId));
  });
}

function syncHud() {
  el.lives.textContent = String(state.lives);
  if (state.lives <= 0) {
    el.lives.className = "hud-value is-dead";
  } else if (state.lives === 1) {
    el.lives.className = "hud-value is-warn";
  } else {
    el.lives.className = "hud-value is-ok";
  }
  el.score.textContent = String(state.score);
  el.saved.textContent = String(state.saved);
  el.best.textContent = String(state.best);
}

function setPocketDisabled(disabled) {
  el.pocketGrid.querySelectorAll(".pocket-card").forEach((btn) => {
    btn.disabled = disabled;
  });
}

function clearChoiceHighlights() {
  el.pocketGrid.querySelectorAll(".pocket-card").forEach((card) => {
    card.classList.remove("is-targeted", "is-restored");
  });
}

function highlightChoice(cardId, mode) {
  clearChoiceHighlights();
  if (!cardId || !mode) return;
  const card = el.pocketGrid.querySelector(`.pocket-card[data-pick-id="${cardId}"]`);
  if (card) {
    card.classList.add(mode);
  }
}

function showFeedback(text, kind) {
  el.feedback.hidden = false;
  el.feedback.textContent = text;
  el.feedback.className = `feedback-banner ${kind === "ok" ? "is-ok" : "is-bad"}`;
}

function clearFeedback() {
  el.feedback.hidden = true;
  el.feedback.textContent = "";
  el.feedback.className = "feedback-banner";
}

function openStartMenu() {
  state.mode = "menu";
  setPocketDisabled(true);
  el.briefingModal.hidden = true;
  el.modal.hidden = true;
  el.startMenuModal.hidden = false;
  el.cellStatus.textContent = "MENU";
  el.cellStatus.className = "status-pill";
  syncHud();
}

function openBriefing(autoPlayAfter = true) {
  state.mode = "briefing";
  state.startAfterBriefing = autoPlayAfter;
  setPocketDisabled(true);
  el.startMenuModal.hidden = true;
  el.modal.hidden = true;
  el.briefingModal.hidden = false;
  el.skipBriefingBtn.textContent = autoPlayAfter ? "Skip & Play →" : "Close";
  el.briefingContinueBtn.textContent = autoPlayAfter ? "Start Game Now" : "Back to Menu";
}

function finishBriefing() {
  el.briefingModal.hidden = true;
  if (state.startAfterBriefing) {
    startNewRun();
  } else {
    openStartMenu();
  }
}

function pickNextTarget() {
  clearChoiceHighlights();
  state.mode = "playing";
  const candidates = state.target
    ? ORGANELLES.filter((o) => o.id !== state.target.id)
    : ORGANELLES;
  const next = candidates[Math.floor(Math.random() * candidates.length)];
  state.target = next;
  state.clueIndex = Math.floor(Math.random() * next.clues.length);
  state.timeLeft = WINDOW_SECONDS;
  state.lastFrameMs = performance.now();

  el.alertTitle.textContent = `Virus took an organelle — pick spare in ${WINDOW_SECONDS.toFixed(0)}s!`;
  el.clueText.textContent = next.clues[state.clueIndex];
  el.clueTags.innerHTML = next.tags.map((t) => `<span class="tag">${t}</span>`).join("");

  el.cellStatus.textContent = "25.0s VIRUS WINDOW";
  el.cellStatus.className = "status-pill is-alert";
  setPocketDisabled(false);
  updateTimerVisual();
  playTone(560, 0.08, "triangle", 0.045);
}

function enterVirusPause(savedOrganelleName, points) {
  state.mode = "virus_pause";
  state.pauseLeft = VIRUS_PAUSE_SECONDS;
  state.heroSpeech = VIRUS_LINES[state.speechLineIndex % VIRUS_LINES.length];
  state.speechLineIndex += 1;
  state.lastFrameMs = performance.now();

  setPocketDisabled(true);
  el.alertTitle.textContent = `Virus entered the character! ("${state.heroSpeech}")`;
  el.cellStatus.textContent = "3.0s VIRUS ENTRY";
  el.cellStatus.className = "status-pill is-pause";
  showFeedback(
    `Saved ${savedOrganelleName} (+${points} pts). Virus inside for 3.0s: "${state.heroSpeech}"`,
    "ok"
  );
  updateTimerVisual();
}

function updateTimerVisual() {
  if (state.mode === "virus_pause") {
    const pct = Math.max(0, (state.pauseLeft / VIRUS_PAUSE_SECONDS) * 100);
    el.timerText.textContent = `${Math.max(0, state.pauseLeft).toFixed(1)}s`;
    el.timerBar.style.width = `${pct}%`;
    el.timerText.className = "timer-num is-pause";
    el.timerBar.className = "progress-fill is-pause";
    return;
  }

  const pct = Math.max(0, (state.timeLeft / WINDOW_SECONDS) * 100);
  el.timerText.textContent = `${Math.max(0, state.timeLeft).toFixed(1)}s`;
  el.timerBar.style.width = `${pct}%`;

  const isDanger = state.timeLeft <= 6.0;
  const isWarn = !isDanger && state.timeLeft <= 12.5;

  el.timerText.className = `timer-num ${isDanger ? "is-danger" : isWarn ? "is-warn" : ""}`;
  el.timerBar.className = `progress-fill ${isDanger ? "is-danger" : isWarn ? "is-warn" : ""}`;
}

function die(reasonTitle, choiceLabel) {
  state.mode = "dead";
  state.lives = 0;
  setHeroMood("hurt", 1300);
  setPocketDisabled(true);

  if (state.target) {
    highlightChoice(state.target.id, "is-targeted");
  }

  el.cellStatus.textContent = "FLATLINE";
  el.cellStatus.className = "status-pill is-alert";

  if (state.score > state.best) {
    state.best = state.score;
    localStorage.setItem(BEST_KEY, String(state.best));
  }
  syncHud();

  playTone(160, 0.38, "sawtooth", 0.075);

  const targetObj = state.target || ORGANELLES[0];
  el.gameoverReason.textContent = reasonTitle;
  el.diagTarget.textContent = targetObj.name;
  el.diagChoice.textContent = choiceLabel;
  el.diagExplanation.textContent = `${targetObj.name}: ${targetObj.functionSummary}`;
  el.finalScore.textContent = String(state.score);
  el.finalSaved.textContent = String(state.saved);
  el.finalBest.textContent = String(state.best);
  el.modal.hidden = false;
}

function loseLifeOrDie(reasonTitle, choiceLabel) {
  state.lives -= 1;
  setHeroMood("hurt", 900);
  syncHud();

  if (state.lives <= 0) {
    die(reasonTitle, choiceLabel);
    return;
  }

  playTone(220, 0.2, "sawtooth", 0.06);
  showFeedback(`${reasonTitle} (-1 life, ${state.lives} left)`, "bad");
  pickNextTarget();
}

function handleSelection(pickedId) {
  if (state.mode !== "playing" || !state.target) return;

  const pickedObj = ORGANELLES.find((o) => o.id === pickedId);
  const pickedName = pickedObj ? pickedObj.name : "Unknown";

  if (pickedId === state.target.id) {
    const speedBonus = Math.round(state.timeLeft * 4);
    const points = 100 + speedBonus;
    state.score += points;
    state.saved += 1;
    setHeroMood("happy", 900);

    if (state.score > state.best) {
      state.best = state.score;
      localStorage.setItem(BEST_KEY, String(state.best));
    }

    syncHud();
    highlightChoice(state.target.id, "is-restored");
    playTone(780, 0.12, "sine", 0.06);
    enterVirusPause(state.target.name, points);
  } else {
    loseLifeOrDie(
      `Wrong spare organelle (${pickedName})! Target was ${state.target.name}.`,
      pickedName
    );
  }
}

function loop(nowMs) {
  if (state.mode === "playing") {
    if (state.lastFrameMs !== null) {
      const dt = (nowMs - state.lastFrameMs) / 1000;
      state.timeLeft -= dt;
    }
    state.lastFrameMs = nowMs;
    updateTimerVisual();

    if (state.timeLeft <= 0) {
      loseLifeOrDie(
        `25.0s ran out before ${state.target.name} was replaced.`,
        "No Pick (Time Up)"
      );
    }
  } else if (state.mode === "virus_pause") {
    if (state.lastFrameMs !== null) {
      const dt = (nowMs - state.lastFrameMs) / 1000;
      state.pauseLeft -= dt;
    }
    state.lastFrameMs = nowMs;
    updateTimerVisual();

    if (state.pauseLeft <= 0) {
      pickNextTarget();
    }
  } else {
    state.lastFrameMs = nowMs;
  }

  renderScene(nowMs);
  state.rafId = requestAnimationFrame(loop);
}

function startNewRun() {
  state.mode = "playing";
  state.lives = INITIAL_LIVES;
  state.score = 0;
  state.saved = 0;
  state.speechLineIndex = 0;
  state.heroSpeech = "";
  state.target = null;
  state.heroMood = "idle";
  state.heroAnimUntilMs = 0;
  state.lastFrameMs = performance.now();

  clearChoiceHighlights();

  el.startMenuModal.hidden = true;
  el.briefingModal.hidden = true;
  el.modal.hidden = true;
  clearFeedback();
  syncHud();
  pickNextTarget();
}

window.addEventListener("resize", resizeCanvas);

el.soundBtn.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  el.soundBtn.textContent = `Sound: ${state.soundOn ? "ON" : "OFF"}`;
});

el.menuOpenBtn.addEventListener("click", openStartMenu);
el.menuStartBtn.addEventListener("click", () => openBriefing(true));
el.menuDirectBtn.addEventListener("click", startNewRun);
el.menuBriefingOnlyBtn.addEventListener("click", () => openBriefing(false));

el.skipBriefingBtn.addEventListener("click", finishBriefing);
el.briefingContinueBtn.addEventListener("click", finishBriefing);
el.startBtn.addEventListener("click", () => openBriefing(true));
el.briefingBtn.addEventListener("click", () => openBriefing(false));

el.modalRetryBtn.addEventListener("click", startNewRun);
el.modalMenuBtn.addEventListener("click", openStartMenu);

resizeCanvas();
renderStaticStructures();
syncHud();
updateTimerVisual();
openStartMenu();
renderScene(performance.now());
state.rafId = requestAnimationFrame(loop);