import { subjects } from "./subjects.js";
import { load, render, inline, search, glossary, escapeHtml } from "./content.js";

const view = document.getElementById("view");
const input = document.getElementById("search");
const hitList = document.getElementById("hits");
const zoom = document.getElementById("zoom");
const link = (topic) => `#/${topic.subject.id}/${topic.slug}`;

/* Zuletzt gelesenes Thema je Fach, nur in diesem Browser. */
const KEY = "learning.last";
const last = (() => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } })();
function remember(topic) {
  last[topic.subject.id] = topic.slug;
  last.subject = topic.subject.id;
  try { localStorage.setItem(KEY, JSON.stringify(last)); } catch { /* ohne Speicher gilt es bis zum Neuladen */ }
}
const lastTopic = (subject) => subject.topics.find((t) => t.slug === last[subject.id]);

function show(name, title) {
  document.title = title;
  view.className = `${name}-view`;
  for (const a of document.querySelectorAll(".switch a")) a.dataset.view === name ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
}

/* Startseite: Decks wie in Lustre. Das offene wächst, die anderen weichen. */
function deck(subject) {
  const recent = lastTopic(subject);
  return `<section class="deck" data-id="${subject.id}" style="--color:${subject.color}">
    <button class="deck-closed"><span class="deck-title">${subject.name}</span><span>${subject.topics.length} Themen</span></button>
    <div class="deck-open">
      <a class="deck-head" href="#/${subject.id}" tabindex="-1"><h1 class="${subject.name.length > 12 ? "long" : ""}">${subject.name}</h1><p>${subject.note}</p></a>
      <div class="deck-controls">
        <p class="deck-info"><span>${subject.topics.length} Themen</span>${recent ? `<span>Zuletzt: ${recent.title}</span>` : ""}</p>
        <div class="deck-buttons">
          <a class="pill" href="#/${subject.id}/formeln">${subject.sheet.title}</a>
          <a class="pill" href="#/${subject.id}/glossar">Glossar</a>
          <a class="pill start" href="#/${subject.id}">${recent ? "Weiterlesen" : "Lesen"}</a>
        </div>
      </div>
    </div>
  </section>`;
}
function home() {
  show("home", "Strata");
  const decks = subjects.map(deck), rows = [decks.slice(0, 3), decks.slice(3, 6), decks.slice(6)];
  view.innerHTML = `<main class="decks">${rows.map((row, i) => `<div class="deck-row ${i === 2 ? "wide" : ""}">${row.join("")}</div>`).join("")}</main>`;
  openDeck(view.querySelector(`[data-id="${last.subject}"]`) ?? view.querySelector(".deck"));
}
function openDeck(node) {
  for (const other of view.querySelectorAll(".deck")) {
    const open = other === node;
    other.classList.toggle("open", open);
    other.querySelector(".deck-closed").inert = open;
    other.querySelector(".deck-open").inert = !open;
  }
  for (const row of view.querySelectorAll(".deck-row")) row.classList.toggle("open", row.contains(node));
}

view.addEventListener("click", (event) => {
  const closed = event.target.closest(".deck-closed");
  if (closed) {
    openDeck(closed.parentElement);
    if (event.detail === 0) closed.parentElement.querySelector(".start").focus();
    return;
  }
  if (event.target.closest("[data-print]")) return print();
  const image = event.target.closest(".figure-open")?.querySelector("img");
  if (!image) return;
  Object.assign(zoom.querySelector("img"), { src: image.src, alt: image.alt });
  zoom.showModal();
});
zoom.addEventListener("click", () => zoom.close());

