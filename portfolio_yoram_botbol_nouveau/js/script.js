/* Rendu du portfolio — ne pas modifier : le contenu est dans data.js */
(() => {
  const P = portfolio, pr = P.profil;
  const page = document.body.dataset.page;
  const titres = { stage1: "Stage 1", neurolink: "NeuroLink", stage2: "Stage 2" };

  /* Icônes (traits simples) */
  const I = {
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
    learn: '<path d="M4 5h11a3 3 0 0 1 3 3v12H7a3 3 0 0 1-3-3z"/><path d="M18 8h2v12"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
    doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    compare: '<rect x="3" y="5" width="7" height="14" rx="1.5"/><rect x="14" y="5" width="7" height="14" rx="1.5"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3 3 7 3s7-1.3 7-3"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    sync: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  };
  const ico = n => `<svg viewBox="0 0 24 24" class="ico" aria-hidden="true">${I[n] || I.spark}</svg>`;

  const nav = `
    <header class="nav">
      <a class="brand" href="index.html"><span class="dot"></span>${pr.prenom} <b>${pr.nom}</b></a>
      <nav>
        <a href="index.html#parcours" class="${page === "accueil" ? "on" : ""}">Parcours</a>
        ${P.ordre.map(id => `<a href="${id}.html" class="${page === id ? "on" : ""}">${titres[id]}</a>`).join("")}
        <a href="competences.html" class="${page === "competences" ? "on" : ""}">Compétences</a>
        <a href="projets.html" class="${page === "projets" ? "on" : ""}">Projets</a>
        <a href="contact.html" class="${page === "contact" ? "on" : ""}">Contact</a>
      </nav>
      <button id="theme" class="icon" aria-label="Changer le thème">☀</button>
    </header>`;

  const footer = `<footer class="foot"><span>© ${new Date().getFullYear()} ${pr.prenom} ${pr.nom}</span><span>BTS SIO option SLAM · ORT Montreuil</span></footer>`;

  const browser = (src, alt, cls = "") => `
    <figure class="browser ${cls}" data-zoom="${src}" data-cap="${alt}">
      <div class="browser-bar"><i></i><i></i><i></i></div>
      <img src="${src}" alt="${alt}" loading="lazy">
    </figure>`;

  /* ---------- ACCUEIL ---------- */
  function accueil() {
    return `
    <section class="hero wrap">
      <div class="term-card">
        <div class="term-bar"><i></i><i></i><i></i><span>profil.java</span></div>
        <img class="photo" src="${pr.photo}" alt="Photo de ${pr.prenom} ${pr.nom}">
        <pre class="term" id="term" aria-label="Code : classe Etudiant, formation BTS SIO SLAM, école ORT Montreuil"></pre>
      </div>
      <div>
        <p class="eyebrow">${pr.statut}</p>
        <h1>${pr.prenom} ${pr.nom}</h1>
        <p class="role">${pr.titre}</p>
        <p class="lead">${pr.accroche}</p>
        <div class="actions">
          <a class="btn primary" href="#parcours">Voir mon parcours ↓</a>
          <button class="btn cv-dl" type="button">⬇ Télécharger mon CV</button>
        </div>
      </div>
    </section>

    <section class="wrap block">
      <h2 class="reveal"><span class="num">01</span>Qui je suis</h2>
      <div class="cards3">${P.moi.map((m, i) => `
        <article class="card reveal" style="--d:${i * 90}ms">${ico(m.icone)}<h3>${m.titre}</h3><p>${m.texte}</p></article>`).join("")}
      </div>
      <div class="chips center reveal">${P.moiPlus.map(x => `<span>${x}</span>`).join("")}</div>
    </section>

    <section class="wrap block" id="parcours">
      <h2 class="reveal"><span class="num">02</span>Mon parcours</h2>
      <ol class="frise reveal">
        ${P.chronologie.map(e => `<li class="${e.page ? "key" : ""}">${e.page ? `<a href="${e.page}.html">` : "<div>"}<i></i><span class="date">${e.date}</span><b>${e.titre}</b>${e.page ? "</a>" : "</div>"}</li>`).join("")}
      </ol>

    </section>

`;
  }

  const competences = () => `
    <section class="wrap block page">
      <p class="eyebrow">Savoir-faire</p><h1 class="page-title">Compétences</h1>
      <div class="skills">${P.competences.map((c, i) => `
        <div class="skill-group reveal" style="--d:${i * 80}ms"><h3>${c.cat}</h3>
          <div class="tiles">${c.items.map(x => `<span class="tile">${i < 2 ? `<b>${x.replace(/[^A-Za-zÀ-ÿ]/g, "").slice(0, 2)}</b>` : ""}${x}</span>`).join("")}</div>
        </div>`).join("")}
      </div>
    </section>

`;
  const projets = () => `
    <section class="wrap block page">
      <p class="eyebrow">Démonstrations</p><h1 class="page-title">Projets à lancer</h1><p class="sub">Le code de chaque projet et les commandes pour le lancer en direct.</p>
      <div class="demos">${P.demos.map((d, n) => `
        <article class="demo reveal" style="--d:${n * 90}ms">
          <div class="demo-img">${d.image ? `<img src="${d.image}" alt="" loading="lazy">` : `<div class="thumb-empty">${ico("code")}<span>Application JavaFX</span></div>`}</div>
          <div class="demo-body">
            <p class="eyebrow">${d.contexte}</p>
            <h3>${d.nom}</h3>
            <details><summary>Commandes de lancement</summary>
              <div class="cmd"><pre id="cmd${n}">${d.commandes.join("\n")}</pre><button class="copy" data-copy="cmd${n}">Copier</button></div>
              <p class="note">${d.note}</p>
            </details>
            <a class="btn small" href="${d.github}" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
        </article>`).join("")}
      </div>
    </section>

`;

  const contact = () => `
    <section class="wrap page contact-page">
      <div class="c-card reveal">
        <div class="c-head">
        <img class="c-photo" src="${pr.photo}" alt="Photo de ${pr.prenom} ${pr.nom}">
        <p class="eyebrow">Contact</p>
        <h1 class="page-title">${pr.prenom} ${pr.nom}</h1>
        <p class="sub">${pr.titre}<br>${pr.statut}</p>
        </div>
        <div class="c-right">
        <div class="c-links">
          <a class="c-item" href="mailto:${pr.email}">${ico("mail")}<span><small>E-mail</small><b>${pr.email}</b></span></a>
          <a class="c-item" href="${pr.github}" target="_blank" rel="noopener">${ico("code")}<span><small>GitHub</small><b>${pr.github.replace("https://", "")}</b></span></a>
          ${pr.linkedin ? `<a class="c-item" href="${pr.linkedin}" target="_blank" rel="noopener">${ico("globe")}<span><small>LinkedIn</small><b>Mon profil</b></span></a>` : ""}
          <button class="c-item cv-dl" type="button">${ico("download")}<span><small>CV</small><b>Télécharger en PDF</b></span></button>
        </div>
        <div class="c-goal">${ico("cap")}<p><b>Mon objectif</b>${P.conclusion}</p></div>
        </div>
      </div>
    </section>`;

  /* Schéma d'architecture NeuroLink */
  const archi = `
    <div class="archi reveal">
      <div class="a-users"><span>Personnel de la clinique</span><span>Patients &amp; médecins</span><span>NeuroLink Corp</span></div>
      <div class="a-apps">
        <div class="a-box">${ico("code")}<b>Poste clinique</b><small>Java · JavaFX</small></div>
        <div class="a-box main">${ico("globe")}<b>Portail web</b><small>Symfony · PHP</small></div>
        <div class="a-box ext">${ico("sync")}<b>API maison mère</b><small>Fournie, pas développée par nous</small></div>
      </div>
      <div class="a-arrow"><span>▼</span><span>▼</span><span>▼</span></div>
      <div class="a-db">${ico("db")}<b>Base MariaDB commune</b><small>lancée avec Docker</small></div>
    </div>`;

  /* ---------- PAGE D'ÉTAPE ---------- */
  function etape(id) {
    const d = P.pages[id];
    const i = P.ordre.indexOf(id);
    const prev = P.ordre[i - 1], next = P.ordre[i + 1];
    const pager = `
      <nav class="pager">
        ${prev ? `<a href="${prev}.html">← ${titres[prev]}</a>` : `<a href="index.html#parcours">← Parcours</a>`}
        ${next ? `<a href="${next}.html" class="next">${titres[next]} →</a>` : `<a href="contact.html" class="next">Contact →</a>`}
      </nav>`;

    if (d.aVenir) return `
      <div class="wrap page">
        <a class="back" href="index.html#parcours">← Retour au parcours</a>
        <div class="soon reveal">${ico("clock")}<p class="eyebrow">${d.tag}</p><h1 class="page-title">${d.titre}</h1><p class="sub">${d.sousTitre}</p><span class="pill">À venir</span></div>
        ${pager}
      </div>`;

    const groupes = d.galerie[0] && d.galerie[0].items ? d.galerie : [{ titre: "En images", items: d.galerie }];
    const tabs = [
      { nom: "Présentation", html: `
        <div class="pres ${d.archi ? "two" : ""}">
          <div class="pres-left">
            ${d.tuteur ? `<div class="tuteur"><h3>Mon tuteur</h3><p>${d.tuteur.texte} Son GitHub : <a href="${d.tuteur.github}" target="_blank" rel="noopener">@${d.tuteur.github.split("/").pop()} ↗</a></p></div>` : ""}
            ${d.archi ? archi : ""}
          </div>
          <div class="pres-right">
            <div class="card problem"><span class="tagline">Difficulté</span><p>${d.defi.probleme}</p></div>
            <div class="card solution"><span class="tagline">Solution</span><p>${d.defi.solution}</p></div>
            <blockquote class="bilan">${d.bilan}</blockquote>
          </div>
        </div>` },
      ...(d.applis ? [{ nom: "Les 2 applications", html: `
        <div class="applis">${d.applis.map(a => `
          <article class="appli">
            <div class="ap-head">${ico(a.icone)}<div><h3>${a.nom}</h3><span>${a.techno}</span></div></div>
            <p class="ap-type">${a.type}</p>
            <p class="ap-pour"><b>Pour qui ?</b> ${a.pour}</p>
            <ul>${a.fait.map(f => `<li>${f}</li>`).join("")}</ul>
          </article>`).join("")}
        </div>
        <div class="ap-link">${ico("db")}<p>${d.lien2}</p></div>` }] : []),
      { nom: "Ce que j'ai fait", html: `
        <div class="cards">${d.cartes.map(([ic, t, s], k) => `<article class="card mini">${ico(ic)}<div><h3>${k + 1}. ${t}</h3><p>${s}</p></div></article>`).join("")}</div>
        <div class="chips tech">${d.techno.map(x => `<span>${x}</span>`).join("")}</div>` },
      ...groupes.map(g => ({ nom: g.titre.split(" — ")[0] === "En images" ? "En images" : g.titre, html: `
        ${g.note ? `<p class="g-note">${g.note}</p>` : ""}
        <div class="thumbs fit ${g.items.some(i => i[2] === "mobile") ? "st1" : g.items.length <= 4 ? "r1" : ""} ${g.items.length % 4 && g.items.length % 3 === 0 ? "c3" : ""}">${g.items.map(([src, cap, cls]) => `
          <figure class="th ${cls || ""}" data-zoom="${src}" data-cap="${cap}"><img src="${src}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join("")}
        </div>` }))
    ];
    return `
    <div class="wrap slide">
      <header class="s-head">
        <div class="s-title">
          <a class="back" href="index.html#parcours">← Parcours</a>
          <p class="eyebrow">${d.tag}</p>
          <h1 class="page-title">${d.titre}</h1>
          <p class="sub">${d.sousTitre}</p>
        </div>
        <div class="s-side">
          <div class="stats">${d.stats.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("")}</div>
          <div class="s-links">${d.liens.map(([n, u]) => `<a class="btn small" href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join("")}</div>
        </div>
      </header>
      <nav class="tabs" role="tablist"><span class="t-name">${d.titre}</span>${tabs.map((t, k) => `<button role="tab" class="tab ${k ? "" : "on"}" data-tab="${k}">${t.nom}</button>`).join("")}
        <span class="s-pager">
          ${prev ? `<a href="${prev}.html">← ${titres[prev]}</a>` : ""}
          ${next ? `<a href="${next}.html" class="next">${titres[next]} →</a>` : `<a href="contact.html" class="next">Contact →</a>`}
        </span>
      </nav>
      <div class="panels">${tabs.map((t, k) => `<section class="panel ${k ? "" : "on"}" data-panel="${k}">${t.html}</section>`).join("")}</div>
    </div>`;
  }

  document.getElementById("app").innerHTML = nav + `<main>${page === "accueil" ? accueil() : page === "competences" ? competences() : page === "projets" ? projets() : page === "contact" ? contact() : etape(page)}</main>` + footer +
    `<div class="lightbox" id="lb" hidden><button aria-label="Fermer">×</button><img alt=""><p></p></div>`;
  const noms = { ...titres, competences: "Compétences", projets: "Projets", contact: "Contact" };
  if (page !== "accueil") document.title = `${noms[page]} — ${pr.prenom} ${pr.nom}`;

  /* Onglets des pages d'étape (clic ou flèches du clavier) */
  const tabBtns = [...document.querySelectorAll(".tab")];
  const showTab = k => {
    tabBtns.forEach(b => b.classList.toggle("on", +b.dataset.tab === k));
    document.querySelector(".slide").classList.toggle("full", k > 0);
    document.querySelectorAll(".panel").forEach(p => p.classList.toggle("on", +p.dataset.panel === k));
  };
  tabBtns.forEach(b => b.addEventListener("click", () => showTab(+b.dataset.tab)));
  document.addEventListener("keydown", e => {
    if (!tabBtns.length || !document.getElementById("lb").hidden) return;
    const cur = tabBtns.findIndex(b => b.classList.contains("on"));
    if (e.key === "ArrowRight") showTab(Math.min(cur + 1, tabBtns.length - 1));
    if (e.key === "ArrowLeft") showTab(Math.max(cur - 1, 0));
  });

  /* Agrandir une image au clic */
  const lb = document.getElementById("lb");
  document.querySelectorAll("[data-zoom]").forEach(f => f.addEventListener("click", () => {
    lb.querySelector("img").src = f.dataset.zoom; lb.querySelector("p").textContent = f.dataset.cap; lb.hidden = false;
  }));
  lb.addEventListener("click", () => { lb.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

  /* Code tapé en direct sur l'accueil */
  const term = document.getElementById("term");
  if (term) {
    const code = [
      ["k", "public class "], ["c", "Etudiant"], ["", " {\n"],
      ["k", "  String "], ["", "nom = "], ["s", `"${pr.prenom} ${pr.nom}"`], ["", ";\n"],
      ["k", "  String "], ["", "formation = "], ["s", '"BTS SIO SLAM"'], ["", ";\n"],
      ["k", "  String "], ["", "ecole = "], ["s", '"ORT Montreuil"'], ["", ";\n"],
      ["k", "  String"], ["", "[] stack = {\n    "], ["s", '"Java"'], ["", ", "], ["s", '"PHP"'], ["", ", "], ["s", '"Symfony"'], ["", ",\n    "], ["s", '"Vue.js"'], ["", ", "], ["s", '"SQL"'], ["", "\n  };\n"],
      ["k", "  boolean "], ["", "rechercheAlternance = "], ["k", "true"], ["", ";\n}"]
    ];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cursor = document.createElement("span"); cursor.className = "cursor";
    if (reduce) {
      term.innerHTML = code.map(([c, s]) => `<span class="${c}">${s}</span>`).join("");
    } else {
      let i = 0, j = 0, span = null;
      term.appendChild(cursor);
      const tick = () => {
        if (i >= code.length) return;
        if (j === 0) { span = document.createElement("span"); span.className = code[i][0]; term.insertBefore(span, cursor); }
        const ch = code[i][1][j++];
        span.textContent += ch;
        if (j >= code[i][1].length) { i++; j = 0; }
        setTimeout(tick, ch === "\n" ? 120 : 18 + Math.random() * 30);
      };
      setTimeout(tick, 500);
    }
  }

  /* Téléchargement du CV : fonctionne en ligne, en local et dans l'aperçu Claude */
  let dlNs = null;
  if (window.claude && typeof window.claude.use === "function") {
    window.claude.use("downloads").then(ns => { dlNs = ns; }).catch(() => {});
  }
  const cvBlob = () => {
    const bin = atob(window.CV_PDF_BASE64 || "");
    const bytes = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
    return new Blob([bytes], { type: "application/pdf" });
  };
  const telechargerCV = async (btn) => {
    const nom = "CV_Yoram_Botbol.pdf";
    if (!window.CV_PDF_BASE64) { window.open(pr.cv, "_blank"); return; }
    const blob = cvBlob();
    if (dlNs) {
      try { await dlNs.save({ filename: nom, data: blob }); }
      catch (e) { if (e && e.code !== "declined") btn.textContent = "Téléchargement indisponible ici"; }
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = nom; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };
  document.querySelectorAll(".cv-dl").forEach(b => b.addEventListener("click", () => telechargerCV(b)));

  /* Boutons "Copier" des commandes */
  document.querySelectorAll(".copy").forEach(b => b.onclick = async () => {
    try { await navigator.clipboard.writeText(document.getElementById(b.dataset.copy).textContent); b.textContent = "Copié ✓"; }
    catch (e) { b.textContent = "Sélectionne le texte"; }
    setTimeout(() => b.textContent = "Copier", 1800);
  });

  /* Thème clair / sombre */
  const root = document.documentElement, btn = document.getElementById("theme");
  const apply = th => { root.dataset.theme = th; btn.textContent = th === "dark" ? "☀" : "☾"; };
  let th = "dark"; try { th = localStorage.getItem("theme") || "dark"; } catch (e) {}
  apply(th);
  btn.onclick = () => { const n = root.dataset.theme === "dark" ? "light" : "dark"; apply(n); try { localStorage.setItem("theme", n); } catch (e) {} };

  /* Apparition douce */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(e => io.observe(e));
})();
