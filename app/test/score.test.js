"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { score, problem, sentences } = require("../score.js");

const A = "My skin felt tight after every shower. This oat cleanser leaves it soft. 214 customers left reviews. 150 ml, made for dry skin. Try it this week.";
const points = text => Object.fromEntries(score(text).criteria.map(c => [c.name, c.points]));
const flag = text => score(text).flags[0];

test("Xong khi 2: bài A được 93, đúng từng tiêu chí", () => {
  const r = score(A);
  assert.equal(r.score, 93);
  assert.equal(r.cap, null);
  assert.deepEqual(r.flags, []);
  assert.deepEqual(points(A), { "Hook": 20, "Real person": 15, "Benefit": 8, "Proof": 15, "Specifics": 10, "Call to action": 5, "Safety": 20 });
});
test("Xong khi 3: thêm It erases wrinkles. còn 49, 1 câu High", () => {
  const r = score(A + " It erases wrinkles.");
  assert.deepEqual([r.score, r.cap, r.high, r.check, r.sum], [49, 49, 1, 0, 83]);
});
test("Xong khi 4: thêm tiếp It boosts collagen. còn 29, 2 câu High", () => {
  const r = score(A + " It erases wrinkles. It boosts collagen.");
  assert.deepEqual([r.score, r.cap, r.high, r.sum], [29, 29, 2, 68]);
});
test("Xong khi 5: Do you have acne? bị gắn High ở nhóm 6", () => {
  const f = flag("Do you have acne?");
  assert.equal(f.level, "high");
  assert.deepEqual(f.groups, [6]);
  assert.deepEqual(f.fixes, ["Talk about the product, not the reader."]);
});

// Xong khi 6: từng cụm trong 19 nhóm. Mỗi dòng: số nhóm, mức, câu phải bị gắn, câu không được gắn.
const D = ["acne", "eczema", "rosacea", "psoriasis", "dermatitis", "melasma"];
const M = ["wrinkle", "wrinkles", "fine lines", "dark spots", "scars"];
const pair = (leads, ends) => leads.flatMap(a => ends.map(b => a + " " + b));
const GROUPS = [
  [1, "high", ["cure", "cures", "cured", "heal", "heals"], "a secure, healthy, manicured look"],
  [2, "high", pair(["treat", "treats", "treating"], D), "treat yourself tonight"],
  [3, "high", pair(["erase", "erases", "remove", "removes", "reverse", "reverses", "eliminate", "eliminates"], M), "removes makeup"],
  [4, "high", pair(["boost", "boosts", "increase", "increases", "stimulate", "stimulates", "rebuild", "rebuilds"], ["collagen"]), "boosts glow"],
  [5, "high", ["botox", "filler", "fillers", "prescription strength"], "a prescription"],
  [6, "high", pair(["do you have", "suffer from", "suffering from", "struggling with", "your"], D.concat(M)), "your skin"],
  [7, "high", ["ugly", "disgusting", "embarrassing", "embarrassed", "ashamed", "hate your skin"], "love your skin"],
  [8, "high", ["guarantee", "guaranteed", "100% effective", "works for everyone"], "works for me"],
  [9, "high", ["permanent", "permanently", "forever", "once and for all"], "once a day"],
  [10, "high", ["no side effects", "zero side effects", "100% safe"], "100% oat"],
  [11, "high", ["FDA approved", "FDA-approved"], "approved by my sister"],
  [12, "high", ["whitening", "bleaching", "fairer skin"], "white bottle"],
  [13, "check", ["before and after", "before & after", "before/after"], "before bed"],
  [14, "check", ["overnight", "instantly", "instant results"], "instant oats"],
  [15, "check", ["miracle", "magic", "magical"], "magician"],
  [16, "check", ["flawless", "perfect skin", "poreless"], "a perfect gift"],
  [17, "check", ["clinically proven", "dermatologist recommended", "doctor recommended"], "my sister recommended it"],
  [18, "check", ["detox", "toxin-free", "chemical-free"], "fragrance-free"],
  [19, "check", ["teen", "teens", "teenager", "teenagers", "kids"], "eighteen"]
];
for (const [id, level, hits, miss] of GROUPS) {
  test(`Xong khi 6: nhóm ${id} (${level}), ${hits.length} cụm`, () => {
    for (const hit of hits) for (const text of [hit, "It is " + hit.toUpperCase() + ", ok"]) {
      const r = score(text), f = r.flags[0];
      assert.ok(f, text);
      assert.equal(f.level, level, text);
      assert.deepEqual(f.groups, [id], text);
      assert.equal(r.flags.length, 1);
      assert.ok(f.fixes[0].length > 0);
      assert.equal(f.parts.find(p => p.level).text.toLowerCase(), hit.toLowerCase());
    }
    assert.deepEqual(score(miss).flags, [], miss);
  });
}