const sidebar = (subject, current) => {
  const item = (href, name, active) => `<li><a href="${href}" ${active ? 'aria-current="page"' : ""}>${name}</a></li>`;
  return `<nav class="topics" aria-label="${subject.name}">
    <a class="topics-title" href="#/">${subject.name}</a>
    <ul class="topics-extra">${item(`#/${subject.id}/formeln`, subject.sheet.title, current === "sheet")}${item(`#/${subject.id}/glossar`, "Glossar", false)}</ul>
    <ul>${subject.topics.map((t) => item(link(t), t.title, t === current)).join("")}</ul>
  </nav>`;
};
function centerCurrent() {
  const list = view.querySelector(".topics"), current = list.querySelector("[aria-current]");
  list.scrollTop = current.offsetTop - list.clientHeight / 2;
}

function topicPage(topic, anchor) {
  const { subject } = topic;
  const at = subject.topics.indexOf(topic);
  const previous = subject.topics[at - 1], next = subject.topics[at + 1];
  remember(topic);
  show("topic", `${topic.title}, ${subject.name}`);
  view.style.setProperty("--color", subject.color);

  const body = render(topic.text);
  view.innerHTML = `${sidebar(subject, topic)}
    <main>
      <header class="topic-head"><h1 class="${topic.title.length > 16 ? "long" : ""}">${topic.title}</h1></header>
      <article></article>
      ${topic.related.length ? `<section class="related" id="querverweise"><h2>Hängt zusammen mit</h2><div class="related-tiles">
        ${topic.related.map(({ topic: other, reason }) => `<a href="${link(other)}" style="--color:${other.subject.color}"><small>${other.subject.name}</small><b>${other.title}</b><span>${reason}</span></a>`).join("")}</div></section>` : ""}
      <footer class="steps">
        ${previous ? `<a class="step" href="${link(previous)}"><small>Zurück</small>${previous.title}</a>` : ""}
        ${next ? `<a class="step next" href="${link(next)}"><small>Weiter</small>${next.title}</a>` : ""}
      </footer>
    </main>
    <nav class="toc" aria-label="Auf dieser Seite"><ul>
      ${[...body.querySelectorAll("h2")].map((h) => `<li><a href="${link(topic)}/${h.id}">${h.innerHTML}</a></li>`).join("")}
      ${topic.related.length ? `<li><a href="${link(topic)}/querverweise">Querverweise</a></li>` : ""}</ul></nav>`;
  view.querySelector("article").append(...body.childNodes);
  centerCurrent();
  scrollWideFormulas();
  document.fonts.ready.then(scrollWideFormulas);
  jump(anchor);
}

function sheetPage(subject) {
  show("topic", `${subject.sheet.title} ${subject.name}`);
  view.classList.add("sheet-view");
  view.style.setProperty("--color", subject.color);
  view.innerHTML = `${sidebar(subject, "sheet")}
    <main>
      <header class="topic-head sheet-head"><h1>${subject.sheet.title} <span class="print-only">${subject.name}</span></h1><button class="pill" data-print>Drucken</button></header>
      <div class="sheet">${subject.sheet.parts.map(({ title, topic, rows }) => `
        <section><h2>${topic ? `<a href="${link(topic)}">${title}</a>` : title}</h2>
          <dl>${rows.map(([name, formula]) => `<div>${name ? `<dt>${inline(name)}</dt>` : ""}<dd>${inline(formula.replace(/\$(?!\$)([^$]+)\$/g, "$$\\displaystyle $1$$"))}</dd></div>`).join("")}</dl></section>`).join("")}</div>
    </main>`;
  centerCurrent();
  scrollTo(0, 0);
}

/* Glossar wie die Liste in Lustre: Fächer als Leiste, Begriffe als Kacheln, gefiltert über die Suche oben. */
let filterTerms = null;
function glossaryPage(subject, anchor) {
  show("glossary", subject ? `Glossar ${subject.name}` : "Glossar");
  const tile = (href, name, count, active, color) => `<a class="class" href="${href}" ${active ? 'aria-current="page"' : ""} style="--color:${color}"><b>${name}</b><span>${count} Begriffe</span></a>`;
  view.innerHTML = `<main>
    <nav class="classes" aria-label="Fächer">${tile("#/glossar", "Alle", glossary.length, !subject, "#404040")}${subjects.map((s) => tile(`#/${s.id}/glossar`, s.name, glossary.filter((e) => e.subject === s).length, s === subject, s.color)).join("")}</nav>
    <dl class="terms"></dl><p class="none" hidden>Kein Begriff gefunden.</p></main>`;
  input.placeholder = "Begriff suchen";
  filterTerms = () => {
    const wanted = input.value.trim().toLowerCase();
    const found = glossary.filter((e) => (!subject || e.subject === subject) && `${e.term} ${e.meaning}`.toLowerCase().includes(wanted));
    view.querySelector(".terms").innerHTML = found.map((e) => `<div id="${e.slug}" style="--color:${e.subject.color}"><dt>${e.term}</dt><dd><span>${e.meaning}</span> <a href="${link(e.topic)}">${e.topic.title}</a></dd></div>`).join("");
    view.querySelector(".none").hidden = found.length > 0;
  };
  if (anchor) input.value = "";
  filterTerms();
  jump(anchor);
  if (anchor) document.getElementById(anchor)?.classList.add("found");
}

/* Lange Formeln im Fließtext bekommen auf schmalen Bildschirmen eine eigene, scrollbare Zeile. */
function scrollWideFormulas() {
  for (const formula of view.querySelectorAll("p .katex, li .katex")) {
    if (formula.closest(".katex-display, .table")) continue;
    if (formula.getBoundingClientRect().right > view.clientWidth) formula.classList.add("wide");
  }
}

function jump(anchor) {
  const target = anchor && document.getElementById(anchor);
  target ? target.scrollIntoView() : scrollTo(0, 0);
}

let shown = "";
function route() {
  const [, id, page, anchor] = location.hash.split("/");
  hitList.hidden = true;
  const before = shown;
  shown = "";
  if (filterTerms && id !== "glossar" && page !== "glossar") { filterTerms = null; input.value = ""; input.placeholder = "Suchen"; }
  if (id === "glossar") return glossaryPage(null, page);
  const subject = subjects.find((s) => s.id === id);
  if (!subject) return home();
  if (page === "formeln") return sheetPage(subject);
  if (page === "glossar") return glossaryPage(subject, anchor);
  const topic = subject.topics.find((t) => t.slug === page);
  if (!topic) return location.replace(link(lastTopic(subject) ?? subject.topics[0]));
  shown = `${id}/${page}`;
  before === shown ? jump(anchor) : topicPage(topic, anchor);
}

input.addEventListener("input", () => {
  if (filterTerms) return filterTerms();
  const query = input.value.trim();
  if (query.length < 2) { hitList.hidden = true; return; }
  const hits = search(query);
  hitList.innerHTML = hits.length
    ? hits.map((h) => {
      const subject = h.subject ?? h.topic.subject;
      const href = h.term ? `#/${subject.id}/glossar/${h.slug}` : `${link(h.topic)}${h.anchor ? "/" + h.anchor : ""}`;
      const name = h.term ? `${h.term} (Glossar)` : h.topic.title + (h.heading ? `: ${h.heading}` : "");
      return `<a href="${href}" style="--color:${subject.color}"><b>${escapeHtml(name)}</b><span>${escapeHtml(h.excerpt)}</span></a>`;
    }).join("")
    : `<p>Nichts gefunden. Versuche ein kürzeres Wort.</p>`;
  hitList.hidden = false;
});
hitList.addEventListener("click", (event) => { if (event.target.closest("a")) { hitList.hidden = true; input.value = ""; } });
addEventListener("keydown", (event) => {
  if (event.key === "Escape") { hitList.hidden = true; input.blur(); }
  else if (event.key === "/" && !event.target.closest("input")) { event.preventDefault(); input.focus(); }
});
addEventListener("click", (event) => { if (!event.target.closest(".search")) hitList.hidden = true; });

addEventListener("DOMContentLoaded", async () => {
  try {
    await load();
    addEventListener("hashchange", route);
    route();
  } catch (error) {
    view.innerHTML = `<p class="error">Die Inhalte konnten nicht geladen werden. Starte die Seite mit <code>python3 serve.py</code>, nicht per Doppelklick.<br>${escapeHtml(error.message)}</p>`;
  }
});
