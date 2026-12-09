// Army of Love · shared pieces for the Radar, Saved and Map pages.
import { GLYPHS, vibeName } from "/test123fam/catalog.js";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (d) => new Date(d.length === 10 ? d + "T12:00:00" : d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export const glyph = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true">${GLYPHS[id] || '<circle cx="12" cy="12" r="4"/>'}</svg>`;
const ICON = {
  map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',
  radar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19a10 10 0 0 1 14 0"/><path d="M8 16a6 6 0 0 1 8 0"/><circle cx="12" cy="19" r="1.2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  save: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
  dash: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/></svg>',
  room: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
  bell: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
};
export { ICON };

// Header + mobile bottom tabs. page: "radar" | "map" | "saved"
export function chrome(page, title) {
  const cur = (p) => (p === page ? ' aria-current="page"' : "");
  document.getElementById("top").innerHTML = `
    <div class="brand"><a class="wordmark" href="/"><img src="/army-of-love-wordmark.png" alt="Army of Love" width="640" height="135"></a><span class="bar" aria-hidden="true"></span><h1 class="ptitle">${esc(title)}</h1></div>
    <nav class="nav" aria-label="Family"><a href="/test123fam"${cur("radar")}>Radar</a><a href="/test123fam?v=map"${cur("map")}>${ICON.map}Music Map</a><a href="/test123fam/room"${cur("room")}>${ICON.room}Family Room</a><a href="/test123fam?v=dashboard" data-nav="dashboard"${cur("dashboard")}>Dashboard</a></nav>`;
  document.getElementById("tabs").innerHTML = `
    <a href="/test123fam"${cur("radar")}>${ICON.radar}Radar</a><a href="/test123fam?v=map"${cur("map")}>${ICON.pin}Map</a><a href="/test123fam/room"${cur("room")}>${ICON.room}Room</a><a href="/test123fam?v=dashboard" data-nav="dashboard"${cur("dashboard")}>${ICON.dash}Dashboard</a>`;
}

// Family talk: comments under a post (Family only; Lee turns them on per post).
// One level of replies (reply to a reply lands in the same thread with an @name), hearts, and edit/delete for your own.
const initials = (n) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
const MAX_INDENT = 3; // deeper replies still nest under their comment, without indenting further
function commentHtml(c, ui, depth = 0) {
  const editing = ui.editing === c.id;
  const kids = c.replies || [];
  return `<li class="cmt${depth ? " reply" : ""}" id="cmt-${esc(c.id)}">
    <span class="av" aria-hidden="true">${esc(initials(c.name))}</span>
    <div class="cbody">
      <div class="cmeta"><b>${esc(c.name)}</b>${c.badge ? `<span class="seal">${esc(c.badge)}</span>` : ""}<span class="when">${esc(c.when)}${c.edited ? " · edited" : ""}</span>${c.example ? '<span class="ex">EXAMPLE</span>' : ""}</div>
      ${editing
        ? `<form class="talk-form edit" data-editform="${esc(c.id)}"><label class="sr" for="e-${esc(c.id)}">Edit your comment</label><textarea id="e-${esc(c.id)}" name="text" rows="2" maxlength="600" required>${esc(c.text)}</textarea><div class="fbtns"><button class="btn" type="submit">Save</button><button class="btn ghost" type="button" data-cancel>Cancel</button></div></form>`
        : `<p>${esc(c.text)}</p>`}
      ${editing ? "" : `<div class="cacts">
        <button type="button" class="cact heart" data-like="${esc(c.id)}" aria-pressed="${!!c.liked}" aria-label="${c.liked ? "Unlike" : "Like"} comment by ${esc(c.name)}">${HEART}<span>${c.likes || ""}</span></button>
        <button type="button" class="cact" data-reply="${esc(c.id)}" aria-expanded="${ui.replying === c.id}">Reply</button>
        ${c.mine ? `<button type="button" class="cact" data-edit="${esc(c.id)}">Edit</button><button type="button" class="cact" data-del="${esc(c.id)}">Delete</button>` : ""}
        ${kids.length ? (() => { const shut = !!(ui.collapsed && ui.collapsed[c.id]), n = countAll(kids);
          return `<button type="button" class="cact thread-toggle" data-collapse="${esc(c.id)}" aria-expanded="${!shut}" aria-controls="th-${esc(c.id)}">${shut ? "Show" : "Hide"} ${n === 1 ? "reply" : `${n} replies`}</button>`; })() : ""}
      </div>`}
      ${ui.replying === c.id ? `<form class="talk-form replyform" data-replyform="${esc(c.id)}"><label class="sr" for="r-${esc(c.id)}">Reply to ${esc(c.name)}</label><textarea id="r-${esc(c.id)}" name="text" rows="2" maxlength="600" required placeholder="Reply to ${esc(c.name)}…"></textarea><div class="fbtns"><button class="btn" type="submit">Reply</button><button class="btn ghost" type="button" data-cancel>Cancel</button></div></form>` : ""}
      ${kids.length ? (() => { const shut = !!(ui.collapsed && ui.collapsed[c.id]);
        return `<div class="thread${depth + 1 > MAX_INDENT ? " flat" : ""}" id="th-${esc(c.id)}"${shut ? " hidden" : ""}>
          <button type="button" class="tline" data-collapse="${esc(c.id)}" aria-label="Hide replies to ${esc(c.name)}" tabindex="-1"></button>
          <ol class="replies">${kids.map((r) => commentHtml(r, ui, depth + 1)).join("")}</ol>
        </div>`; })() : ""}
    </div></li>`;
}
const countAll = (list) => list.reduce((a, c) => a + 1 + countAll(c.replies || []), 0);
export function commentsHtml(t, comments, ui = {}) {
  const n = countAll(comments);
  return `<section class="talk" aria-labelledby="talk-${esc(t.id)}">
    <div class="talk-head"><h3 id="talk-${esc(t.id)}">Family talk</h3><span class="talk-count">${n ? `${n} ${n === 1 ? "comment" : "comments"}` : ""}</span></div>
    ${comments.length ? `<ol class="talk-list">${comments.map((c) => commentHtml(c, ui)).join("")}</ol>` : '<p class="caught">Be the first in the Family to say something.</p>'}
    <form class="talk-form" data-talk="${esc(t.id)}"><label class="sr" for="c-${esc(t.id)}">Add a comment</label><textarea id="c-${esc(t.id)}" name="text" rows="2" maxlength="600" placeholder="Say something to the Family…" required></textarea><button class="btn" type="submit">Post</button></form>
  </section>`;
}

// Unread count on the Dashboard link (top nav and bottom tab).
export function setUnread(n) {
  document.querySelectorAll('[data-nav="dashboard"]').forEach((a) => {
    a.querySelector(".dot")?.remove();
    if (n > 0) a.insertAdjacentHTML("beforeend", `<span class="dot" aria-label="${n} new">${n > 9 ? "9+" : n}</span>`);
  });
}

export const dates = (t) =>
  [t.releasedOn && `<span>Released ${fmt(t.releasedOn)}</span>`, `<span>Added ${fmt(t.addedAt)}</span>`]
    .filter(Boolean)
    .join('<span class="sep" aria-hidden="true">|</span>');

// Which artwork to show: the member's preference when that art exists, otherwise whatever exists.
export function artFor(t, pref) {
  if (pref === "original" && t.originalArt) return { src: t.originalArt, kind: "original" };
  if (t.vibeArt) return { src: t.vibeArt.src, kind: "vibe" };
  if (t.originalArt) return { src: t.originalArt, kind: "original" };
  return null;
}

export const titleHtml = (t) => `<b>${esc(t.artist.name)}</b> - ${esc(t.title)}`;
// Music-video credit style: artist, "track", label on their own lines.
// Brief v3 (Dec 8): sharp serif, literal "Artist - Track" on one line (artist semibold, track regular), [Label] below.
export const creditsHtml = (t, cls = "c") =>
  `<span class="${cls}-artist">${esc(t.artist.name)}</span><span class="${cls}-dash"> - </span><span class="${cls}-track">${esc(t.title)}</span>`;
const alt = (t) => `${t.artist.name} - ${t.title} artwork`;
export const bracketLabel = (t) => (t.label?.name ? `[${esc(t.label.name)}]` : "");

// Artwork choice is local to each card (Vibe Art by default); pass art: { [trackId]: "vibe" | "original" }.
export function featureHtml(t, { art: artOf = {}, saved, filter }) {
  const art = artFor(t, "original"); // Dec 9: original release artwork only; badges sit beside it in the card
  const both = false;
  return `
  <figure class="art">
    <div class="frame">${art ? `<img class="art-${art.kind}" src="${esc(art.src)}" alt="${esc(alt(t))}">` : `<div class="none">${glyph(t.primaryVibe)}</div>`}</div>
    ${both ? `<div class="toggle"><div class="seg" role="group" aria-label="Artwork"><button type="button" data-art="vibe" data-card="${esc(t.id)}" aria-pressed="${art.kind === "vibe"}">Vibe Art</button><button type="button" data-art="original" data-card="${esc(t.id)}" aria-pressed="${art.kind === "original"}">Original Art</button></div></div>` : ""}
  </figure>
  <div class="card">
    ${t.isNew ? '<span class="new">NEW</span>' : ""}
    <h2 class="title">${creditsHtml(t)}</h2>
    ${t.label?.name ? `<p class="label">${bracketLabel(t)}</p>` : ""}
    <p class="dates">${dates(t)}</p>
    ${t.vibes.length ? `<div class="vibes" role="group" aria-label="Vibes: tap to see more like this">${t.vibes.map((v) => `<button type="button" class="vibe" data-vibe="${esc(v)}" aria-pressed="${filter === v}" aria-label="Show ${esc(vibeName(v))} tracks">${glyph(v)}<span>${esc(vibeName(v))}</span></button>`).join("")}</div>` : ""}
    ${t.note ? `<p class="note">${esc(t.note)}</p>` : ""}
    ${listenHtml(t)}
    <div class="actions">
      <button type="button" class="btn" data-save="${esc(t.id)}" aria-pressed="${saved.has(t.id)}">${saved.has(t.id) ? "Saved" : "Save"}</button>
    </div>
  </div>`;
}

export function rowHtml(t, { art: artOf = {}, saved, filter, showNew, open, after }) {
  if (open) {
    return `<li class="row-open" id="open-${esc(t.id)}">
      <button type="button" class="closer" data-open="${esc(t.id)}" aria-expanded="true" aria-label="Close ${esc(t.artist.name)} - ${esc(t.title)}">Close <span aria-hidden="true">✕</span></button>
      <article class="feature inrow">${featureHtml({ ...t, isNew: showNew }, { art: artOf, saved, filter })}${after ? after(t) : ""}</article>
    </li>`;
  }
  const art = artFor(t, "original");
  return `<li class="row">
    <button type="button" class="rowopen" data-open="${esc(t.id)}" aria-expanded="false" aria-label="Open ${esc(t.artist.name)} - ${esc(t.title)}">
      ${art ? `<img class="thumb" src="${esc(art.src)}" alt="" loading="lazy">` : `<span class="thumb"></span>`}
    </button>
    <div>
      ${showNew ? '<div class="new">NEW</div>' : ""}
      <button type="button" class="rowtext" data-open="${esc(t.id)}" aria-expanded="false">
        <span class="r-title">${creditsHtml(t, "r")}</span>
        ${t.label?.name ? `<span class="r-label">${bracketLabel(t)}</span>` : ""}
        <span class="d">${dates(t)}</span>
      </button>
      ${t.vibes.length ? `<div class="mini">${t.vibes.map((v) => `<button type="button" class="chip" data-vibe="${esc(v)}" aria-pressed="${filter === v}">${esc(vibeName(v))}</button>`).join("")}</div>` : ""}
    </div>
    <div class="rowlinks">
      <button type="button" class="iconbtn" data-open="${esc(t.id)}" aria-label="Open ${esc(t.artist.name)} - ${esc(t.title)} to listen"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>
      <button type="button" class="iconbtn" data-save="${esc(t.id)}" aria-pressed="${saved.has(t.id)}" aria-label="${saved.has(t.id) ? "Remove from Saved" : "Save"}: ${esc(t.artist.name)} - ${esc(t.title)}">${ICON.save}</button>
    </div>
  </li>`;
}

// Listen drawer (brief Option 02): a rust button that opens an inline list of platforms, Spotify first.
const PLATFORM_ICON = {
  spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M6.5 9.2c3.8-1.1 7.7-.8 11 1M7.2 12.4c3.1-.9 6.2-.6 8.9.9M7.9 15.4c2.4-.6 4.8-.4 6.9.7" stroke="var(--card)" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
  bandcamp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h15l-5 12H2z" fill="currentColor"/></svg>',
  web: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>',
};
const linksOf = (t) => (t.links && t.links.length ? t.links : t.listenUrl ? [{ id: "web", name: "Listen", url: t.listenUrl }] : []);
export function listenHtml(t) {
  const links = linksOf(t);
  if (!links.length) return "";
  const id = `ld-${esc(t.id)}`;
  return `<div class="ldrawer">
    <button type="button" class="lbtn" data-listen="${id}" aria-expanded="false" aria-controls="${id}">
      <span class="vinyl" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" stroke-width=".8" opacity=".7"/><circle cx="20" cy="20" r="10" fill="none" stroke="currentColor" stroke-width=".8" opacity=".7"/><path d="M16.5 13.5l9 6.5-9 6.5z" fill="currentColor"/></svg></span>
      <span class="lword">Listen</span>
      <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2"/></svg>
    </button>
    <div class="lpanel" id="${id}" hidden>
      ${links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener"><span class="pico">${PLATFORM_ICON[l.id] || PLATFORM_ICON.web}</span><span class="pname">${esc(l.name)}</span><span class="sr"> (opens in a new tab)</span><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></a>`).join("")}
    </div>
  </div>`;
}

// Toggles Listen drawers inside root. A second press collapses; Escape collapses the open one.
export function wireListen(root) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-listen]");
    if (!b) return;
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(open));
    document.getElementById(b.dataset.listen).hidden = !open;
    e.stopPropagation();
  }, true);
  root.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const panel = e.target.closest(".ldrawer");
    const b = panel?.querySelector("[data-listen][aria-expanded=true]");
    if (b) { b.setAttribute("aria-expanded", "false"); document.getElementById(b.dataset.listen).hidden = true; b.focus(); }
  });
}

export const gateHtml = (title, text, href, cta) =>
  `<div class="gate"><h2>${esc(title)}</h2><p>${esc(text)}</p>${href ? `<a class="btn dark" href="${href}">${esc(cta)}</a>` : ""}</div>`;