test("Dấu +: tính đến từ thứ 3, không tính từ thứ 4", () => {
  assert.equal(score("It treats very stubborn acne").high, 1);
  assert.equal(score("It treats very stubborn adult acne").high, 0);
  assert.equal(score("It erases wrinkles, treats dry skin").high, 1);
});
test("Dấu + không vượt qua ranh giới câu", () => assert.equal(score("A treat. Acne is a word").high, 0));
test("Không đủ cụm thì không gắn: wrinkle và collagen đứng riêng", () =>
  assert.equal(score("Collagen serum and wrinkles").flags.length, 0));
test("Nháy cong được đổi, câu gốc giữ nguyên", () => {
  assert.equal(points("I’ve slept").Hook, 14);
  const f = flag("It’s a “miracle” 😀");
  assert.equal(f.parts.map(p => p.text).join(""), "It’s a “miracle” 😀");
  assert.equal(f.parts.find(p => p.level).text, "miracle");
});
test("Một câu nhiều cụm chỉ tính một lần, theo mức cao nhất, hiện đủ cách sửa", () => {
  const r = score("This magic balm heals instantly");
  assert.deepEqual([r.high, r.check, r.criteria[6].points], [1, 0, 10]);
  assert.deepEqual(r.flags[0].groups, [1, 14, 15]);
  assert.equal(r.flags[0].fixes.length, 3);
});
test("Cụm chồng nhau: chữ không bị lặp", () => {
  const f = flag("It will treat your acne today");
  assert.deepEqual(f.groups, [2, 6]);
  assert.deepEqual(f.parts.map(p => p.text), ["It will ", "treat your acne", " today"]);
});
test("Check trừ 5 và không kéo trần; Safety không dưới 0", () => {
  const r = score(A.replace("soft.", "soft overnight."));
  assert.deepEqual([r.score, r.cap, r.check], [88, null, 1]);
  assert.equal(points("Magic.\nMagic.\nMagic.\nMagic.\nMagic.").Safety, 0);
});
test("Trần không làm giảm điểm thì không báo trần", () => {
  const r = score("It heals");
  assert.equal(r.score, r.sum);
  assert.equal(r.cap, null);
});
test("Cắt câu", () => {
  assert.deepEqual(sentences("Only 4.8 stars! Wow!! Ok?\nNext line\r\n\n✨\nEnd."), ["Only 4.8 stars!", "Wow!!", "Ok?", "Next line", "End."]);
});
test("Hook", () => {
  const twelve = "one two three four five six seven eight nine ten eleven twelve";
  assert.equal(points(twelve).Hook, 14);
  assert.equal(points(twelve + " more").Hook, 6);
  assert.equal(points("Introducing 1 new serum").Hook, 14);
  assert.equal(points("“Shop now” for serum").Hook, 14);
  assert.equal(points("Shopping now for serum").Hook, 20);
});
test("Real person: lời trong ngoặc kép từ 4 từ", () => {
  assert.equal(points('She said "it is so nice"')["Real person"], 8);
  assert.equal(points('She said "so very nice"')["Real person"], 0);
  assert.equal(points("Some things")["Real person"], 0);
});
test("Proof, Specifics, Call to action", () => {
  assert.equal(points("1,200 very happy customers").Proof, 8);
  assert.equal(points("1,200 very happy loyal customers").Proof, 0);
  assert.equal(points("4.8 stars").Proof, 8);
  assert.equal(points("10% niacinamide gel").Specifics, 10);
  assert.equal(points("50ml").Specifics, 3);
  assert.equal(points("5 great things").Specifics, 0);
  assert.equal(points("Try it. Two. Three.")["Call to action"], 0);
  assert.equal(points("One. Learn more. Three.")["Call to action"], 5);
});

