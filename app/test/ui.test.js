"use strict";
/* Chạy ui.js thật trên một trang giả lập nhỏ. Kiểm luồng và chữ, KHÔNG kiểm hình thức. */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const file = name => fs.readFileSync(path.join(__dirname, "..", name), "utf8");

const PAGE = "file:///app/index.html";
const A = "My skin felt tight after every shower. This oat cleanser leaves it soft. 214 customers left reviews. 150 ml, made for dry skin. Try it this week.";
const RULE = "This is a checklist. It is not a Meta approval and it does not predict sales.";
const BROKEN = "This link is broken or incomplete. Ask the sender for a new one.";

/* ---------- trang giả lập ---------- */
class Node_ { constructor(text) { this.text = text; } get textContent() { return this.text; } }
class El {
  constructor(tag, doc) { Object.assign(this, { tag, doc, attrs: {}, kids: [], on: {}, value: "", styles: {} }); }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  addEventListener(k, f) { (this.on[k] ||= []).push(f); }
  append(...c) { for (const x of c) this.kids.push(x instanceof El ? x : new Node_(String(x))); }
  replaceChildren(...c) { this.kids = []; this.append(...c); }
  get textContent() { return this.kids.map(k => k.textContent).join(""); }
  set textContent(t) { this.kids = [new Node_(String(t))]; }
  get style() { return { setProperty: (k, v) => { this.styles[k] = v; } }; }
  get classList() { return { toggle: (c, on) => { this.toggled = on ? c : ""; } }; }
  focus() { this.doc.activeElement = this; }
  select() { this.selected = true; }
  scrollIntoView() {}
  all() { return this.kids.flatMap(k => k instanceof El ? [k, ...k.all()] : []); }
}
function open(url = PAGE, clipboard = "ok") {
  const doc = { createElement: t => new El(t, doc) };
  const app = new El("main", doc), live = new El("div", doc), listeners = {}, copied = [];
  app.attrs.id = "app"; live.attrs.id = "live";
  doc.getElementById = id => [app, live, ...app.all()].find(e => e.attrs.id === id) || null;
  let href = url;
  const location = {
    get href() { return href; },
    get hash() { const i = href.indexOf("#"); return i < 0 || i === href.length - 1 ? "" : href.slice(i); },
    set hash(h) { href = href.split("#")[0] + "#" + h.replace(/^#/, ""); listeners.hashchange(); }
  };
  const navigator = clipboard === "none" ? {} : { clipboard: { writeText: async t => { if (clipboard === "fail") throw new Error("denied"); copied.push(t); } } };
  const window = { addEventListener: (k, f) => { listeners[k] = f; }, scrollTo() {} };
  const box = vm.createContext({ window, document: doc, location, navigator, matchMedia: () => ({ matches: true }), TextEncoder, TextDecoder, atob, btoa });
  // Trong vm, globalThis khác window nên nối lại sau khi nạp hai file lõi.
  for (const f of ["score.js", "link.js"]) vm.runInContext(file(f), box);
  window.HookScore = box.HookScore; window.HookLink = box.HookLink;
  vm.runInContext(file("ui.js"), box);
  const page = {
    app, doc, location, copied,
    text: () => app.textContent,
    id: doc.getElementById,
    button: label => app.all().find(e => e.tag === "button" && e.textContent === label),
    click: async label => { const b = page.button(label); assert.ok(b, "không thấy nút " + label); for (const f of b.on.click) await f(); },
    type: (id, t) => { const e = doc.getElementById(id); e.value = t; for (const f of e.on.input) f(); }
  };
  return page;
}
const has = (p, ...list) => list.forEach(t => assert.ok(p.text().includes(t), "thiếu: " + t));
const shown = p => p.id("scored") !== null;          // có bảng điểm trên màn
const hasNot = (p, ...list) => list.forEach(t => assert.ok(!p.text().includes(t), "thừa: " + t));

/* ---------- file tĩnh ---------- */
test("Xong khi 1: không có lệnh gọi mạng, cookie, lưu trữ hay địa chỉ ngoài; script chạy được khi bấm đúp", () => {
  const html = file("index.html");
  for (const f of ["index.html", "style.css", "score.js", "link.js", "ui.js"])
    assert.doesNotMatch(file(f), /https?:|\/\/[a-z]+\.|fetch\(|XMLHttpRequest|WebSocket|EventSource|sendBeacon|localStorage|sessionStorage|indexedDB|\.cookie|@import|url\(/i, f);
  assert.doesNotMatch(html, /type=["']?module/);
  assert.match(html, /default-src 'none'.*connect-src 'none'/);
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) assert.ok(fs.existsSync(path.join(__dirname, "..", m[1])), m[1]);
});
test("Xong khi 12: mã nguồn không có đường ghép HTML hay chạy chữ thành lệnh", () => {
  for (const f of ["score.js", "link.js", "ui.js"])
    assert.doesNotMatch(file(f), /innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\(|new Function|DOMParser/, f);
});
test("Xong khi 13: tên HookSure và câu bắt buộc nằm ngoài vùng đổi màn", () => {
  const before = file("index.html").split('id="app"')[0];
  assert.ok(before.includes(">HookSure<") && before.includes(RULE));
});

/* ---------- freelancer ---------- */
test("Chấm bài A trên màn hình: 93, không có câu bị gắn, có chỗ copy link", async () => {
  const p = open();
  assert.equal(p.id("adcount").textContent, "0 / 1500");
  p.type("ad", A);
  await p.click("Score my ad");
  has(p, "93out of 100", "No risky phrases found from our list.", "It cannot be revoked.");
  hasNot(p, "Capped", "Sum before the cap");
});
test("Bài bị trần: hiện lý do, câu gốc, cụm được tô, mức, cách sửa", async () => {
  const p = open();
  p.type("ad", A + " It erases wrinkles.");
  await p.click("Score my ad");
  has(p, "49out of 100", "Capped at 49 because 1 line is high risk.", "High risk", "It erases wrinkles.", 'Fix: Try "reduces the look of fine lines".');
  assert.equal(p.app.all().find(e => e.tag === "mark").textContent, "erases wrinkles");
  p.type("ad", A + " It erases wrinkles. It boosts collagen.");
  await p.click("Score my ad");
  has(p, "29out of 100", "Capped at 29 because 2 or more lines are high risk.");
});
test("Sửa chữ sau khi chấm: ẩn điểm và link cũ", async () => {
  const p = open();
  p.type("ad", A);
  await p.click("Score my ad");
  await p.click("Copy review link");
  p.type("ad", A + " More");
  has(p, "You changed the ad. Score it again to see the new result.", "What we score");
  assert.ok(!shown(p));
  hasNot(p, "Copy review link", "Link copied.", "Flagged lines");
});
test("Xong khi 7 và 8: rỗng, 1501 ký tự, tiếng Việt, Score anyway", async () => {
  const p = open();
  await p.click("Score my ad");
  has(p, "Paste your ad text first.");
  const long = "the " + "a".repeat(1497);
  p.type("ad", long);
  await p.click("Score my ad");
  has(p, "Your ad is over 1,500 characters. Shorten it to score.", "1501 / 1500");
  assert.equal(p.id("ad").value, long);
  assert.ok(!shown(p));
  p.type("ad", long.slice(0, -1));
  await p.click("Score my ad");
  assert.ok(shown(p));
  p.type("ad", "Da em căng rát sau mỗi lần tắm.");
  await p.click("Score my ad");
  has(p, "This does not look like English. HookSure only checks English ads.");
  assert.ok(!shown(p));
  await p.click("Score anyway");
  assert.ok(shown(p));
  hasNot(p, "This does not look like English");
});
test("Copy thất bại: hiện link trong ô chọn sẵn", async () => {
  for (const mode of ["fail", "none"]) {
    const p = open(PAGE, mode);
    p.type("ad", A);
    await p.click("Score my ad");
    await p.click("Copy review link");
    has(p, "Copy this link manually.");
    const box = p.id("manual");
    assert.ok(box.value.startsWith(PAGE + "#r="));
    assert.ok(box.selected && p.doc.activeElement === box);
  }
});

/* ---------- cả hai vai ---------- */
async function reviewLinkFor(ad) {
  const p = open();
  p.type("ad", ad);
  await p.click("Score my ad");
  if (p.button("Score anyway")) await p.click("Score anyway");
  await p.click("Copy review link");
  has(p, "Link copied.");
  return p.copied[0];
}
test("Xong khi 9, 10, 11: gửi link, xin sửa, đọc câu trả lời, chấm bài mới", async () => {
  const ad = "My skin 😀👩🏽‍🔬\n\n  It erases wrinkles.\tOk é";
  const owner = open(await reviewLinkFor("  " + ad + "\n"));
  has(owner, "Review this ad", "out of 100", "High risk");
  assert.equal(owner.app.all().find(e => e.attrs.class === "adtext").textContent, ad);
  assert.ok(owner.button("Approve") && owner.button("Ask for changes"));

  await owner.click("Ask for changes");
  has(owner, "Write what should change first.");
  assert.equal(owner.button("Copy reply link"), undefined);
  owner.type("note", "n".repeat(501));
  await owner.click("Ask for changes");
  has(owner, "Your note is over 500 characters. Shorten it.");
  assert.equal(owner.button("Copy reply link"), undefined);

  owner.type("note", " Bỏ câu 2 🙏\nnhé ");
  await owner.click("Ask for changes");
  has(owner, "You asked for changes", "Nothing is sent until you send this link back.");
  await owner.click("Copy reply link");

  const back = open(owner.copied[0]);
  has(back, "Changes requested", "Bỏ câu 2 🙏\nnhé", ad);

  await owner.click("Score your own ad");
  has(owner, "Your ad text", "What we score");
  assert.equal(owner.id("ad").value, "");
  assert.equal(owner.location.hash, "");
});
test("Xong khi 10: Approve không cần ghi chú", async () => {
  const owner = open(await reviewLinkFor(A));
  await owner.click("Approve");
  await owner.click("Copy reply link");
  const back = open(owner.copied[0]);
  has(back, "Approved", A);
  hasNot(back, "Note from your client");
  await back.click("Score another ad");
  assert.equal(back.id("ad").value, "");
});
test("Xong khi 8: link cắt nửa báo hỏng, nút mở lại ô chấm", async () => {
  const link = await reviewLinkFor(A);
  const p = open(link.slice(0, Math.floor(link.length / 2)));
  has(p, BROKEN);
  await p.click("Score an ad");
  has(p, "Your ad text");
});
test("Đổi phần sau # khi trang đang mở thì đổi màn", async () => {
  const p = open(), link = await reviewLinkFor(A);
  p.location.hash = link.split("#")[1];
  has(p, "Review this ad");
  p.location.hash = "r=hong";
  has(p, BROKEN);
});
test("Xong khi 12: thẻ img hiện thành chữ ở mọi màn có bài và ghi chú", async () => {
  const evil = "<img src=x onerror=alert(1)>";
  const owner = open(await reviewLinkFor(evil + " It heals " + evil));
  owner.type("note", evil);
  const seen = [owner.text()];
  const tags = new Set(owner.app.all().map(e => e.tag));
  await owner.click("Ask for changes");
  await owner.click("Copy reply link");
  const back = open(owner.copied[0]);
  for (const p of [owner, back]) { seen.push(p.text()); p.app.all().forEach(e => tags.add(e.tag)); }
  seen.forEach(t => assert.ok(t.includes(evil)));
  assert.ok(!tags.has("img") && !tags.has("script"));
});
test("L1: dòng gạch đầu bằng dấu tick có ký tự ẩn hiện High ở cả hai màn", async () => {
  const ad = A + "\n\u2714\uFE0FHeals skin\n\u2714\uFE0FBoosts collagen";
  const p = open();
  p.type("ad", ad);
  await p.click("Score my ad");
  const owner = open(await reviewLinkFor(ad));
  for (const page of [p, owner]) {
    has(page, "29out of 100", "High risk", "\u2714\uFE0FHeals skin");
    hasNot(page, "No risky phrases found");
  }
});
