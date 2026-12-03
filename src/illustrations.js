// ─────────────────────────────────────────────────────────────
//  Project illustrations: one "how it works" diagram per project,
//  drawn as inline SVG so they use the site's fonts and colors.
//  Keyed by project id (see projects in data.js).
// ─────────────────────────────────────────────────────────────

const C = {
  blue: "#0050c8", navy: "#0b1f4d", ghost: "#5b8fe0", tint: "#eaf1fd",
  line: "#c3d1ea", soft: "#5a6785", warm: "#e0563b", warmTint: "#fdece7",
  grey: "#a7b3cb", dots: "#e4eaf5",
};
const SANS = "Poppins, system-ui, sans-serif";
const DISPLAY = "Anton, Impact, sans-serif";
const MONO = "ui-monospace, Consolas, monospace";

/* ── primitives ── */
const kindStyle = (k) => ({
  hi: { fill: C.tint, stroke: C.blue, title: C.navy, sub: C.blue },
  solid: { fill: C.blue, stroke: C.blue, title: "#fff", sub: "#dbe7fb" },
  grey: { fill: "#d5ddec", stroke: "#d5ddec", title: C.navy, sub: C.soft },
  warm: { fill: C.warmTint, stroke: C.warm, title: "#8a2a16", sub: C.warm },
})[k] || { fill: "#fff", stroke: C.line, title: C.navy, sub: C.soft };

