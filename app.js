const $ = id => document.getElementById(id);
function el(tag, props, ...kids) {
  const e = Object.assign(document.createElement(tag), props || {});
  kids.forEach(k => k && e.append(k));
  return e;
}
const params = new URLSearchParams(location.search);
const pic = a => a.image ? el("img", {className:"pic", src:a.image, alt:""}) : el("div", {className:"pic", textContent:a.category});
const meta = a => el("div", {className:"meta"}, a.sponsored && el("span", {className:"tag", textContent:"SPONSORED"}), `${a.category} · ${a.author} · ${a.date}`);
const link = (cls, a, ...kids) => el("a", {className:cls, href:"article.html?id=" + encodeURIComponent(a.id)}, ...kids);
const tile = a => link("tile", a, pic(a), el("h3", {textContent:a.title}), meta(a));
const item = a => link("item", a, pic(a), el("div", {}, el("strong", {textContent:a.title}), meta(a)));
const bar = t => el("div", {className:"bar"}, el("span", {textContent:t}));

function list() {
  const box = $("list"), cat = params.get("cat"), q = $("search").value.toLowerCase();
  const found = ARTICLES.filter(a => (!cat || a.category === cat) && (a.title + a.summary + a.body).toLowerCase().includes(q));
  box.replaceChildren();
  if (!found.length) return box.append(el("p", {textContent:"No stories here yet."}));
  if (cat || q) return box.append(bar(q ? "Search results" : cat), el("div", {className:"tiles"}, ...found.map(tile)));
  const [first, ...rest] = found;
  box.append(el("div", {className:"grid"},
    el("div", {}, link("lead", first, pic(first), el("h2", {textContent:first.title}), el("div", {textContent:first.summary}), meta(first))),
    el("aside", {}, bar("Most recent"), ...rest.slice(0, 5).map(item))));
  [...new Set(found.map(a => a.category))].forEach(c =>
    box.append(bar(c), el("div", {className:"tiles"}, ...found.filter(a => a.category === c).slice(0, 4).map(tile))));
}
function story() {
  const a = ARTICLES.find(x => x.id === params.get("id"));
  if (!a) return $("story").append(el("p", {textContent:"Story not found."}));
  document.title = a.title + " | NaijaCrest";
  $("story").append(el("h1", {textContent:a.title}), meta(a), pic(a),
    el("p", {className:"text", textContent:a.body}), el("div", {className:"meta", textContent:"Sources: " + a.sources}));
}
if ($("list")) { $("search").oninput = list; list(); }
if ($("story")) story();
