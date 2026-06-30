/* ============================================================
   LÓGICA DA EXPERIÊNCIA
   O que você normalmente quer trocar está no bloco CONFIG.
   ============================================================ */

const CONFIG = {

  /* ---------- NOME DELA ---------- */
  name: "Lídia",                 // <<< troque pelo nome dela

  /* ---------- TEXTOS ----------
     Português com acentuação correta. Para destacar a palavra
     Family no meio de uma frase, use <span class="seal">Family</span>. */

  introEyebrow: "Você encontrou",
  introTitle:   "Faltava esta parte da surpresa",
  introHint:    "toque na luz",

  // Etapa 3: por que o presente foi escolhido (uma frase por linha)
  block1: [
    "Escolhi para você um berloque de prata.",
    "No centro dele há uma árvore, e na borda de baixo está gravada a palavra <span class=\"seal\">Family</span>.",
    "Uma árvore começa pequena, cria raiz e cresce sem pressa, firme no próprio tempo.",
    "Foi nisso que pensei quando vi este presente e lembrei de você."
  ],

  moreLabel: "continuar",

  // Etapa 6: o segundo bloco, mais íntimo
  block2: [
    "Hoje você faz dezoito anos.",
    "Quis te dar algo pequeno e verdadeiro, que durasse e tivesse um sentido.",
    "Para que num dia comum você olhe para ele e lembre que foi escolhido com carinho."
  ],

  // Etapa 7: o fecho
  closingLine: "Feliz aniversário",
  signature:   "com carinho, hoje e nos dias comuns",   // deixe "" para ocultar

  /* ---------- TEMPOS (em milissegundos) ---------- */
  timing: {
    ringDraw:      1400,  // desenho do aro
    treeDraw:      2600,  // desenho da árvore
    afterTree:      700,  // pausa antes de revelar o texto
    lineStagger:   1500,  // intervalo entre as frases
    moreDelay:      800,  // pausa antes do botão continuar
    block2Stagger: 1600,  // intervalo entre as frases do 2º bloco
    closingDelay:  1100   // pausa antes do fecho
  }
};

/* ============================================================
   Daqui para baixo normalmente não é preciso editar.
   ============================================================ */

const $ = (s, c = document) => c.querySelector(s);
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? Math.min(ms, 120) : ms));

/* preenche os textos simples a partir do CONFIG */
document.querySelectorAll("[data-cfg]").forEach((el) => {
  const v = CONFIG[el.dataset.cfg];
  if (v === undefined || v === "") {
    if (el.dataset.cfg === "signature") el.remove();
    return;
  }
  el.innerHTML = v;
});

/* elementos */
const stage  = $("#stage");
const charm  = $("#charm");
const seed   = $("#seed");
const invite = $("#invite");
const copy   = $("#copy");
const block1 = $("#block1");
const moreBtn= $("#more");
const block2 = $("#block2");
const closing= $("#closing");
const fam    = $(".fam");

let started = false;

/* prepara o desenho dos traços (aro + árvore) */
function prepareStrokes() {
  const strokes = document.querySelectorAll(".c-ring, .t-root, .t-trunk, .t-branch");
  const order = ["c-ring", "t-root", "t-trunk", "t-branch"];
  const items = [];
  strokes.forEach((el) => {
    const len = el.getTotalLength();
    el.style.strokeDasharray = len;
    el.style.strokeDashoffset = len;
    items.push({ el, group: order.findIndex((c) => el.classList.contains(c)) });
  });
  items.sort((a, b) => a.group - b.group);
  return { items, beads: document.querySelectorAll(".tree-beads circle") };
}

function drawCharm({ items, beads }) {
  const ringDur = reduce ? 1 : CONFIG.timing.ringDraw;
  const treeDur = reduce ? 1 : CONFIG.timing.treeDraw;

  items.forEach(({ el, group }) => {
    // grupo 0 = aro; grupos 1..3 = árvore, desenhados em sequência
    const isRing = group === 0;
    const dur = isRing ? ringDur : treeDur / 3;
    const delay = isRing ? 0 : ringDur * 0.5 + (group - 1) * (treeDur / 3) * 0.7;
    el.style.transition = `stroke-dashoffset ${dur}ms cubic-bezier(.5,.1,.2,1) ${delay}ms`;
    requestAnimationFrame(() => { el.style.strokeDashoffset = "0"; });
  });

  // contas da copa acendem ao final do desenho da árvore
  const beadsStart = (reduce ? 0 : CONFIG.timing.ringDraw + CONFIG.timing.treeDraw * 0.7);
  beads.forEach((b, i) => {
    setTimeout(() => {
      b.style.transition = "opacity 700ms ease, transform 800ms cubic-bezier(.34,1.56,.64,1)";
      b.style.opacity = "1";
      b.style.transform = "scale(1)";
    }, beadsStart + i * 60);
  });

  // a palavra FAMILY surge por último
  setTimeout(() => fam.classList.add("is-on"),
             (reduce ? 0 : CONFIG.timing.ringDraw + CONFIG.timing.treeDraw));
}

/* monta as linhas de um bloco a partir de uma lista de frases */
function buildLines(container, lines) {
  container.innerHTML = "";
  return lines.map((html) => {
    const p = document.createElement("p");
    p.className = "line";
    p.innerHTML = html;
    container.appendChild(p);
    return p;
  });
}

async function revealLines(nodes, stagger) {
  for (const node of nodes) {
    node.classList.add("is-visible");
    await wait(stagger);
  }
}

/* ---------------- fluxo principal ---------------- */
const strokeData = prepareStrokes();

async function onTap() {
  if (started) return;
  started = true;

  seed.classList.add("is-hidden");
  invite.classList.add("is-leaving");
  stage.classList.add("is-revealed");   // reorganiza o layout: berloque sobe e encolhe

  // desenha o berloque
  drawCharm(strokeData);
  await wait(CONFIG.timing.ringDraw + CONFIG.timing.treeDraw + CONFIG.timing.afterTree);

  // remove o convite do fluxo e mostra a área de texto (sempre abaixo da árvore)
  invite.style.display = "none";
  copy.hidden = false;

  // etapa 3: primeiro bloco
  const n1 = buildLines(block1, CONFIG.block1);
  await wait(200);
  await revealLines(n1, CONFIG.timing.lineStagger);

  // etapa 4: botão continuar
  await wait(CONFIG.timing.moreDelay);
  moreBtn.hidden = false;
  requestAnimationFrame(() => moreBtn.classList.add("is-visible"));
}

async function onMore() {
  moreBtn.classList.add("is-leaving");
  await wait(450);
  moreBtn.hidden = true;

  // etapa 6: segundo bloco, mais abaixo
  const n2 = buildLines(block2, CONFIG.block2);
  // leva a leitura suavemente para o novo texto, sem brigar com a árvore
  block2.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  await revealLines(n2, CONFIG.timing.block2Stagger);

  // etapa 7: fecho
  await wait(CONFIG.timing.closingDelay);
  closing.hidden = false;
  requestAnimationFrame(() => closing.classList.add("is-visible"));
  closing.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
}

function init() {
  // o toque pode ser em qualquer lugar da tela na etapa 1
  stage.addEventListener("click", onTap, { once: true });
  moreBtn.addEventListener("click", onMore, { once: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
