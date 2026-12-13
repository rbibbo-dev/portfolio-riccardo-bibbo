/* Logica del portfolio — nessuna dipendenza, nessuna chiamata di rete.
   I contenuti stanno in js/data.js.
   © Riccardo Bibbò. Tutti i diritti riservati: codice, testi, foto e design non sono riutilizzabili senza autorizzazione scritta. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Lingua ---------- */
  let lang = store.get("lang") || ((navigator.language || "it").toLowerCase().startsWith("it") ? "it" : "en");
  if (!Object.prototype.hasOwnProperty.call(I18N, lang)) lang = "it";
  const t = (k) => (I18N[lang][k] !== undefined ? I18N[lang][k] : k);
  const L = (o) => (o && typeof o === "object" && !Array.isArray(o) ? (o[lang] !== undefined ? o[lang] : o.it) : o);

  function applyI18n() {
    root.lang = lang;
    $$("[data-i18n]").forEach((e) => { const v = t(e.dataset.i18n); if (typeof v === "string") e.textContent = v; });
    $$("[data-i18n-aria]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.i18nAria)));
    $$("[data-i18n-ph]").forEach((e) => e.setAttribute("placeholder", t(e.dataset.i18nPh)));
    const d = lang === "it"
      ? "Portfolio di Riccardo Bibbò, Full-Stack Software Developer: Java, Spring Boot, React, Laravel, PHP, JavaScript, MySQL, MongoDB e DevOps."
      : "Portfolio of Riccardo Bibbò, Full-Stack Software Developer: Java, Spring Boot, React, Laravel, PHP, JavaScript, MySQL, MongoDB and DevOps.";
    $('meta[name="description"]').setAttribute("content", d);
  }

  function setLang(l) {
    if (!Object.prototype.hasOwnProperty.call(I18N, l)) return;
    lang = l; store.set("lang", l);
    applyI18n(); renderDynamic();
  }

  /* ---------- Tema ---------- */
  function setTheme(th) {
    root.setAttribute("data-theme", th); store.set("tema", th);
    $('meta[name="theme-color"]').setAttribute("content", th === "light" ? "#f5f3ee" : "#0a0c0f");
  }
  const toggleTheme = () => setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");

  /* ---------- Utilità ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(SITE.email); }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = SITE.email; ta.setAttribute("readonly", "");
      ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.append(ta); ta.select();
      try { document.execCommand("copy"); } catch (_) {} ta.remove();
    }
    toast(t("contact.copied"));
  }
  const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  const reveal = (els) => els.forEach((e) => { e.classList.add("reveal"); io.observe(e); });

  /* ---------- Hero: nome, ruoli, luogo ---------- */
  function scramble(node, text) {
    if (reduce) { node.textContent = text; return; }
    const chars = "!<>-_/[]{}=+*^?#01";
    let f = 0;
    (function tick() {
      let s = "", done = true;
      for (let i = 0; i < text.length; i++) {
        if (text[i] === " " || f >= i * 3 + 12) s += text[i];
        else { s += chars[(Math.random() * chars.length) | 0]; done = false; }
      }
      node.textContent = s; f++;
      if (!done) requestAnimationFrame(tick);
    })();
  }

  function typeRoles() {
    const node = $("#ruolo");
    if (reduce) { node.textContent = RUOLI[0]; return; }
    let i = 0, n = 0, del = false;
    (function step() {
      const word = RUOLI[i];
      n += del ? -1 : 1;
      node.textContent = word.slice(0, n);
      let wait = del ? 28 : 65;
      if (!del && n === word.length) { del = true; wait = 1800; }
      else if (del && n === 0) { del = false; i = (i + 1) % RUOLI.length; wait = 350; }
      setTimeout(step, wait);
    })();
  }

  /* ---------- Contatori ---------- */
  function animateCount(node, target) {
    if (reduce) { node.textContent = target; return; }
    const t0 = performance.now(), dur = 1300;
    (function f(now) {
      const p = Math.min(1, (now - t0) / dur);
      node.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  function setupCounters() {
    const vals = {
      cAnni: Math.max(1, new Date().getFullYear() - SITE.inizioFormazione),
      cOre: SITE.oreCorsiWeb,
      cModuli: (PERCORSO.find((p) => p.moduli) || { moduli: [] }).moduli.length,
      cTech: STACK.length
    };
    const o = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        Object.entries(vals).forEach(([id, v]) => animateCount($("#" + id), v));
        o.disconnect();
      });
    }, { threshold: 0.4 });
    o.observe($(".stats"));
  }

  /* ---------- Stack filtrabile ---------- */
  const fil = { g: "all", s: "all" };
  function chip(label, pressed, onClick) {
    const b = el("button", "", label); b.type = "button"; b.setAttribute("aria-pressed", String(pressed));
    b.addEventListener("click", onClick); return b;
  }
  function renderStack() {
    const fg = $("#fGroup"), fl = $("#fLevel");
    fg.replaceChildren(chip(t("stack.all"), fil.g === "all", () => { fil.g = "all"; renderStack(); }));
    Object.keys(GRUPPI).forEach((k) => fg.append(chip(L(GRUPPI[k]), fil.g === k, () => { fil.g = k; renderStack(); })));
    fl.replaceChildren(
      chip(t("stack.any"), fil.s === "all", () => { fil.s = "all"; renderStack(); }),
      chip(t("stack.done"), fil.s === 1, () => { fil.s = 1; renderStack(); }),
      chip(t("stack.now"), fil.s === 0, () => { fil.s = 0; renderStack(); })
    );
    const list = STACK.filter((x) => (fil.g === "all" || x.g === fil.g) && (fil.s === "all" || x.s === fil.s));
    const ul = $("#tags"); ul.replaceChildren();
    list.forEach((x, i) => {
      const li = el("li", x.s ? "" : "now");
      li.style.animationDelay = Math.min(i * 25, 500) + "ms";
      li.append(document.createTextNode(x.n));
      if (fil.g === "all") li.append(el("small", "", L(GRUPPI[x.g])));
      li.title = x.s ? t("stack.done") : t("stack.now");
      ul.append(li);
    });
    $("#fCount").textContent = `${list.length} ${t("stack.count")}`;
  }

  /* ---------- Timeline ---------- */
  function renderTimeline() {
    const tl = $("#tl"); const fill = $("#tlFill");
    tl.replaceChildren(fill);
    PERCORSO.forEach((p) => {
      const it = el("article", "tl-item");
      const meta = el("div", "tl-meta mono");
      meta.append(el("span", "", p.anni), el("span", "", p.luogo));
      if (p.stato === "now") meta.append(el("span", "badge", t("path.now")));
      it.append(meta, el("h3", "", L(p.titolo)), el("p", "tl-ente", p.ente));
      if (p.moduli) {
        it.append(el("p", "mods-title", t("path.modules")));
        const g = el("div", "mods");
        p.moduli.forEach((m, i) => {
          const d = el("details"); const s = el("summary", "", L(m.t));
          s.dataset.n = String(i + 1).padStart(2, "0");
          d.append(s, el("p", "", L(m.d))); g.append(d);
        });
        it.append(g);
      }
      if (p.righe) {
        const ul = el("ul", "rows"); L(p.righe).forEach((r) => ul.append(el("li", "", r))); it.append(ul);
      }
      tl.append(it);
    });
    reveal($$(".tl-item", tl));
    updateTl();
  }
  function updateTl() {
    const tl = $("#tl"), r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height));
    $("#tlFill").style.height = p * (r.height - 16) + "px";
  }
  let tick = false;
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { updateTl(); tick = false; }); } }, { passive: true });

  /* ---------- Progetti, contatti ---------- */
  function renderProjects() {
    const has = PROGETTI.length > 0;
    $("#progetti").hidden = !has; $("#navProgetti").hidden = !has;
    $("#cNum").textContent = has ? "05" : "04";
    if (!has) return;
    const g = $("#projGrid"); g.replaceChildren();
    PROGETTI.forEach((p) => {
      const c = el("article", "card glow proj");
      if (p.immagine) { const im = el("img"); im.src = p.immagine; im.alt = p.nome; im.loading = "lazy"; im.width = 1200; im.height = 750; c.append(im); }
      const b = el("div", "body"); b.append(el("h3", "", p.nome), el("p", "", L(p.descrizione) || ""));
      const st = el("div", "stack"); (p.tecnologie || []).forEach((x) => st.append(el("span", "", x))); b.append(st);
      const ln = el("div", "links2");
      [["codice", "proj.code"], ["demo", "proj.demo"]].forEach(([k, lab]) => {
        const u = safeUrl(p[k]); if (!u) return;
        const a = el("a", "", t(lab) + " ↗"); a.href = u; a.target = "_blank"; a.rel = "noopener"; ln.append(a);
      });
      b.append(ln); c.append(b); g.append(c);
    });
    reveal($$(".proj", g));
  }

  function renderContacts() {
    const m = $("#mailBig"); m.href = "mailto:" + SITE.email; m.textContent = SITE.email;
    $("#telBtn").href = "tel:" + SITE.telefono.replace(/\s/g, "");
    $("#waBtn").href = "https://wa.me/" + SITE.whatsapp;
    [["github", "ghBtn"], ["linkedin", "liBtn"]].forEach(([k, id]) => {
      const u = safeUrl(SITE[k]); const b = $("#" + id); b.hidden = !u; if (u) b.href = u;
    });
    $("#luogo").textContent = SITE.luogo;
    $("#anno").textContent = new Date().getFullYear();
  }

  function renderDynamic() { renderStack(); renderTimeline(); renderProjects(); renderContacts(); }

  /* ---------- Terminale ---------- */
  const out = $("#tOut"), tIn = $("#tIn");
  const hist = []; let hi = 0;
  function line(content, cls) {
    const d = el("div", "t-line " + (cls || ""));
    if (typeof content === "string") d.textContent = content; else d.append(...[].concat(content));
    out.append(d); out.scrollTop = out.scrollHeight; return d;
  }
  const link = (txt, href) => { const a = el("a", "", txt); a.href = href; if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; } return a; };

  const COMMANDS = {
    help() { t("term.help").forEach((l, i) => line(l, i ? "" : "t-ok")); },
    about() { line(t("hero.lead")); },
    skills(a) {
      const keys = a && Object.prototype.hasOwnProperty.call(GRUPPI, a) ? [a] : Object.keys(GRUPPI);
      keys.forEach((k) => {
        line(L(GRUPPI[k]), "t-dim");
        line(STACK.filter((x) => x.g === k).map((x) => el("span", "t-tag" + (x.s ? "" : " now"), x.n)));
      });
      if (!a) line(Object.keys(GRUPPI).join(" · "), "t-dim");
    },
    edu() { PERCORSO.forEach((p) => line(`${p.anni}  ${p.ente} — ${L(p.titolo)}${p.stato === "now" ? "  [" + t("path.now") + "]" : ""}`)); },
    projects() {
      if (!PROGETTI.length) return line(t("term.noProj"), "t-dim");
      PROGETTI.forEach((p) => line(`• ${p.nome} — ${(p.tecnologie || []).join(", ")}`));
    },
    contact() {
      line(["email    ", link(SITE.email, "mailto:" + SITE.email)]);
      line(["telefono ", link(SITE.telefono, "tel:" + SITE.telefono.replace(/\s/g, ""))]);
      line(["whatsapp ", link("wa.me/" + SITE.whatsapp, "https://wa.me/" + SITE.whatsapp)]);
      line("luogo    " + SITE.luogo);
    },
    cv() { line(t("term.cv"), "t-ok"); $("#cvBtn").click(); },
    theme(a) {
      const th = a === "light" || a === "dark" ? a : root.getAttribute("data-theme") === "light" ? "dark" : "light";
      setTheme(th); line(`${t("term.theme")} ${th}`, "t-ok");
    },
    lang(a) {
      const l = a === "it" || a === "en" ? a : lang === "it" ? "en" : "it";
      setLang(l); line(`${t("term.lang")} ${l}`, "t-ok");
    },
    ls() { line($$("main section[id]").filter((s) => !s.hidden).map((s) => s.id).join("  "), "t-dim"); },
    clear() { out.replaceChildren(); }
  };
  COMMANDS.whoami = COMMANDS.about; COMMANDS.stack = COMMANDS.skills; COMMANDS.formazione = COMMANDS.edu;
  COMMANDS.contatti = COMMANDS.contact; COMMANDS.progetti = COMMANDS.projects; COMMANDS["?"] = COMMANDS.help;

  function run(raw) {
    const txt = raw.trim(); if (!txt) return;
    line(txt, "t-cmd");
    const [cmd, ...args] = txt.toLowerCase().split(/\s+/);
    if (cmd === "sudo") return line(t("term.sudo"), "t-dim");
    if (Object.prototype.hasOwnProperty.call(COMMANDS, cmd)) COMMANDS[cmd](args[0]);
    else line(`${cmd}: ${t("term.unknown")}`, "t-dim");
  }

  function setupTerminal() {
    line(t("term.welcome"), "t-ok");
    $("#tForm").addEventListener("submit", (e) => {
      e.preventDefault(); const v = tIn.value;
      if (v.trim()) { hist.push(v); hi = hist.length; }
      run(v); tIn.value = "";
    });
    tIn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && hist.length) { e.preventDefault(); hi = Math.max(0, hi - 1); tIn.value = hist[hi]; }
      else if (e.key === "ArrowDown" && hist.length) { e.preventDefault(); hi = Math.min(hist.length, hi + 1); tIn.value = hist[hi] || ""; }
      else if (e.key === "Tab") {
        const m = Object.keys(COMMANDS).filter((c) => c.startsWith(tIn.value.toLowerCase()) && tIn.value);
        if (m.length === 1) { e.preventDefault(); tIn.value = m[0]; }
      }
    });
    const sg = $("#tSugg");
    ["help", "about", "skills", "edu", "contact"].forEach((c) => {
      const b = el("button", "", c); b.type = "button";
      b.addEventListener("click", () => run(c)); sg.append(b);
    });
  }

  /* ---------- Command palette (Ctrl/⌘ + K) ---------- */
  const pal = $("#pal"), palIn = $("#palIn"), palList = $("#palList");
  let palItems = [], palSel = 0;
  function palBuild() {
    const secs = [["home", "Home"], ["stack", t("nav.stack")], ["percorso", t("nav.percorso")], ["profilo", t("nav.profilo")]];
    if (PROGETTI.length) secs.push(["progetti", t("nav.progetti")]);
    secs.push(["contatti", t("nav.contatti")]);
    return [
      { g: t("pal.nav"), items: secs.map(([id, label]) => ({ label, hint: "#" + id, run: () => { location.hash = id; } })) },
      { g: t("pal.act"), items: [
        { label: t("pal.theme"), hint: "theme", run: toggleTheme },
        { label: t("pal.lang"), hint: "lang", run: () => setLang(lang === "it" ? "en" : "it") },
        { label: t("pal.cv"), hint: "cv", run: () => $("#cvBtn").click() },
        { label: t("pal.mail"), hint: "email", run: copyEmail }
      ] }
    ];
  }
  function palRender() {
    const q = palIn.value.trim().toLowerCase();
    palList.replaceChildren(); palItems = [];
    palBuild().forEach((grp) => {
      const f = grp.items.filter((i) => !q || (i.label + " " + i.hint).toLowerCase().includes(q));
      if (!f.length) return;
      const h = el("li", "group", grp.g); h.setAttribute("role", "presentation"); palList.append(h);
      f.forEach((i) => {
        const li = el("li"); li.setAttribute("role", "option"); li.id = "po" + palItems.length;
        li.append(document.createTextNode(i.label), el("small", "", i.hint));
        li.addEventListener("click", () => palRun(i));
        li.addEventListener("pointermove", () => palSelect(palItems.findIndex((x) => x.li === li)));
        palItems.push({ li, i }); palList.append(li);
      });
    });
    if (!palItems.length) { const e = el("li", "empty", t("pal.empty")); palList.append(e); }
    palSelect(0);
  }
  function palSelect(n) {
    if (!palItems.length) return;
    palSel = (n + palItems.length) % palItems.length;
    palItems.forEach((x, k) => x.li.setAttribute("aria-selected", String(k === palSel)));
    palIn.setAttribute("aria-activedescendant", palItems[palSel].li.id);
    palItems[palSel].li.scrollIntoView({ block: "nearest" });
  }
  function palRun(i) { pal.close(); i.run(); }
  function palOpen() { palIn.value = ""; palRender(); if (!pal.open) pal.showModal(); palIn.focus(); }
  function setupPalette() {
    $("#palBtn").addEventListener("click", palOpen);
    addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.open ? pal.close() : palOpen(); } });
    palIn.addEventListener("input", palRender);
    palIn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); palSelect(palSel + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); palSelect(palSel - 1); }
      else if (e.key === "Enter" && palItems[palSel]) { e.preventDefault(); palRun(palItems[palSel].i); }
    });
    pal.addEventListener("click", (e) => { if (e.target === pal) pal.close(); });
  }

  /* ---------- Scroll spy + glow ---------- */
  function setupSpy() {
    const links = new Map($$(".links a").map((a) => [a.getAttribute("href").slice(1), a]));
    const spy = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { links.forEach((a) => a.classList.remove("on")); const a = links.get(e.target.id); if (a) a.classList.add("on"); } });
    }, { rootMargin: "-40% 0px -55% 0px" });
    $$("main section[id]").forEach((s) => spy.observe(s));
  }
  document.addEventListener("pointermove", (e) => {
    const g = e.target.closest && e.target.closest(".glow"); if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty("--mx", e.clientX - r.left + "px"); g.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });

  /* ---------- Avvio ---------- */
  $("#themeBtn").addEventListener("click", toggleTheme);
  $("#langBtn").addEventListener("click", () => setLang(lang === "it" ? "en" : "it"));
  $("#copyBtn").addEventListener("click", copyEmail);

  applyI18n();
  renderDynamic();
  reveal($$(".stats, .sec > h2, .grid3 .card, .term"));
  setupCounters(); setupTerminal(); setupPalette(); setupSpy();
  scramble($("#nome"), SITE.nome);
  typeRoles();
  setTheme(root.getAttribute("data-theme"));
})();