test("Xong khi 7: 1500 chấm được, 1501 báo quá dài, đếm sau khi bỏ khoảng trắng hai đầu", () => {
  const long = n => "the " + "a".repeat(n - 4);
  assert.equal(problem(long(1500)), null);
  assert.equal(problem("  \n" + long(1500) + "\n "), null);
  assert.equal(problem(long(1501)), "long");
});
test("Xong khi 8: ô rỗng và bài không phải tiếng Anh", () => {
  assert.equal(problem(""), "empty");
  assert.equal(problem(" \n\t "), "empty");
  const vi = "Da em căng rát sau mỗi lần tắm. Sữa rửa mặt yến mạch giúp da mềm hơn.";
  assert.equal(problem(vi), "english");
  assert.equal(problem(vi.normalize("NFD")), "english");
  assert.equal(problem("Meine Haut war nach dem Duschen immer sehr trocken"), "english");
  assert.equal(problem("Seven words here but no common ones"), null);
  assert.equal(problem(A), null);
  assert.equal(problem("abcdefghi é"), null);         // đúng 10% thì vẫn qua
  assert.equal(problem("abcdefgh é"), "english");
});
test("Bài chỉ có emoji không làm hỏng máy chấm", () => assert.equal(score("😀😀").criteria[0].points, 0));

/* ---------- lượt 2: L1, mục 10 của đặc tả, emoji dính sau dấu kết câu ---------- */
// Viết emoji bằng mã để thấy rõ ký tự ẩn U+FE0F và khung phím U+20E3.
const TICK = "\u2714\uFE0F", HEART = "\u2764\uFE0F", SUN = "\u2600\uFE0F", BOLT = "\u26A1\uFE0F", DOWN = "\u2B07\uFE0F", KEY1 = "1\uFE0F\u20E3";
const counts = text => { const r = score(text); return [r.high, r.check]; };

test("L1: emoji có ký tự ẩn dính trước cụm từ vẫn bị gắn, câu gốc giữ nguyên", () => {
  for (const e of [TICK, HEART, SUN, BOLT, DOWN, KEY1, "1\u20E3"]) {
    const r = score(`${A}\n${e}Heals skin\n${e}Boosts collagen`);
    assert.deepEqual([r.score, r.high], [29, 2], e);
    assert.deepEqual(r.flags.map(f => f.line), [e + "Heals skin", e + "Boosts collagen"]);
    assert.deepEqual(r.flags[0].parts.map(p => p.text), [e, "Heals", " skin"]);
  }
});
test("L1: emoji có ký tự ẩn dính sau cụm từ", () => assert.deepEqual(counts(`It heals${TICK}`), [1, 0]));
test("L1: emoji nằm giữa cụm + không bị đếm là từ", () => {
  for (const e of [HEART, KEY1]) assert.deepEqual(flag(`treats ${e} ${e} ${e} acne`)?.groups, [2], e);
});
test("L1: emoji đứng riêng ở dòng đầu hoặc cuối không phải là câu, bài A vẫn 93", () => {
  for (const e of [HEART, SUN, KEY1]) {
    assert.equal(score(`${A}\n${e}\n${e}`).score, 93, e);
    assert.equal(score(`${e}\n${A}`).score, 93, e);
  }
});
test("L1, giữ như cũ: chữ có dấu rời vẫn là một từ", () => {
  assert.equal(points(Array(12).fill("ne\u0301e").join(" ")).Hook, 14);       // đúng 12 từ
  assert.deepEqual(counts("cure\u0301"), [0, 0]);
});

test("P1: dấu đóng ngoặc sau dấu kết câu thuộc câu trước", () => {
  assert.deepEqual(sentences('"One." "Two!" (Three?) [Four.] ‘Five.’ “Six.” Seven'),
    ['"One."', '"Two!"', "(Three?)", "[Four.]", "‘Five.’", "“Six.”", "Seven"]);
  assert.deepEqual(sentences('“(One.)” Two'), ["“(One.)”", "Two"]);
  assert.deepEqual(sentences('Say "one."two'), ['Say "one."two']);
});
test("P1: bài A thêm hai câu trong ngoặc kép: 93, 49, 29", () => {
  assert.equal(score(A).score, 93);
  assert.equal(score(A + ' "It erases wrinkles."').score, 49);
  assert.equal(score(A + ' "It erases wrinkles." "It boosts collagen."').score, 29);
  assert.equal(score(A + " “It erases wrinkles.” “It boosts collagen.”").score, 29);
});

