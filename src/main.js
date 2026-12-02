import { profile, expertise, experience, honors, education, projects, publications, principles, chapters, techIcons, skillGrid } from "./data.js";

const $ = (s, r = document) => r.querySelector(s);
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const DEVICON = (p) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${p}.svg`;

const STAR = `<span class="star" aria-hidden="true"><svg viewBox="0 0 100 100"><path fill="currentColor" d="M50 0C51.5 36 56 47 100 50C56 53 51.5 64 50 100C48.5 64 44 53 0 50C44 47 48.5 36 50 0Z"/></svg></span>`;
const ICON = {
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5Z"/></svg>`,
  scholar: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 1 9l11 7 9-5.7V17h2V9L12 2Zm-6 11.2V17c0 1.7 2.7 4 6 4s6-2.3 6-4v-3.8l-6 3.8-6-3.8Z"/></svg>`,
  code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></svg>`,
  arrow: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
};

const sig = () => `<div class="sig"><span>${esc(profile.name)}</span><span>Portfolio 2026</span></div>`;
const marquee = (rev = false) => {
  const unit = `<span>${esc(profile.name)} ${STAR}</span><span>Portfolio 2026 ${STAR}</span>`;
  const run = unit.repeat(6);
  return `<div class="marquee${rev ? " rev" : ""}" aria-hidden="true"><div class="marquee-track">${run}${run}</div></div>`;
};
const tile = (name) => techIcons[name]
  ? `<div class="icon-tile" data-tip="${esc(name)}"><img src="${DEVICON(techIcons[name])}" alt="${esc(name)}" loading="lazy" onerror="this.parentNode.outerHTML='<span class=&quot;chip&quot;>${esc(name)}</span>'"/></div>`
  : `<span class="chip">${esc(name)}</span>`;

/* ───────── NAV ───────── */
const nav = `
<nav class="nav" id="nav">
  <a class="brand" href="#top">NG ✦</a>
  <a class="opt" href="#about">About</a>
  <a class="opt" href="#work">Work</a>
  <a class="opt" href="#research">Research</a>
  <a class="opt" href="#contact">Contact</a>
  <a class="cta" href="${profile.resume}" target="_blank" rel="noopener">Resume ↗</a>
</nav>`;

/* ───────── HERO ───────── */
const hero = `
<header class="hero grain" id="top">
  <div class="wrap">
    <div class="hero-art reveal">
      <div class="hero-name">${esc(profile.name)}</div>
      <div class="hero-port">Port${STAR}</div>
      <div class="hero-row2">
        <div class="hero-vert"><span>Software</span><span>Engineer</span></div>
        <div class="hero-folio">folio</div>
      </div>
      <div class="hero-ver">2026 Version.</div>
    </div>
    <p class="lead hero-role" style="text-align:center;margin-top:26px;color:var(--navy)">I'm a <b id="role">${esc(profile.roles[0])}</b></p>
    <div class="hero-cta">
      <a class="btn btn-blue" href="#work">View my work ${ICON.arrow}</a>
      <a class="btn btn-ghost" href="${profile.resume}" target="_blank" rel="noopener">Download resume</a>
      <a class="btn btn-ghost" href="mailto:${profile.email}">Hire me</a>
    </div>
    ${sig()}
  </div>