function box(x, y, w, h, title, sub = "", kind = "") {
  const s = kindStyle(kind);
  const cx = x + w / 2, cy = y + h / 2;
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${s.fill}" stroke="${s.stroke}" stroke-width="1.5"/>
    <text x="${cx}" y="${sub ? cy - 3 : cy + 5}" text-anchor="middle" font-size="14" font-weight="600" fill="${s.title}">${title}</text>
    ${sub ? `<text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="11" fill="${s.sub}">${sub}</text>` : ""}
  </g>`;
}

const label = (x, y, t, color = C.ghost, anchor = "start") =>
  `<text x="${x}" y="${y}" font-size="11" font-weight="600" letter-spacing="1.6" fill="${color}" text-anchor="${anchor}">${t}</text>`;

const text = (x, y, t, { size = 12, color = C.soft, weight = 400, anchor = "start", font = "" } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}"${font ? ` font-family="${font}"` : ""}>${t}</text>`;

function chip(x, y, t, kind = "", size = 11) {
  const s = kindStyle(kind);
  const w = Math.round(t.length * size * 0.62 + 20);
  return { w, svg: `<g><rect x="${x}" y="${y}" width="${w}" height="${size + 13}" rx="${(size + 13) / 2}" fill="${s.fill}" stroke="${s.stroke}"/>
    <text x="${x + w / 2}" y="${y + size + 3}" text-anchor="middle" font-size="${size}" font-weight="600" fill="${s.title}">${t}</text></g>` };
}

function chipRow(x, y, items, gap = 8, size = 11) {
  let out = "", cx = x;
  for (const [t, k] of items) { const c = chip(cx, y, t, k, size); out += c.svg; cx += c.w + gap; }
  return out;
}

// arrows: id is set per illustration so markers never collide
let ID = "x";
const mk = (kind) => `url(#${ID}-${kind || "n"})`;
const strokeOf = (kind) => (kind === "hi" ? C.blue : kind === "warm" ? C.warm : C.grey);
const arrow = (x1, y1, x2, y2, kind = "", dash = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${strokeOf(kind)}" stroke-width="${kind ? 2 : 1.6}"${dash ? ' stroke-dasharray="5 4"' : ""} marker-end="${mk(kind)}"/>`;
const curve = (d, kind = "", dash = false) =>
  `<path d="${d}" fill="none" stroke="${strokeOf(kind)}" stroke-width="${kind ? 2 : 1.6}"${dash ? ' stroke-dasharray="5 4"' : ""} marker-end="${mk(kind)}"/>`;

// a horizontal row of equal pipeline stages joined by arrows
function pipeline(y, stages, { x = 36, w = 108, gap = 16, h = 54 } = {}) {
  let out = "";
  stages.forEach(([t, s, k], i) => {
    const bx = x + i * (w + gap);
    out += box(bx, y, w, h, t, s, k);
    if (i < stages.length - 1) out += arrow(bx + w + 2, y + h / 2, bx + w + gap - 2, y + h / 2, k === "hi" || stages[i + 1][2] === "hi" ? "hi" : "");
  });
  return out;
}

function frame(id, { eyebrow = "HOW IT WORKS", title, metric, caption, aria }, body) {
  const marker = (k, fill) => `<marker id="${id}-${k}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${fill}"/></marker>`;
  return `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${SANS}" preserveAspectRatio="xMidYMid meet">
  <defs>
    ${marker("n", C.grey)}${marker("hi", C.blue)}${marker("warm", C.warm)}
    <pattern id="${id}-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="${C.dots}"/></pattern>
  </defs>
  <rect width="800" height="500" fill="#fff"/>
  <rect width="800" height="500" fill="url(#${id}-dots)"/>
  ${label(36, 42, eyebrow)}
  <text x="36" y="80" font-family="${DISPLAY}" font-size="30" fill="${C.navy}" letter-spacing=".5">${title}</text>
  ${body}
  <rect x="24" y="414" width="752" height="62" rx="14" fill="${C.navy}"/>
  <text x="46" y="456" font-family="${DISPLAY}" font-size="29" fill="#fff" letter-spacing=".5">${metric}</text>
  <text x="754" y="451" font-size="12.5" fill="#c9d6f2" text-anchor="end">${caption}</text>
</svg>`;
}

/* ── per-project diagrams ── */
const draw = {
  seatvault() {
    const ys = [150, 195, 240, 285, 330];
    let buyers = label(36, 122, "BUYERS");
    ys.forEach((y, i) => {
      const win = i === 2;
      buyers += `<circle cx="60" cy="${y}" r="15" fill="${win ? C.blue : "#fff"}" stroke="${win ? C.blue : C.line}" stroke-width="1.5"/>`;
      buyers += text(60, y + 4, `B${i + 1}`, { size: 11, weight: 600, anchor: "middle", color: win ? "#fff" : C.navy });
      buyers += curve(`M77 ${y} C120 ${y} 130 240 166 240`, win ? "hi" : "");
    });
    // seat map
    let seats = label(590, 122, "SEAT MAP");
    const sold = new Set(["0-0", "0-1", "1-4", "2-2", "3-0", "3-5", "2-5"]);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const held = r === 1 && c === 2;
      const fill = held ? C.blue : sold.has(`${r}-${c}`) ? "#d5ddec" : "#fff";
      seats += `<rect x="${590 + c * 30}" y="${145 + r * 32}" width="22" height="22" rx="5" fill="${fill}" stroke="${held ? C.blue : C.line}" stroke-width="1.5"/>`;
    }
    seats += text(661, 191, "A12", { size: 9, weight: 700, color: "#fff", anchor: "middle" });
    seats += chipRow(590, 285, [["sold", "grey"], ["held 5 min", "hi"]], 8, 10);
    seats += text(590, 335, "Held seat → idempotent payment", { size: 11.5 });
    seats += text(590, 352, "→ HMAC-signed QR e-ticket", { size: 11.5 });
    return frame("seatvault", {
      title: "ONE SEAT, EXACTLY ONE BUYER",
      metric: "0 SEATS OVERSOLD",
      caption: "verified with Testcontainers on real Postgres + Redis",
      aria: "SeatVault: five concurrent buyers pass a Redis waiting room and reach a row lock; one gets seat A12, the others get 409 and retry. Zero seats oversold.",
    }, `${buyers}
      ${box(168, 196, 140, 88, "Waiting room", "Redis queue · 50 / 10s")}
      ${arrow(310, 240, 356, 240, "hi")}
      <rect x="358" y="190" width="150" height="100" rx="10" fill="${C.tint}" stroke="${C.blue}" stroke-width="1.5"/>
      <rect x="425" y="210" width="16" height="12" rx="2" fill="${C.blue}"/><path d="M428 210v-4a5 5 0 0 1 10 0v4" fill="none" stroke="${C.blue}" stroke-width="2"/>
      ${text(433, 246, "Row lock", { size: 14, weight: 600, color: C.navy, anchor: "middle" })}
      ${text(433, 266, "SELECT … FOR UPDATE", { size: 10.5, color: C.blue, anchor: "middle", font: MONO })}
      ${arrow(510, 220, 584, 220, "hi")}${text(547, 210, "1 winner", { size: 11, weight: 600, color: C.blue, anchor: "middle" })}
      ${arrow(433, 292, 433, 328, "warm", true)}${text(442, 314, "4 others", { size: 11, weight: 600, color: C.warm })}
      ${box(358, 330, 150, 54, "409 · seat taken", "admission token kept", "warm")}
      ${curve("M356 357 C280 357 238 340 238 288", "warm", true)}
      ${text(232, 352, "retry, no re-queue", { size: 11, color: C.warm, anchor: "end" })}
      ${seats}`);
  },

  quantumshield() {
    const lg = (v) => Math.log10(v), L0 = lg(0.05), L1 = lg(1000);
    const bars = [["RSA-3072", 760, 0], ["RSA-2048", 200, 0], ["ECDH-P256", 0.17, 0], ["ML-KEM-768", 0.22, 1], ["ML-KEM-512", 0.10, 1]];
    let chart = label(36, 212, "KEY GENERATION · MEAN MS (LOG SCALE)");
    bars.forEach(([n, v, pqc], i) => {
      const y = 228 + i * 31, w = Math.max(6, ((lg(v) - L0) / (L1 - L0)) * 270);
      chart += text(130, y + 15, n, { size: 11.5, weight: 600, color: C.navy, anchor: "end" });
      chart += `<rect x="140" y="${y + 3}" width="${w}" height="16" rx="4" fill="${pqc ? C.blue : C.grey}"/>`;
      chart += text(146 + w, y + 15, `${v} ms`, { size: 11, color: pqc ? C.blue : C.soft, weight: pqc ? 600 : 400 });
    });
    let f1 = label(500, 212, "RISK MODEL · MACRO-F1");
    [["Rule baseline", 0.723, 0], ["Logistic regression", 0.790, 1]].forEach(([n, v, hi], i) => {
      const y = 232 + i * 46;
      f1 += text(500, y, n, { size: 11.5, weight: 600, color: C.navy });
      f1 += `<rect x="500" y="${y + 8}" width="${v * 260}" height="16" rx="4" fill="${hi ? C.blue : C.grey}"/>`;
      f1 += text(506 + v * 260 - 50, y + 21, v.toFixed(3), { size: 11, weight: 700, color: "#fff" });
    });
    f1 += text(500, 342, "p = 0.0005 · every number labeled:", { size: 11 });
    f1 += chipRow(500, 354, [["REAL", "hi"], ["SYNTHETIC", ""], ["SIMULATED", ""]], 6, 10);
    return frame("quantumshield", {
      title: "FROM CRYPTO INVENTORY TO PQC MIGRATION",
      metric: "~2,000x FASTER",
      caption: "ML-KEM-512 vs RSA-2048 key generation · 76 tests",
      aria: "QuantumShield pipeline: discover, classify, assess risk, recommend, benchmark, migrate. ML-KEM-512 key generation is about 2,000 times faster than RSA-2048; logistic regression beats the rule baseline, macro-F1 0.790 vs 0.723.",
    }, `${pipeline(108, [["Discover", "42 crypto assets"], ["Classify", "algorithm registry"], ["Assess risk", "rules + ML + SHAP", "hi"], ["Recommend", "PQC strategy"], ["Benchmark", "real timings"], ["Migrate", "simulated rollout"]])}
      ${chart}${f1}`);
  },

  fraud() {
    const g = [[470, 296], [500, 282], [530, 300], [556, 284], [492, 312], [540, 316]];
    const edges = [[0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [2, 5]];
    let graph = edges.map(([a, b]) => `<line x1="${g[a][0]}" y1="${g[a][1]}" x2="${g[b][0]}" y2="${g[b][1]}" stroke="${[2, 5].includes(b) && [1, 4, 2].includes(a) ? C.warm : C.line}" stroke-width="1.4"/>`).join("");
    graph += g.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" fill="${[2, 5].includes(i) ? C.warm : i % 2 ? C.blue : "#fff"}" stroke="${C.blue}" stroke-width="1.2"/>`).join("");
    let shap = "";
    [["amount", 0.31], ["new merchant", 0.22], ["velocity", 0.18]].forEach(([n, v], i) => {
      const y = 232 + i * 24;
      shap += text(628, y + 9, n, { size: 10, color: C.navy });
      shap += `<rect x="714" y="${y}" width="${v * 150}" height="11" rx="3" fill="${C.warm}"/>`;
    });
    return frame("fraud", {
      title: "SCORE EVERY PAYMENT, EXPLAIN EVERY SCORE",
      metric: "PR-AUC 0.638",
      caption: "ULB benchmark · ROC-AUC 0.980 · SHAP on every decision",
      aria: "xai-fraud-detection pipeline: transactions through Kafka and Flink into an ensemble and a GraphSAGE model, scored with SHAP explanations, reviewed in an analyst queue whose labels retrain the models. ULB PR-AUC 0.638.",
    }, `${label(36, 122, "STREAMING")}
      ${box(36, 205, 112, 62, "Payments", "live events")}
      ${arrow(150, 236, 172, 236)}
      ${box(174, 205, 96, 62, "Kafka", "ingest")}
      ${arrow(272, 236, 294, 236)}
      ${box(296, 205, 100, 62, "Flink", "aggregates")}
      ${curve("M398 230 C420 230 418 175 438 175")}${curve("M398 242 C420 242 418 292 438 292")}
      ${box(440, 140, 150, 64, "Ensemble", "IForest · RF · AE")}
      <rect x="440" y="226" width="150" height="104" rx="10" fill="#fff" stroke="${C.line}" stroke-width="1.5"/>
      ${text(515, 250, "GraphSAGE", { size: 14, weight: 600, color: C.navy, anchor: "middle" })}
      ${text(515, 266, "user–merchant graph", { size: 11, anchor: "middle" })}
      ${graph}
      ${arrow(592, 172, 614, 190, "hi")}${arrow(592, 278, 614, 262, "hi")}
      <rect x="616" y="140" width="148" height="190" rx="10" fill="${C.tint}" stroke="${C.blue}" stroke-width="1.5"/>
      ${text(628, 168, "Fraud score", { size: 12, color: C.blue, weight: 600 })}
      ${text(628, 200, "0.94", { size: 30, color: C.navy, font: DISPLAY })}
      ${text(628, 222, "WHY (SHAP)", { size: 10, color: C.ghost, weight: 600 })}
      ${shap}
      ${text(628, 318, "+ fraud ring flagged", { size: 10.5, color: C.warm, weight: 600 })}
      ${arrow(690, 332, 690, 350, "hi")}
      ${box(616, 352, 148, 46, "Analyst queue", "case → label")}
      ${curve("M614 376 C540 376 515 372 515 334", "hi", true)}
      ${text(500, 392, "resolved labels → online retraining", { size: 11, color: C.blue, anchor: "end" })}`);
  },

  cartograph() {
    let fun = label(36, 214, "INCIDENTS SURFACED TO AN ANALYST");
    [["No correlation", 115, ""], ["Temporal", 22, "hi"], ["Temporal + graph", 22, "hi"], ["Graph only", 2, "warm"]].forEach(([n, v, k], i) => {
      const y = 230 + i * 38, w = Math.max(8, (v / 115) * 300);
      fun += text(150, y + 17, n, { size: 11.5, weight: 600, color: C.navy, anchor: "end" });
      fun += `<rect x="160" y="${y + 4}" width="${w}" height="20" rx="4" fill="${k === "hi" ? C.blue : k === "warm" ? C.warm : C.grey}"/>`;
      fun += text(168 + w, y + 18, String(v), { size: 12, weight: 700, color: k === "warm" ? C.warm : C.navy });
    });
    fun += text(190, 392, "graph-only over-merged a 281-node cluster", { size: 11, color: C.warm });
    let gate = label(510, 214, "POLICY-GATED RESPONSE");
    gate += box(510, 228, 110, 58, "Policy gate", "risk + verify", "hi");
    [["Contain host", "hi"], ["Ask analyst", ""], ["Monitor only", ""]].forEach(([t, k], i) => {
      const y = 226 + i * 54;
      gate += curve(`M622 257 C644 257 646 ${y + 12} 662 ${y + 12}`, k);
      gate += chip(664, y, t, k, 10).svg;
    });
    gate += text(510, 368, "LLM investigation is grounded,", { size: 11 });
    gate += text(510, 384, "with a templated fallback", { size: 11 });
    return frame("cartograph", {
      title: "FROM RAW ALERTS TO SAFE RESPONSE",
      metric: "5.2x FEWER ALERTS",
      caption: "temporal correlation · hybrid model F1 0.802 on NSL-KDD",
      aria: "CARTOGRAPH pipeline: telemetry, detect, correlate, explain risk, investigate, policy-gated response. Temporal correlation cut alerts from 115 to 22, 5.2 times fewer.",
    }, `${pipeline(108, [["Telemetry", "logs · flows"], ["Detect", "rules · RF · XGB · NN"], ["Correlate", "temporal + graph", "hi"], ["Risk score", "explainable"], ["Investigate", "grounded LLM"], ["Respond", "policy-gated"]])}
      ${fun}${gate}`);
  },

  hallueval() {
    const t = [["basic", ""], ["structured", ""], ["grounded", "hi"]];
    let left = label(36, 122, "PROMPT TEMPLATES");
    t.forEach(([n, k], i) => {
      const y = 136 + i * 58;
      left += box(36, y, 130, 44, n, "", k);
      left += curve(`M168 ${y + 22} C190 ${y + 22} 190 226 210 226`, k);
    });
    let evals = "";
    [["Correctness", "vs reference"], ["Consistency", "across N runs"], ["Grounding", "ungrounded terms"]].forEach(([n, s], i) => {
      const y = 136 + i * 62;
      evals += box(398, y, 150, 50, n, s);
      evals += curve(`M352 226 C374 226 374 ${y + 25} 396 ${y + 25}`);
    });
    let lb = label(586, 122, "OVERALL SCORE");
    [["basic", 0.189, 0], ["structured", 0.696, 0], ["grounded", 0.9, 1]].forEach(([n, v, hi], i) => {
      const x = 596 + i * 58, h = v * 170;
      lb += `<rect x="${x}" y="${318 - h}" width="40" height="${h}" rx="4" fill="${hi ? C.blue : C.grey}"/>`;
      lb += text(x + 20, 312 - h, v.toFixed(3), { size: 11, weight: 700, color: hi ? C.blue : C.navy, anchor: "middle" });
      lb += text(x + 20, 334, n, { size: 10.5, anchor: "middle", color: C.navy });
    });
    lb += curve("M550 226 C566 226 566 226 582 226");
    return frame("hallueval", {
      title: "WHICH PROMPT HALLUCINATES LEAST?",
      metric: "0.900 VS 0.189",
      caption: "grounded vs basic prompt · 25 unit tests · offline mock LLM",
      aria: "hallueval: prompt templates run N times each, scored on correctness, consistency and grounding. Overall score: grounded 0.900, structured 0.696, basic 0.189.",
    }, `${left}
      ${box(212, 180, 140, 92, "Eval runner", "N runs per pair", "hi")}
      ${evals}${lb}
      <rect x="36" y="350" width="512" height="48" rx="10" fill="#fff" stroke="${C.line}"/>
      ${text(50, 370, "basic: “The migration costs <tspan fill='${C.warm}' font-weight='600'>$4.2M</tspan>” ← not in the context", { size: 12, color: C.navy })}
      ${text(50, 388, "grounded: { \"answerable\": false } ✓", { size: 12, color: C.blue, weight: 600 })}`);
  },

  researchmind() {
    let approvals = "";
    [0, 1].forEach((i) => {
      const x = 268 + i * 76;
      approvals += curve(`M${x + 30} 262 L${x + 30} 236`, "hi");
      approvals += `<circle cx="${x + 30}" cy="282" r="18" fill="#fff" stroke="${C.blue}" stroke-width="1.5"/>`;
      approvals += `<circle cx="${x + 30}" cy="276" r="5" fill="${C.blue}"/><path d="M${x + 21} 292a9 7 0 0 1 18 0" fill="${C.blue}"/>`;
      approvals += text(x + 30, 316, `approver ${i + 1} ✓`, { size: 10.5, weight: 600, color: C.blue, anchor: "middle" });
    });
    return frame("researchmind", {
      title: "AI RUNS THE STUDY, HUMANS HOLD THE KEYS",
      metric: "87 TESTS PASSING",
      caption: "6 reproducible experiments · audit-logged approvals",
      aria: "ResearchMind-Q workflow: literature, hypothesis, an approval gate needing two human approvals, sandboxed experiment, statistics computed by SciPy with no LLM, critique. Every claim carries an evidence tag.",
    }, `${pipeline(178, [["Literature", "papers + gaps"], ["Hypothesis", "agent draft"], ["Human gate", "2 approvals", "warm"], ["Experiment", "Docker sandbox", "hi"], ["Statistics", "SciPy · no LLM"], ["Critique", "add-only agent"]])}
      ${label(36, 150, "AGENT WORKFLOW")}
      ${approvals}
      ${label(36, 350, "EVERY CLAIM CARRIES ITS EVIDENCE")}
      ${chipRow(36, 362, [["REPORTED_IN_LITERATURE", ""], ["AI_INFERRED", ""], ["HYPOTHESIZED", ""], ["SIMULATED", ""], ["EXPERIMENTALLY_OBSERVED", "hi"], ["HUMAN_VERIFIED", "hi"]], 6, 9)}`);
  },

  rag() {
    return frame("rag", {
      title: "ANSWER FROM YOUR DOCS, OR SAY “I DON'T KNOW”",
      metric: "<100 MS SEARCH",
      caption: "FAISS vector search · every answer cites its chunks",
      aria: "RAG pipeline: documents are chunked, embedded and indexed in FAISS. A question is embedded, top-k chunks retrieved, and a similarity check either returns a grounded answer with sources or I don't know.",
    }, `${label(36, 122, "QUERY TIME")}
      ${box(36, 136, 110, 56, "Question", "POST /ask")}
      ${arrow(148, 164, 172, 164)}
      ${box(174, 136, 120, 56, "Embed", "dense vector")}
      ${arrow(296, 164, 320, 164)}
      ${box(322, 136, 130, 56, "FAISS top-k", "vector index", "hi")}
      ${arrow(454, 164, 488, 164, "hi")}
      <path d="M540 124 L590 164 L540 204 L490 164 Z" fill="#fff" stroke="${C.blue}" stroke-width="1.5"/>
      ${text(540, 161, "similar", { size: 11.5, weight: 600, color: C.navy, anchor: "middle" })}
      ${text(540, 176, "enough?", { size: 11.5, weight: 600, color: C.navy, anchor: "middle" })}
      ${curve("M590 164 C604 164 604 126 618 126", "hi")}${text(574, 122, "yes", { size: 11, weight: 600, color: C.blue })}
      ${box(620, 100, 144, 54, "Answer + sources", "cites chunk #12, #31", "hi")}
      ${curve("M590 164 C604 164 604 206 618 206", "warm")}${text(600, 226, "no", { size: 11, weight: 600, color: C.warm })}
      ${box(620, 180, 144, 52, "“I don't know”", "no guessing", "warm")}
      ${label(36, 270, "INDEX TIME")}
      ${box(36, 284, 110, 56, "Documents", "PDF · text")}
      ${arrow(148, 312, 172, 312)}
      ${box(174, 284, 120, 56, "Chunk", "with overlap")}
      ${arrow(296, 312, 320, 312)}
      ${box(322, 284, 130, 56, "Embed + index", "versioned")}
      ${arrow(387, 282, 387, 196)}
      <rect x="500" y="262" width="264" height="132" rx="10" fill="${C.navy}"/>
      ${text(516, 288, "RESPONSE", { size: 10.5, weight: 600, color: C.ghost })}
      ${text(516, 314, "{", { size: 13, color: "#fff", font: MONO })}
      ${text(532, 334, "\"answer\": \"…\",", { size: 13, color: "#fff", font: MONO })}
      ${text(532, 354, "\"sources\": [12, 31],", { size: 13, color: "#9fc0f5", font: MONO })}
      ${text(532, 374, "\"confidence\": 0.87 }", { size: 13, color: "#fff", font: MONO })}`);
  },

  cybershieldnet() {
    let sig = label(36, 122, "THREE RISK SIGNALS");
    [["Graph", "who logs in where"], ["Temporal", "bursts + timing"], ["Behavioral", "per-user baseline"]].forEach(([n, s], i) => {
      const y = 138 + i * 76;
      sig += box(36, y, 150, 58, n, s);
      sig += curve(`M188 ${y + 29} C208 ${y + 29} 208 251 226 251`);
    });
    let fusion = `<rect x="228" y="170" width="160" height="162" rx="10" fill="${C.tint}" stroke="${C.blue}" stroke-width="1.5"/>`;
    fusion += text(308, 196, "Fusion", { size: 14, weight: 600, color: C.navy, anchor: "middle" });
    [["expert weights", 0], ["learned", 0], ["neural", 0], ["sign-constrained", 1]].forEach(([n, hi], i) => {
      fusion += text(246, 224 + i * 26, `${hi ? "●" : "○"} ${n}`, { size: 12, color: hi ? C.blue : C.soft, weight: hi ? 700 : 400 });
    });
    let rank = label(424, 160, "TOP-50 ENTITIES");
    [0.92, 0.81, 0.74, 0.66, 0.58].forEach((v, i) => {
      const y = 174 + i * 30;
      rank += text(424, y + 13, `#${i + 1}`, { size: 11, weight: 700, color: C.navy });
      rank += `<rect x="450" y="${y + 3}" width="${v * 100}" height="14" rx="3" fill="${i < 2 ? C.blue : C.ghost}"/>`;
    });
    let chart = label(588, 122, "RECALL@50 · LANL 58 DAYS");
    [["unconstrained", 0.032, "warm"], ["sign-constrained", 0.374, "hi"]].forEach(([n, v, k], i) => {
      const x = 596 + i * 96, h = Math.max(6, (v / 0.4) * 190);
      chart += `<rect x="${x}" y="${350 - h}" width="54" height="${h}" rx="4" fill="${k === "hi" ? C.blue : C.warm}"/>`;
      chart += text(x + 27, 343 - h, v.toFixed(3), { size: 12, weight: 700, color: k === "hi" ? C.blue : C.warm, anchor: "middle" });
      chart += text(x + 27, 370, n, { size: 10, color: C.navy, anchor: "middle" });
    });
    chart += text(596, 392, "unconstrained fusion collapsed", { size: 10.5, color: C.warm });
    return frame("cybershieldnet", {
      title: "DOES LEARNING THE FUSION PAY OFF?",
      metric: "RECALL@50 0.374",
      caption: "sign-constrained fusion on real LANL logs · 10 seeds",
      aria: "CyberShieldNet: graph, temporal and behavioral risk signals are fused and ranked. On 58 days of LANL logs Recall at 50 was 0.032 for unconstrained learned fusion and 0.374 for sign-constrained fusion.",
    }, `${sig}${fusion}${arrow(390, 251, 418, 251, "hi")}${rank}${chart}`);
  },

  timetable() {
    const days = ["MON", "TUE", "WED", "THU", "FRI"];
    const grid = [["MAT", "PHY", "LAB", "CS", "ENG"], ["CS", "MAT", "LAB", "PHY", "MAT"], ["ENG", "CS", "MAT", "ENG", "CS"], ["PHY", "ENG", "CS", "MAT", "LAB"]];
    const col = { MAT: C.blue, PHY: C.ghost, CS: C.navy, ENG: "#8fb3ee", LAB: C.warm };
    let tt = label(36, 214, "GENERATED TIMETABLE · CLASS 5A");
    days.forEach((d, c) => (tt += text(96 + c * 76, 240, d, { size: 10.5, weight: 700, color: C.navy, anchor: "middle" })));
    grid.forEach((row, r) => {
      tt += text(44, 266 + r * 34, `P${r + 1}`, { size: 10.5, weight: 600, color: C.soft });
      row.forEach((s, c) => {
        tt += `<rect x="${64 + c * 76}" y="${250 + r * 34}" width="68" height="28" rx="5" fill="${col[s]}"/>`;
        tt += text(98 + c * 76, 268 + r * 34, s, { size: 11, weight: 700, color: s === "ENG" ? C.navy : "#fff", anchor: "middle" });
      });
    });
    let rules = `<rect x="470" y="200" width="294" height="198" rx="12" fill="#fff" stroke="${C.line}"/>`;
    rules += label(488, 226, "HARD CONSTRAINTS");
    ["No teacher in two rooms at once", "No class double-booked", "Faculty availability respected", "Lab periods stay contiguous", "Each college's data isolated"].forEach((r, i) => {
      rules += `<circle cx="496" cy="${250 + i * 30}" r="8" fill="${C.blue}"/>`;
      rules += text(496, 254 + i * 30, "✓", { size: 10, weight: 700, color: "#fff", anchor: "middle" });
      rules += text(512, 254 + i * 30, r, { size: 12, color: C.navy });
    });
    return frame("timetable", {
      title: "CLASH-FREE TIMETABLES IN ONE CLICK",
      metric: "CP-SAT SOLVER",
      caption: "OR-Tools as an isolated async service · Vitest + Pytest",
      aria: "Timetable Generator pipeline: Express API, pre-generation health check, background job, OR-Tools CP-SAT solver, validated edits, Excel export. Produces a clash-free weekly timetable.",
    }, `${pipeline(108, [["Express API", "JWT · MongoDB"], ["Health check", "catch bad input"], ["Async job", "progress tracked"], ["CP-SAT solve", "OR-Tools", "hi"], ["Validate edits", "drag + drop"], ["Excel export", "formatted"]])}
      ${tt}${rules}`);
  },

  anomaly() {
    const pts = [];
    for (let i = 0; i <= 44; i++) {
      const x = 36 + i * 10;
      let y = 190 - 18 * Math.sin(i / 2.2) - 8 * Math.cos(i / 1.3);
      if (i >= 30 && i <= 35) y -= [10, 24, 34, 30, 18, 6][i - 30];
      pts.push(`${x},${y.toFixed(1)}`);
    }
    let series = label(36, 122, "LIVE TRAFFIC · SCORED IN WINDOWS");
    series += `<rect x="336" y="128" width="60" height="104" fill="${C.warmTint}"/>`;
    for (let x = 36; x <= 476; x += 60) series += `<line x1="${x}" y1="128" x2="${x}" y2="232" stroke="${C.line}" stroke-dasharray="3 4"/>`;
    series += `<polyline points="${pts.join(" ")}" fill="none" stroke="${C.blue}" stroke-width="2.2"/>`;
    series += text(366, 246, "flagged", { size: 11, weight: 700, color: C.warm, anchor: "middle" });
    const dens = (mu, sd, x) => Math.exp(-((x - mu) ** 2) / (2 * sd * sd));
    const path = (mu, sd) => { let d = ""; for (let x = 0; x <= 440; x += 8) d += `${d ? "L" : "M"}${36 + x},${(380 - 90 * dens(mu, sd, x)).toFixed(1)}`; return d; };
    let drift = label(36, 266, "DRIFT MONITOR · LIVE VS TRAINING");
    drift += `<line x1="36" y1="380" x2="476" y2="380" stroke="${C.line}"/>`;
    drift += `<path d="${path(150, 50)}" fill="none" stroke="${C.navy}" stroke-width="2" stroke-dasharray="6 4"/>`;
    drift += `<path d="${path(250, 62)}" fill="none" stroke="${C.blue}" stroke-width="2.4"/>`;
    drift += `<line x1="356" y1="262" x2="378" y2="262" stroke="${C.navy}" stroke-width="2" stroke-dasharray="5 3"/><line x1="436" y1="262" x2="458" y2="262" stroke="${C.blue}" stroke-width="2.4"/>`;
    drift += text(384, 266, "training", { size: 11, weight: 600, color: C.navy });
    drift += text(464, 266, "live", { size: 11, weight: 600, color: C.blue });
    let alerts = label(520, 272, "WORKBENCH ALERTS");
    [["window 31 · score 0.81", "warm"], ["window 32 · score 0.77", "warm"], ["feature drift ↑ · retrain", "hi"]].forEach(([t, k], i) => (alerts += chip(520, 286 + i * 34, t, k, 11).svg));
    return frame("anomaly", {
      title: "CATCH THE ODD WINDOW, NOTICE THE DRIFT",
      metric: "LIVE DRIFT CHECKS",
      caption: "Isolation Forest scoring · flags a stale model early",
      aria: "Network anomaly workbench: traffic windows scored by an Isolation Forest, with one window flagged; a drift monitor compares live feature distributions to training.",
    }, `${series}${arrow(480, 180, 516, 180, "hi")}
      <rect x="518" y="128" width="246" height="104" rx="10" fill="${C.tint}" stroke="${C.blue}" stroke-width="1.5"/>
      ${text(641, 160, "Isolation Forest", { size: 14, weight: 600, color: C.navy, anchor: "middle" })}
      ${text(641, 178, "anomaly score per window", { size: 11, color: C.blue, anchor: "middle" })}
      <path d="M606 220 L620 196 L634 220 M641 220 L655 196 L669 220 M676 220 L690 196 L704 220" fill="none" stroke="${C.blue}" stroke-width="1.6"/>
      ${drift}${alerts}`);
  },

  automation() {
    const steps = [["open app", "ok"], ["fill form", "ok"], ["save", "ok"], ["export", "crash"], ["upload", "todo"], ["notify", "todo"]];
    let track = label(36, 204, "TASK RUN · CHECKPOINT AFTER EVERY STEP");
    track += `<line x1="90" y1="270" x2="720" y2="270" stroke="${C.line}" stroke-width="3"/>`;
    steps.forEach(([n, s], i) => {
      const x = 90 + i * 126;
      const fill = s === "ok" ? C.blue : s === "crash" ? C.warm : "#fff";
      track += `<circle cx="${x}" cy="270" r="17" fill="${fill}" stroke="${s === "todo" ? C.line : fill}" stroke-width="2"/>`;
      track += text(x, 275, s === "ok" ? "✓" : s === "crash" ? "✕" : String(i + 1), { size: 13, weight: 700, color: s === "todo" ? C.soft : "#fff", anchor: "middle" });
      track += text(x, 306, n, { size: 11.5, weight: 600, color: C.navy, anchor: "middle" });
    });
    track += curve("M342 250 C342 228 460 228 466 248", "hi", true);
    track += text(404, 226, "resume from checkpoint 3", { size: 11, weight: 600, color: C.blue, anchor: "middle" });
    let log = `<rect x="36" y="326" width="728" height="72" rx="10" fill="${C.navy}"/>`;
    [["12:04:11  step 3 save      checkpoint written", "#fff"], ["12:04:15  step 4 export    crashed (window lost)", "#f3a08e"], ["12:05:02  step 4 export    resumed → ok", "#9fc0f5"]].forEach(([l, c], i) => (log += text(52, 348 + i * 18, l, { size: 12, color: c, font: MONO })));
    return frame("automation", {
      title: "DESKTOP TASKS THAT SURVIVE A CRASH",
      metric: "RESUMABLE RUNS",
      caption: "declarative JSON tasks · audit log · live dashboard",
      aria: "Desktop automation framework: JSON tasks go through a FastAPI control plane and queue to a worker. Each step writes a checkpoint, so a crashed run resumes from its last checkpoint; every step is audit-logged.",
    }, `${pipeline(108, [["JSON task", "version-controlled"], ["FastAPI", "control plane", "hi"], ["Task queue", "status API"], ["Worker", "pyautogui steps"]], { w: 160, gap: 30 })}
      <rect x="616" y="108" width="148" height="54" rx="10" fill="#fff" stroke="${C.line}" stroke-dasharray="5 4"/>
      ${text(690, 132, "Live dashboard", { size: 13, weight: 600, color: C.navy, anchor: "middle" })}
      ${text(690, 149, "WebSocket events", { size: 11, anchor: "middle" })}
      ${track}${log}`);
  },

  netmon() {
    const pts = [];
    for (let i = 0; i <= 72; i++) {
      const x = 36 + i * 10;
      let y = 372 - 10 * Math.sin(i / 1.7) - 5 * Math.cos(i / 0.9);
      if (i >= 30 && i <= 40) y -= [10, 30, 50, 58, 60, 58, 54, 30, 14, 6, 2][i - 30];
      pts.push(`${x},${y.toFixed(1)}`);
    }
    let spark = label(36, 286, "LATENCY · ONE DEVICE");
    spark += `<line x1="36" y1="330" x2="756" y2="330" stroke="${C.warm}" stroke-dasharray="6 4"/>`;
    spark += text(756, 324, "threshold", { size: 10.5, color: C.warm, anchor: "end" });
    spark += `<polyline points="${pts.join(" ")}" fill="none" stroke="${C.blue}" stroke-width="2.2"/>`;
    spark += chip(318, 286, "alert (deduped)", "warm", 10).svg;
    spark += chip(452, 286, "auto-fix → back to normal", "hi", 10).svg;
    return frame("netmon", {
      title: "SPOT IT, ALERT ONCE, FIX IT AUTOMATICALLY",
      metric: "LOWER MTTR",
      caption: "whitelisted auto-remediation · every action logged",
      aria: "Network monitoring loop: devices are probed by ping, SNMP and SSH, metrics stored and checked against thresholds, alerts deduplicated, and whitelisted remediation fixes the device.",
    }, `${pipeline(108, [["Devices", "routers · servers"], ["Probes", "ping · SNMP · SSH"], ["Metrics store", "time series"], ["Thresholds", "per device"], ["Alert", "deduplicated", "warm"], ["Remediate", "whitelisted", "hi"]])}
      ${curve("M710 164 C710 240 90 240 90 166", "hi", true)}
      ${text(400, 246, "fix applied → device healthy again", { size: 11.5, weight: 600, color: C.blue, anchor: "middle" })}
      ${spark}`);
  },
};

export function illustration(id) {
  const fn = draw[id];
  if (!fn) return null;
  ID = id;
  return fn();
}
