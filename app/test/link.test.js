"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { reviewLink, replyLink, read } = require("../link.js");

const PAGE = "file:///C:/My%20files/app/index.html";
const hash = link => link.slice(link.indexOf("#"));
const raw = (kind, data) => "#" + kind + "=" + Buffer.from(typeof data === "string" ? data : JSON.stringify(data)).toString("base64url");
const AD = "Dòng 1 “cong” 👩🏽‍🔬✨\n\n  thụt vào\tTab\nhết é e\u0301 <b>&amp;</b>";

test("Xong khi 9: link duyệt giữ đúng từng ký tự, kể cả emoji và xuống dòng", () => {
  const link = reviewLink(PAGE + "#r=cu", AD);
  assert.match(link, /^file:\/\/\/C:\/My%20files\/app\/index\.html#r=[A-Za-z0-9_-]+$/);
  assert.deepEqual(read(hash(link)), { view: "review", text: AD });
});
test("Link duyệt chỉ có v và t, không có điểm", () => {
  const data = JSON.parse(Buffer.from(hash(reviewLink(PAGE, AD)).slice(3), "base64url").toString("utf8"));
  assert.deepEqual(data, { v: 1, t: AD });
});
test("Bài 1500 ký tự toàn emoji vẫn đi được", () => {
  const big = "😀".repeat(750);
  assert.equal(read(hash(reviewLink(PAGE, big))).text, big);
});
test("Xong khi 10: link trả lời giữ câu trả lời và ghi chú", () => {
  assert.deepEqual(read(hash(replyLink(PAGE, AD, "changes", "Sửa câu 2 🙏\nnhé"))),
    { view: "reply", text: AD, decision: "changes", note: "Sửa câu 2 🙏\nnhé" });
  assert.deepEqual(read(hash(replyLink(PAGE, AD, "approve", ""))), { view: "reply", text: AD, decision: "approve", note: "" });
});
test("Không có gì sau # thì mở ô chấm trống", () => {
  assert.deepEqual(read(""), { view: "score" });
  assert.deepEqual(read("#"), { view: "score" });
});
test("Xong khi 8: link bị cắt ở bất cứ chỗ nào cũng báo hỏng", () => {
  for (const full of [hash(reviewLink(PAGE, AD)), hash(replyLink(PAGE, AD, "changes", "x"))])
    for (let n = 2; n < full.length; n++) assert.equal(read(full.slice(0, n)).view, "broken", "cắt còn " + n);
});
test("Link sai giá trị hoặc thiếu trường thì báo hỏng", () => {
  const ok = { v: 1, t: "ad", d: "approve", n: "" };
  assert.equal(read(raw("a", ok)).view, "reply");
  const bad = [
    raw("r", { t: "ad" }), raw("r", { v: 2, t: "ad" }), raw("r", { v: "1", t: "ad" }), raw("r", { v: 1 }), raw("r", { v: 1, t: 5 }),
    raw("r", { v: 1, t: "" }), raw("r", { v: 1, t: " \n" }), raw("r", { v: 1, t: "a".repeat(1501) }),
    raw("r", "null"), raw("r", "[]"), raw("r", "không phải json"), "#r=%%%", "#r=a+b/", "#x=abc", "#abc",
    "#r=" + Buffer.from([0x7b, 0xff, 0x7d]).toString("base64url"),
    raw("a", { v: 1, t: "ad" }), raw("a", { ...ok, d: "maybe" }), raw("a", { ...ok, d: undefined }), raw("a", { ...ok, n: undefined }),
    raw("a", { ...ok, n: 5 }), raw("a", { ...ok, n: "a".repeat(501) }), raw("a", { ...ok, d: "changes", n: "  " })
  ];
  for (const h of bad) assert.equal(read(h).view, "broken", h.slice(0, 60));
});
