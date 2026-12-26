"use strict";
/* Mã hoá và đọc link theo mục 6 của 02-spec.md: JSON, UTF-8, base64url, nằm sau dấu #.
   Trình duyệt: window.HookLink. Node: require("./link.js"). */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.HookLink = api;
})(typeof globalThis === "object" ? globalThis : this, function () {
  const MAX_AD = 1500, MAX_NOTE = 500;
  const BROKEN = { view: "broken" };

  function encode(data) {
    let bin = "";
    for (const b of new TextEncoder().encode(JSON.stringify(data))) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function decode(s) {
    if (!/^[A-Za-z0-9_-]+$/.test(s)) throw new Error("not base64url");
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  }

  const base = href => href.split("#")[0];
  const reviewLink = (href, ad) => base(href) + "#r=" + encode({ v: 1, t: ad });
  const replyLink = (href, ad, decision, note) => base(href) + "#a=" + encode({ v: 1, t: ad, d: decision, n: note });

  // Đọc phần sau #. Không có gì: ô chấm trống. Sai bất cứ chỗ nào: link hỏng.
  function read(hash) {
    const h = hash.replace(/^#/, "");
    if (!h) return { view: "score" };
    const kind = h.slice(0, 2);
    if (kind !== "r=" && kind !== "a=") return BROKEN;
    let d;
    try { d = decode(h.slice(2)); } catch { return BROKEN; }
    if (!d || typeof d !== "object" || d.v !== 1 || typeof d.t !== "string") return BROKEN;
    const text = d.t.trim();
    if (!text || text.length > MAX_AD) return BROKEN;
    if (kind === "r=") return { view: "review", text };
    if ((d.d !== "approve" && d.d !== "changes") || typeof d.n !== "string") return BROKEN;
    const note = d.n.trim();
    if (note.length > MAX_NOTE || (d.d === "changes" && !note)) return BROKEN;
    return { view: "reply", text, decision: d.d, note };
  }

  return { MAX_NOTE, reviewLink, replyLink, read };
});
