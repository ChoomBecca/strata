import { subjects } from "./subjects.js";

const slug = (text) =>
  text.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const escapeHtml = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function parseTopic(raw, subject) {
  const [head, ...rest] = raw.split("\n");
  const title = head.trim();
  return { subject, title, slug: slug(title), text: rest.join("\n"), related: [] };
}

async function read(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path} fehlt (${response.status})`);
  return response.text();
}
const entries = (text) => text.split("\n").filter((line) => line.includes("::")).map((line) => line.split("::").map((part) => part.trim()));
const chapters = (text, mark) => ("\n" + text).split(`\n${mark} `).slice(1).map((part) => [part.split("\n")[0].trim(), part]);

export const glossary = [];
export const findTopic = (path) => {
  const [id, slug] = path.trim().split("/");
  return subjects.find((s) => s.id === id)?.topics.find((t) => t.slug === slug);
};

export async function load() {
  await Promise.all(subjects.map(async (subject) => {
    const [text, sheet] = await Promise.all([read(`content/${subject.id}.md`), read(`formeln/${subject.id}.md`)]);
    subject.topics = chapters(text, "#").map(([, part]) => parseTopic(part, subject));
    subject.sheet = {
      title: sheet.match(/^# (.*)$/m)[1],
      parts: chapters(sheet, "##").map(([title, part]) => ({ title, topic: subject.topics.find((t) => t.title === title), rows: entries(part) })),
    };
  }));
  const [terms, relations] = await Promise.all([read("content/glossar.md"), read("content/querverweise.md")]);
  for (const [id, part] of chapters(terms, "#")) {
    const subject = subjects.find((s) => s.id === id);
    for (const [term, meaning, topic] of entries(part)) glossary.push({ term, meaning, subject, topic: findTopic(`${id}/${topic}`), slug: slug(term) });
  }
  glossary.sort((a, b) => a.term.localeCompare(b.term, "de"));
  for (const [pair, reason] of entries(relations)) {
    const [a, b] = pair.split("<->").map(findTopic);
    if (!a || !b) { if (pair.includes("fach/")) continue; console.warn(`Querverweis ohne Ziel: ${pair}`); continue; }
    a.related.push({ topic: b, reason });
    b.related.push({ topic: a, reason });
  }
}

/* Markdown + Formeln. Formeln werden zuerst herausgelöst, damit Markdown ihre Zeichen nicht anfasst. */
export function render(markdown) {
  const math = [];
  const stash = (tex, displayMode) => {
    math.push(katex.renderToString(tex.replace(/\n\s*> ?/g, "\n"), { displayMode, throwOnError: false, strict: false }));
    return `@@M${math.length - 1}@@`;
  };
  const prepared = markdown
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => stash(tex, true))
    .replace(/\$([^$\n]+?)\$/g, (_, tex) => stash(tex, false))
    .replace(/^> \[!(\w+)\] ?(.*)$/gm, (_, type, title) => `> @@C${type}@@${title}\n>`);
  const html = marked.parse(prepared, { gfm: true });

  const box = document.createElement("div");
  box.innerHTML = html.replace(/@@M(\d+)@@/g, (_, i) => math[i]);

  for (const quote of box.querySelectorAll("blockquote")) {
    const first = quote.querySelector("p");
    const match = first?.innerHTML.match(/^@@C(\w+)@@([\s\S]*)$/);
    if (!match) continue;
    const note = document.createElement("aside");
    note.className = `note ${match[1]}`;
    first.innerHTML = match[2];
    first.className = "note-title";
    const body = document.createElement("div");
    body.className = "note-body";
    body.append(...[...quote.childNodes].filter((node) => node !== first));
    note.append(first, body);
    quote.replaceWith(note);
  }
  for (const table of box.querySelectorAll("table")) {
    const wrap = document.createElement("div");
    wrap.className = "table";
    table.replaceWith(wrap);
    wrap.append(table);
    if (![...table.querySelectorAll("th")].some((th) => th.textContent.trim())) table.tHead?.remove();
  }
  for (const p of box.querySelectorAll("p")) {
    const images = [...p.querySelectorAll("img")];
    if (!images.length || p.textContent.trim()) continue;
    const row = document.createElement("div");
    row.className = "figures";
    for (const img of images) {
      const figure = document.createElement("figure");
      const button = document.createElement("button");
      const caption = document.createElement("figcaption");
      button.className = "figure-open";
      button.setAttribute("aria-label", `${img.alt} vergrößern`);
      caption.textContent = img.alt;
      button.append(img);
      figure.append(button, caption);
      row.append(figure);
    }
    p.replaceWith(row);
  }
  for (const heading of box.querySelectorAll("h2")) heading.id = slug(heading.textContent);
  return box;
}

export const inline = (text) => {
  const box = render(text);
  return box.children.length === 1 && box.firstElementChild.tagName === "P" ? box.firstElementChild.innerHTML : box.innerHTML;
};

/* Suche: jeder Abschnitt ist ein Treffer. */
const plain = (text) => text
  .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[!\w+\]/g, "").replace(/\\(?:ce|text|operatorname)\{([^{}]*)\}/g, "$1")
  .replace(/\\[a-zA-Z]+/g, " ").replace(/[$*>|{}\\`]/g, "").replace(/-{3,}/g, "").replace(/\s+/g, " ").trim();

let index;
function buildIndex() {
  index = [];
  for (const subject of subjects) for (const topic of subject.topics) {
    const parts = topic.text.split(/^## /m);
    index.push({ topic, heading: "", text: plain(parts[0]) });
    for (const part of parts.slice(1)) {
      const [heading, ...rest] = part.split("\n");
      index.push({ topic, heading: plain(heading), anchor: sectionId(heading), text: plain(rest.join("\n")) });
    }
  }
  for (const { term, meaning, subject, slug } of glossary) index.push({ subject, term, slug, text: meaning });
}
const sectionId = (heading) => slug(inlineText(heading));
const inlineText = (heading) => { const d = document.createElement("div"); d.innerHTML = inline(heading); return d.textContent; };

export function search(query) {
  if (!index) buildIndex();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = [];
  for (const entry of index) {
    const title = (entry.term ?? entry.topic.title).toLowerCase(), heading = (entry.heading ?? "").toLowerCase(), text = entry.text.toLowerCase();
    let score = 0;
    for (const word of words) {
      const s = (title.includes(word) ? 6 : 0) + (heading.includes(word) ? 5 : 0) + (text.includes(word) ? 1 : 0);
      if (!s) { score = 0; break; }
      score += s;
    }
    if (!score) continue;
    if (entry.term && title.startsWith(query.toLowerCase())) score += 20;
    const at = Math.max(0, text.indexOf(words[0]) - 40);
    hits.push({ ...entry, score, excerpt: (at ? "… " : "") + entry.text.slice(at, at + 130) });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, 12);
}

export { escapeHtml };