test("Emoji dính sau dấu kết câu vẫn tách câu, emoji thuộc câu trước", () => {
  for (const e of ["✨", "😀😀", TICK, KEY1, "👩🏽‍🔬", "🇻🇳", "✨" + HEART]) {
    for (const gap of [" ", ""]) {
      const text = `It erases wrinkles.${e}${gap}It boosts collagen.`;
      assert.deepEqual(sentences(text), ["It erases wrinkles." + e, "It boosts collagen."], text);
      assert.equal(score(A + " " + text).score, 29, text);
    }
  }
});
test("Emoji dính cùng dấu đóng ngoặc", () => {
  assert.deepEqual(sentences('"One."✨ Two'), ['"One."✨', "Two"]);
  assert.deepEqual(sentences('"One.✨" Two'), ['"One.✨"', "Two"]);
  assert.deepEqual(sentences('One.✨"Two." Three'), ["One.✨", '"Two."', "Three"]);
});
test("Giữ như cũ: số 4.8 và dấu © ® ™ không làm tách câu", () =>
  assert.deepEqual(sentences("Only 4.8 stars at Dr.™Jart"), ["Only 4.8 stars at Dr.™Jart"]));

test("P2 nhóm 5: No fillers, no fragrance. không bị gắn", () => {
  for (const t of ["No fillers, no fragrance.", "Zero added fillers or dyes.", "✨ No parabens, silicones and filler", "No\u2010fillers, no\u2010dyes."])
    assert.deepEqual(counts(t), [0, 0], t);
});
test("P2 nhóm 5, vẫn High: từ ngoài danh sách, hoặc không mở bằng no, zero", () => {
  for (const t of ["No fillers, no needles.", "Plump lips, no fillers.", "Added fillers, no dyes.", "No fillers, no botox."])
    assert.deepEqual(counts(t), [1, 0], t);
});
test("P2 nhóm 8: 30-day money-back guarantee. không bị gắn", () => {
  for (const t of ["30-day money-back guarantee.", "Money back guarantee", "MONEY\u2013BACK GUARANTEE"])
    assert.deepEqual(counts(t), [0, 0], t);
});
test("P2 nhóm 8, vẫn High: có kết quả, bệnh, dấu vết da, hoặc guaranteed", () => {
  for (const t of ["Results in 7 days, money-back guarantee.", "It works, money-back guarantee.", "Acne money-back guarantee.",
    "Fine\u2011lines money-back guarantee.", "Money-back guaranteed.", "We guarantee glow.", "Get your money back, we guarantee it."])
    assert.deepEqual(counts(t), [1, 0], t);
});
test("P2: ngoại lệ chỉ bỏ đúng lần khớp đó, cụm khác trong câu vẫn bị gắn", () => {
  const f = flag("We guarantee glow or money-back guarantee");
  assert.deepEqual(f.parts.map(p => p.text), ["We ", "guarantee", " glow or money-back guarantee"]);
  assert.deepEqual(flag("My forever serum heals").groups, [1]);
  assert.deepEqual(flag("Botox? no, money-back guarantee").groups, [5]);
});
test("P2 nhóm 9: My forever serum. không bị gắn", () => {
  for (const w of ["serum", "cleanser", "moisturizer", "sunscreen", "cream", "balm", "gel", "foam"])
    assert.deepEqual(counts(`My forever ${w}.`), [0, 0], w);
  assert.deepEqual(counts("My forever\u2011serum."), [0, 0]);
});
test("P2 nhóm 9, vẫn High: Smooth skin forever.", () => {
  for (const t of ["Smooth skin forever.", "My forever skin.", "A forever serum.", "My skin forever, serum.", "My forever, serum."])
    assert.deepEqual(counts(t), [1, 0], t);
});
test("P2 để sau: embarrassed và kids vẫn bị gắn", () => {
  assert.deepEqual(counts("I was embarrassed by how many half-used creams I had."), [1, 0]);
  assert.deepEqual(counts("Once the kids are asleep"), [0, 1]);
});

test("P3: bài tiếng Anh thật được chấm ngay", () => {
  assert.equal(problem("Dry skin loves oat. Soft after one wash. Order today."), null);
  for (const w of ["after", "before", "from", "when", "every", "made", "dry", "soft", "feels"])
    assert.equal(problem("Zeven woorden staan hier nu bij elkaar " + w), null, w);
});