</header>`;

/* ───────── ABOUT MODULE ───────── */
const about = `
<section class="about" id="about">
  <div class="wrap">
    <div class="about-grid">
      <div>
        <div class="photo reveal"><img src="${profile.photo}" alt="${esc(profile.name)}"/></div>

        <div class="block reveal">
          <h2 class="h-display">Contact ${STAR}</h2>
          <div class="contact-list">
            <a href="mailto:${profile.email}"><span class="ic">${ICON.mail}</span>${esc(profile.email)}</a>
            <a href="${profile.links.github}" target="_blank" rel="noopener"><span class="ic">${ICON.github}</span>github.com/${profile.githubUser}</a>
            <a href="${profile.links.linkedin}" target="_blank" rel="noopener"><span class="ic">${ICON.linkedin}</span>linkedin.com/in/nagarjun-gowda-k-n</a>
            <a href="${profile.links.scholar}" target="_blank" rel="noopener"><span class="ic">${ICON.scholar}</span>Google Scholar</a>
            <a href="${profile.links.leetcode}" target="_blank" rel="noopener"><span class="ic">${ICON.code}</span>leetcode.com/u/${profile.leetcodeUser}</a>
          </div>
        </div>

        <div class="block reveal">
          <h2 class="h-display">Expertise ${STAR}</h2>
          <ul class="bullets">${expertise.map((e) => `<li>${esc(e.title)}</li>`).join("")}
            <li>Backend & Distributed Systems</li><li>LLM Evaluation & RAG</li><li>Post-Quantum Cryptography</li></ul>
        </div>

        <div class="block reveal">
          <h2 class="h-display">Technical Skills ${STAR}</h2>
          <div class="icon-grid">${skillGrid.map(tile).join("")}</div>
          <div class="chips">${["XGBoost", "GraphSAGE", "SHAP", "Conformal Prediction", "FAISS", "Qiskit", "ML-KEM / ML-DSA", "Flink", "LaTeX", "Linux"].map((c) => `<span class="chip">${c}</span>`).join("")}</div>
        </div>
      </div>

      <div>
        <div class="block reveal">
          <h2 class="h-display">About Me ${STAR}</h2>
          <p class="lead">I'm <strong>${esc(profile.name)}</strong>, a software engineer working across backend systems, machine learning, AI and quantum-safe security. ${esc(profile.headline)}</p>
          ${profile.about.map((p) => `<p class="lead" style="font-weight:400">${esc(p)}</p>`).join("")}
        </div>

        <div class="block reveal">
          <h2 class="h-display">Education ${STAR}</h2>
          <div class="edu-item">
            <p>${esc(education.degree)}</p>
            <p>${esc(education.school)}</p>
            <p>${esc(education.dates)}</p>
            <p class="muted">${esc(education.grade)} · ${esc(education.school2)}</p>
            <div class="chips">${education.coursework.map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div>
          </div>
        </div>

        <div class="block reveal">
          <h2 class="h-display">Experience ${STAR}</h2>
          ${experience.map((x) => `
            <div class="exp-item">
              <div class="exp-head"><b>${esc(x.dates)}</b> | ${esc(x.role)}</div>
              <div class="exp-org">${esc(x.org)} (${esc(x.place)})</div>
              <ul class="bullets sm">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            </div>`).join("")}
        </div>

        <div class="block reveal">
          <h2 class="h-display">Honors ${STAR}</h2>
          <div class="honors">${honors.map((h) => `<div class="honor"><b>${esc(h.title)}</b><span>${esc(h.text)}</span></div>`).join("")}</div>
        </div>
      </div>
    </div>

    <div class="stats reveal">${profile.stats.map((s) => `<div><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>
    ${sig()}
  </div>
</section>`;

/* ───────── PROJECT MODULES ───────── */
const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
const paperFor = (p) => p.paper && publications.find((x) => x.title.startsWith(p.paper));
let moduleIndex = 0;

function projectModule(p) {
  const flip = moduleIndex++ % 2 === 1;
  const paper = paperFor(p);
  const swatches = `
    <div class="swatches">
      <div><b>${esc(p.metric[0])}</b><span>${esc(p.metric[1])}</span></div>
      <div><b>${p.stack.length}</b><span>technologies</span></div>
      <div><small>Track</small><span style="font-size:13px;font-weight:600">${p.tags.map(esc).join(" · ")}</span></div>
      <div><small>Status</small><span style="font-size:13px;font-weight:600">Open source</span></div>
    </div>`;
  const flow = `<div class="flow"><h4>Architecture ${STAR}</h4><ol>${p.architecture.map((a) => `<li>${esc(a)}</li>`).join("")}</ol></div>`;
  const visual = p.image
    ? `<div class="shot"><img src="${p.image}" alt="${esc(p.title)} screenshot" loading="lazy" onerror="const s=this.closest('.shot');s.nextElementSibling.hidden=false;s.remove()"/></div><div hidden>${flow}</div>${swatches}`
    : `${flow}${swatches}`;

  return `
  <section class="module${flip ? " flip" : ""}">
    <div class="wrap">
      <div class="mod-grid">
        <div class="mod-text reveal">
          <h3 class="h-display">${esc(p.title)}</h3>
          <div class="mod-sub">${esc(p.subtitle)}</div>
          <p class="lead">${esc(p.summary)}</p>
          <p class="lead" style="font-weight:400"><strong>Key results:</strong> ${esc(p.impact.slice(0, 2).join(" "))}</p>
          <div class="mod-label">Tech Stack</div>
          <div class="stack">${p.stack.map(tile).join("")}</div>
          <div class="code-row">
            <a class="code-box" href="${p.code}" target="_blank" rel="noopener"><span class="qr">${ICON.github}</span><span>Open on GitHub<br/>to view the<br/>full project</span></a>
            ${paper ? `<a class="code-box" href="${paper.url || "#research"}" target="_blank" rel="noopener"><span class="qr" style="background:var(--blue)">${ICON.doc}</span><span>Read the<br/>paper<br/>(${esc(paper.status)})</span></a>` : ""}
          </div>
          <div class="cs-btn"><button class="btn btn-blue" data-case="${p.id}">Read case study ${ICON.arrow}</button></div>
        </div>
        <div class="mod-visual reveal">${visual}</div>
      </div>
      ${sig()}
    </div>
  </section>`;
}

const work = chapters.map((c) => `
  ${c.no !== "01" ? marquee(c.no === "03") : ""}
  <div class="band" ${c.no === "01" ? 'id="work"' : ""}>
    <h2>${c.title.map(esc).join("<br/>")}</h2>
    <div class="num" aria-hidden="true">${c.no}</div>
  </div>
  ${c.projects.map((id) => byId[id]).filter(Boolean).map(projectModule).join("")}
`).join("");

/* ───────── PUBLICATIONS ───────── */
const count = (s) => publications.filter((p) => p.status === s).length;
const pubs = `
${marquee()}
<div class="band" id="research"><h2>Research &<br/>Publications</h2><div class="num" aria-hidden="true">0${chapters.length + 1}</div></div>
<section class="pubs">
  <div class="wrap">
    <div class="pub-intro">
      <div class="reveal">
        <h3 class="h-display">Publications ${STAR}</h3>
        <div class="pub-counts">
          <div><b>${count("Published")}</b><span>IEEE Xplore</span></div>
          <div><b>${count("Accepted")}</b><span>Accepted</span></div>
          <div><b>${publications.length - count("Published") - count("Accepted")}</b><span>Under review</span></div>
        </div>
      </div>
      <div class="reveal">
        <p class="lead">Research is how I learned to measure systems honestly. I'm first author on every paper, covering conformal prediction, drift detection, explainable intrusion and fraud detection, efficient deep learning and quantum graph learning.</p>
        <p class="lead" style="font-weight:400">The same habits carry into my engineering work: fixed seeds, multi-seed runs, bootstrap confidence intervals, and negative results reported rather than dropped.</p>
      </div>
    </div>
    <div class="pub-grid">
      ${publications.map((p, i) => `
        <article class="pub reveal">
          <div class="meta"><span class="no">${String(i + 1).padStart(2, "0")}</span><span class="status ${p.status.split(" ")[0]}">${esc(p.status)}</span></div>
          <h3>${esc(p.title)}</h3>
          <div class="auth">${esc(p.authors)}</div>
          <div class="venue">${esc(p.venue)}</div>
          ${p.url ? `<a class="read" href="${p.url}" target="_blank" rel="noopener">Read paper ↗</a>` : `<span class="auth" style="font-style:italic">Link coming soon</span>`}
        </article>`).join("")}
    </div>
    ${sig()}
  </div>
</section>`;

/* ───────── HOW I WORK ───────── */
const how = `
<section class="work">
  <div class="wrap">
    <h3 class="h-display reveal">How I Work ${STAR}</h3>
    <div class="principles">
      ${principles.map((p) => `<div class="principle reveal"><h3>${esc(p.title)}</h3><ul class="bullets sm">${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}
    </div>
    <h3 class="h-display reveal" style="margin-top:60px">Live on GitHub ${STAR}</h3>
    <div class="gh reveal" id="gh">
      <div><b data-k="public_repos">—</b><span>Repositories</span></div>
      <div><b data-k="stars">—</b><span>Stars earned</span></div>
      <div><b data-k="followers">—</b><span>Followers</span></div>
      <div><b data-k="langs">—</b><span>Languages</span></div>
    </div>
    <p class="gh-note">Pulled live from the GitHub API · <a href="${profile.links.github}" target="_blank" rel="noopener" style="text-decoration:underline">github.com/${profile.githubUser}</a></p>
    ${sig()}
  </div>
</section>`;

/* ───────── THANKS / CONTACT ───────── */
const thanks = `
${marquee()}
<section class="thanks grain" id="contact">
  ${STAR.replace('class="star"', 'class="star big"')}
  <h2>Thanks for watching</h2>
  <p class="lead">Open to <strong>SDE, ML, AI and Quantum</strong> roles for 2027. If you're building something that has to be right, let's talk.</p>
  <div class="hero-cta">
    <a class="btn btn-blue" href="mailto:${profile.email}">${esc(profile.email)}</a>
    <a class="btn btn-ghost" href="${profile.resume}" target="_blank" rel="noopener">Resume (PDF)</a>
  </div>
  <div class="by">by <b>${esc(profile.name)}</b></div>
  <div class="rights">Portfolio 2026 – All rights are reserved</div>
</section>
<footer class="endbar">
  <a class="circle" href="mailto:${profile.email}" aria-label="Email me">${ICON.mail}</a>
  <h3>Let's work together</h3>
  <div class="socials">
    <a href="${profile.links.github}" target="_blank" rel="noopener">GitHub</a>
    <a href="${profile.links.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
    <a href="${profile.links.scholar}" target="_blank" rel="noopener">Google Scholar</a>
    <a href="${profile.links.leetcode}" target="_blank" rel="noopener">LeetCode</a>
  </div>
  <small>${esc(profile.location)} · © ${new Date().getFullYear()} ${esc(profile.name)}</small>
</footer>`;

const modal = `<div class="modal" id="modal" role="dialog" aria-modal="true"><div class="modal-card" id="modal-card"></div></div>`;

/* ───────── MOUNT ───────── */
$("#app").innerHTML = `${nav}<main class="sheet">${hero}${marquee()}${about}${work}${pubs}${how}${thanks}</main>${modal}`;

/* role typer */
(() => {
  const el = $("#role"); let i = 0;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(() => { i = (i + 1) % profile.roles.length; el.textContent = profile.roles[i]; }, 2400);
})();

/* reveal on scroll */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -60px 0px" });
document.querySelectorAll(".reveal").forEach((el) => { if (el.getBoundingClientRect().bottom < 0) el.classList.add("in"); else io.observe(el); });
addEventListener("hashchange", () => document.querySelectorAll(".reveal:not(.in)").forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in"); }));

/* nav hide on scroll down */
let lastY = 0;
addEventListener("scroll", () => { const y = scrollY; $("#nav").classList.toggle("hide", y > lastY && y > 300); lastY = y; }, { passive: true });

/* case-study modal */
const m = $("#modal");
const list = (arr, cls = "") => `<ul class="${cls}">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-case]");
  if (b) {
    const p = byId[b.dataset.case];
    $("#modal-card").innerHTML = `
      <div class="modal-head"><div class="num">${String(projects.indexOf(p) + 1).padStart(2, "0")}</div>
        <button class="modal-close" aria-label="Close" data-close>×</button>
        <h3>${esc(p.title)}</h3><p>${esc(p.subtitle)}</p></div>
      <div class="modal-body">
        <div><h4>Problem ${STAR}</h4><p>${esc(p.problem)}</p></div>
        <div><h4>Approach ${STAR}</h4>${list(p.approach)}</div>
        <div><h4>Architecture ${STAR}</h4>${list(p.architecture, "mono")}</div>
        <div><h4>Challenges ${STAR}</h4>${list(p.challenges)}</div>
        <div><h4>Impact ${STAR}</h4>${list(p.impact)}</div>
        <div><h4>Stack ${STAR}</h4><div class="stack">${p.stack.map(tile).join("")}</div></div>
        <div><a class="btn btn-blue" href="${p.code}" target="_blank" rel="noopener">View code on GitHub ${ICON.arrow}</a></div>
      </div>`;
    m.classList.add("open"); document.body.style.overflow = "hidden";
  }
  if (e.target === m || e.target.closest("[data-close]")) { m.classList.remove("open"); document.body.style.overflow = ""; }
});
addEventListener("keydown", (e) => { if (e.key === "Escape") { m.classList.remove("open"); document.body.style.overflow = ""; } });

/* live GitHub stats */
(async () => {
  try {
    const u = profile.githubUser;
    const [user, repos] = await Promise.all([
      fetch(`https://api.github.com/users/${u}`).then((r) => r.json()),
      fetch(`https://api.github.com/users/${u}/repos?per_page=100`).then((r) => r.json()),
    ]);
    const set = (k, v) => { const el = document.querySelector(`#gh [data-k="${k}"]`); if (el) el.textContent = v; };
    set("public_repos", user.public_repos ?? "—");
    set("followers", user.followers ?? "—");
    if (Array.isArray(repos)) {
      set("stars", repos.reduce((a, r) => a + (r.stargazers_count || 0), 0));
      set("langs", new Set(repos.map((r) => r.language).filter(Boolean)).size);
    }
  } catch { /* offline: keep dashes */ }
})();