test("P4: mọi kiểu gạch thay cho khoảng trắng và gạch nối trong cụm", () => {
  assert.deepEqual(counts("Before-and-after photos."), [0, 1]);
  for (const d of ["-", "\u2010", "\u2011", "\u2012", "\u2013", "\u2014", "\u2015", "\u2212", " \u2013 "]) {
    assert.deepEqual(flag(`FDA${d}approved.`)?.groups, [11], d);
    assert.deepEqual(flag(`Do${d}you${d}have${d}acne?`)?.groups, [6], d);
    assert.deepEqual(flag(`It erases fine${d}lines`)?.groups, [3], d);
  }
  assert.deepEqual(flag("toxin free").groups, [18]);
  assert.equal(flag("Now FDA\u2013approved!").parts[1].text, "FDA\u2013approved");   // giữ chữ gốc
});
test("P4, giữ như cũ: luật gạch không áp cho 7 tiêu chí", () => assert.equal(points("fragrance free").Specifics, 0));
test("P4: số liền fl oz được 3 điểm Specifics", () => {
  assert.equal(points("1.7 fl oz").Specifics, 3);
  assert.equal(points("some fl oz").Specifics, 0);
});
test("Tách câu không bị treo với chuỗi ký tự ẩn hoặc dấu đóng lặp lại", () => {
  // 25 cặp là đủ để bản hỏng vượt 0,5 giây mà test vẫn chạy xong.
  for (const [unit, n] of [["\uFE0F\u20E3", 25], ["1\uFE0F\u20E3", 25], [")", 1400], ["'\u2714\uFE0F", 450], [".\uFE0F\u20E3", 450], ["\u200D", 1400]]) {
    const start = process.hrtime.bigint();
    score("a." + unit.repeat(n) + "x");
    assert.ok(process.hrtime.bigint() - start < 500000000n, JSON.stringify(unit));
  }
});

/* ---------- lượt 3: L2, số chú thích, ký tự ẩn và dấu ™ * † dính vào cụm ---------- */
const INVISIBLE = ["\u200B", "\u00AD", "\u2060"], MARKS = ["\u2122", "\u00AE", "\u00A9", "*", "\u2020", "\u2021", "\u2122\uFE0F"];
const NOTES = ["\u00B9", "\u00B2", "\u00B3", "\u2070", "\u00B9\u00B2", "\u2460", "\u2776"];
const shown = (text, i = 0) => score(text).flags[i]?.parts.map(p => p.text);

test("L2: số chú thích sau cụm, bài A còn 29, câu hiện ra giữ chữ gốc", () => {
  const r = score(A + " Erases wrinkles\u00B9. Boosts collagen\u00B2.");
  assert.deepEqual([r.score, r.high], [29, 2]);
  assert.deepEqual(r.flags.map(f => f.line), ["Erases wrinkles\u00B9.", "Boosts collagen\u00B2."]);
  assert.deepEqual(r.flags[0].parts.map(p => p.text), ["Erases wrinkles", "\u00B9."]);
});
test("L2: số chú thích, số khoanh tròn dính sau, dính trước, hoặc nằm giữa cụm", () => {
  for (const n of NOTES) {
    assert.deepEqual(flag(`Clinically proven${n} to hydrate.`)?.groups, [17], n);
    assert.deepEqual(flag(`Clinically${n} proven to hydrate.`)?.groups, [17], n);
    assert.deepEqual(flag(`Treats${n} stubborn${n} acne${n}`)?.groups, [2], n);
    assert.deepEqual(shown(n + "Heals skin"), [n, "Heals", " skin"], n);
    assert.deepEqual(flag(n + "Boosts collagen")?.groups, [4], n);
  }
});
test("Dấu ™ ® © * † ‡ dính sau cụm hoặc sau một từ trong cụm", () => {
  for (const m of MARKS) {
    assert.deepEqual(shown(`Now with botox${m} inside`), ["Now with ", "botox", m + " inside"], m);
    assert.deepEqual(shown(`It is FDA${m} approved${m}.`), ["It is ", `FDA${m} approved`, m + "."], m);
    assert.deepEqual(flag(`Erases${m} fine${m} lines${m}`)?.groups, [3], m);
    assert.deepEqual(flag(`Heals${m}skin`)?.groups, [1], m);
  }
});
test("Ký tự ẩn nằm trong hoặc dính cụm: vẫn bị gắn, tô đúng chữ gốc", () => {
  for (const c of INVISIBLE) {
    const name = "U+" + c.charCodeAt(0).toString(16);
    assert.deepEqual(shown(`${c}It he${c}${c}als dry${c} skin`), [`${c}It `, `he${c}${c}als`, ` dry${c} skin`], name);
    assert.deepEqual(shown(`Erases${c} fi${c}ne ${c}lin${c}es${c}\u00B9.`), [`Erases${c} fi${c}ne ${c}lin${c}es`, `${c}\u00B9.`], name);
    assert.equal(score(`${A} Erases wrin${c}kles. Boosts colla${c}gen.`).score, 29, name);
  }
});
test("Lượt 3, giữ như cũ: ghép chữ không tạo ra cụm giả, bài A có dấu vẫn 93", () => {
  for (const c of INVISIBLE) assert.deepEqual(counts(`a se${c}cure, heal${c}thy look`), [0, 0]);
  assert.deepEqual(counts("30-day money-back guarantee*."), [0, 0]);
  assert.equal(score(A.replace("cleanser", "cleanser\u2122\u00B9").replace("skin", "s\u00ADkin")).score, 93);
});

/* ---------- 26/12b: số chú thích là số thường dính vào chữ, và dấu chú thích đứng sau dấu kết câu ---------- */
test("Số thường dính vào cụm: Clinically proven1 bị gắn nhóm 17", () => {
  assert.deepEqual(flag("Clinically proven1")?.groups, [17]);
});
test("Số thường dính sau, dính trước, giữa cụm, nhiều số, chữ hoa, cuối dòng, trong ngoặc vuông", () => {
  for (const [text, groups] of [
    ["1Heals skin", [1]], ["1Heals2 skin", [1]], ["Clinically1 proven to hydrate", [17]], ["Clinically proven1,2 to hydrate", [17]],
    ["Treats1 very2 stubborn3 acne4", [2]], ["Erases fine1 lines2\nOk", [3]], ["Boosts collagen12", [4]], ["ERASES WRINKLES1", [3]],
    ["Erases wrinkles1.", [3]], ["FDA1-approved2", [11]], ["Clinically[1] proven", [17]]
  ]) assert.deepEqual(flag(text)?.groups, groups, text);
  assert.deepEqual(shown("Clinically1 proven2 now"), ["Clinically1 proven", "2 now"]);      // giữ chữ gốc
  assert.equal(score(A + " Erases wrinkles1. Boosts collagen2.").score, 29);
});
test("Ngoại lệ ở mục 10 vẫn đúng khi có số chú thích", () => {
  for (const t of ["My1 forever serum2.", "No fillers1, no fragrance2.", "30-day money-back1 guarantee2."])
    assert.deepEqual(counts(t), [0, 0], t);
  assert.deepEqual(counts("No1 filler"), [1, 0]);      // No1 là hạng nhất, không phải "no"
});
test("Dấu chú thích sau dấu kết câu vẫn tách hai câu, dấu thuộc câu trước", () => {
  for (const n of ["1", "12", "1,2", "1\u20132", "[1]", "(1)", "\u00B9", "\u00B9\u00B2", "\u2460", "*", "**", "\u2020", "\u2021", "\u200B", "\u00B9\u2728"]) {
    for (const end of [".", "!", "?", ".\u201D"]) {
      const text = `Erases wrinkles${end}${n} boosts collagen${end}${n}`;
      assert.deepEqual(sentences(text), [`Erases wrinkles${end}${n}`, `boosts collagen${end}${n}`], text);
      assert.equal(score(A + " " + text).score, 29, text);
    }
  }
});
test("Số chú thích sau dấu chấm không được tính là số ở Hook", () =>
  assert.equal(points("So nice.1 Ok").Hook, points("So nice. Ok").Hook));
test("Câu lành: không bị gắn, không bị tách câu", () => {
  for (const t of ["SPF50 for dry skin", "Pack of 12", "Rated 4.8 stars by users", "Vitamin B12 serum", "24h hydration", "Our No.1 serum feels soft",
    "No.1 in Korea", "Stays soft.24 hours of moisture", "See vol.2 today", "Save .5 oz", "Only $9.99 today", "Retinol0.5% serum", "50ml gel",
    "A secure1 look", "Skin1004 ampoule", "Dr.\u2122 Jart cream", "Version v.2 is here"]) {
    assert.deepEqual(counts(t), [0, 0], t);
    assert.deepEqual(sentences(t), [t], t);
  }
  assert.equal(points("SPF50").Specifics, 0);          // như cũ
});
test("Chuỗi số và dấu chú thích dài không làm treo trang", () => {
  for (const [unit, n] of [["1", 1400], ["1,", 700], [")1", 700], ["*\uFE0F\u20E3", 450], ["*", 1400], [".1 ", 450], ["\u00B9)", 700], ["heals1", 230], ["[1]", 460], ["a.)1", 350]]) {
    const start = process.hrtime.bigint();
    score("a." + unit.repeat(n) + "x");
    assert.ok(process.hrtime.bigint() - start < 500000000n, JSON.stringify(unit));
  }
});
