"use strict";
/* Chấm điểm theo mục 3, 4, 5, 10 của 02-spec.md. Không đụng tới giao diện.
   Trình duyệt: window.HookScore. Node: require("./score.js"). */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.HookScore = api;
})(typeof globalThis === "object" ? globalThis : this, function () {
  const MAX_AD = 1500;

  /* ---------- từ và cụm từ ---------- */
  // Một từ: số có dấu phẩy/chấm ở giữa (1,200), hoặc chữ có nháy/gạch nối ở giữa (I'm, fragrance-free).
  const WORD = /\d+(?:[.,]\d+)+|[\p{L}\p{N}\p{M}]+(?:['-][\p{L}\p{N}\p{M}]+)*/gu;
  const words = s => s.match(WORD) || [];

  // Làm sạch câu trước khi đếm từ, khớp cụm. Mọi ký tự làm máy đọc sai chữ đều xử lý ở đây:
  // bỏ ký tự ẩn nằm trong chữ; nháy cong thành nháy thẳng; che emoji mà máy tưởng là chữ (U+FE0F, số trong khung phím);
  // số chú thích, số khoanh tròn và dấu ™ ® © * † ‡ thành khoảng trắng.
  // at[i] là vị trí trong câu gốc của ký tự thứ i trong text, để chữ hiện ra vẫn là chữ gốc.
  const KEYCAP = "[0-9#*]?\\uFE0F?\\u20E3";
  const INVISIBLE = /[\u200B\u00AD\u2060]/;
  const HIDDEN = new RegExp(KEYCAP + "|([\\p{No}\u2122\u00AE\u00A9*\u2020\u2021][\\uFE0E\\uFE0F]?)|[\\uFE00-\\uFE0F]", "gu");

  // Số chú thích viết bằng số thường, khi chép từ trang web làm mất dạng số nhỏ. Tối đa 2 chữ số, có thể nối bằng phẩy hay gạch (1,2).
  // Dính vào chữ (proven1, 1Heals): chỉ che khi chữ đó nằm trong KNOWN, nên SPF50, B12, 24h không bị đụng tới.
  // Đứng sau dấu kết câu (wrinkles.1): dấu chấm phải đi sau chữ, không phải sau số (4.8), chữ viết tắt (No.1) hay trước đơn vị đo (24 hours).
  const KNOWN = new Set();          // các từ trong cụm rủi ro và ngoại lệ, từ 2 chữ cái, trừ "no" vì No1 là hạng nhất; riskSource và NO_LIST điền vào
  const learn = list => list.forEach(p => p.toLowerCase().split(/[^a-z]+/).forEach(w => w.length > 1 && w !== "no" && KNOWN.add(w)));
  const REF = "\\d{1,2}(?:[,\u2013-]\\d{1,2})*(?!\\d)";
  const BRACKET = `\\[${REF}\\]`;
  const GLUED = new RegExp(`(?<![\\p{L}\\p{N}\\p{M}]|\\d[.,])(${REF})?(\\p{L}+)(${REF})?(?![\\p{L}\\p{N}\\p{M}%]|[.,]\\d)`, "gu");
  const CLOSE = "[\"'\u201D\u2019)\\]]*";
  const ABBREVIATION = "(?<!(?<![\\p{L}\\p{N}])(?:no|nr|vol|ver|vs|pt|st|dr|fig|ch|\\p{L})\\.)";
  const AFTER_END = `(?<=(?:[\\p{L}\\p{M}%"'\u201D\u2019)\\]][.!?]*|[!?])[.!?]${CLOSE})${ABBREVIATION}(?:${REF}|${BRACKET}|\\(${REF}\\))`
    + `(?=${CLOSE}(?:\\s|$))(?!\\s*(?:ml|oz|fl\\s+oz|g|days|weeks|hours|minutes)(?!\\p{L}))`;
  const NOTE = new RegExp(`${BRACKET}|${AFTER_END}`, "giu");
  const blank = s => " ".repeat(s.length);
  const unglue = s => s.replace(NOTE, blank).replace(GLUED, (m, pre = "", word, post = "") =>
    KNOWN.has(word.toLowerCase()) ? blank(pre) + word + blank(post) : m);

  function clean(raw) {
    const at = [...raw.split("").keys()].filter(i => !INVISIBLE.test(raw[i]));
    const text = at.map(i => raw[i]).join("").replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"')
      .replace(HIDDEN, (m, mark) => (mark ? " " : "\u25AA").repeat(m.length));
    return { text: unglue(text), at };
  }
  const straighten = s => clean(s).text;

  // Khớp nguyên từ, không phân biệt hoa thường. Cụm dài đứng trước để được ưu tiên.
  function phraseSource(list, gaps = / /g, gap = "\\s+") {
    return "(?<![\\p{L}\\p{N}\\p{M}])(?:" + list.slice().sort((a, b) => b.length - a.length)
      .map(p => p.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&").replace(gaps, gap))
      .join("|") + ")(?![\\p{L}\\p{N}\\p{M}])";
  }
  const phrases = list => new RegExp(phraseSource(list), "giu");
  // Riêng cụm rủi ro: chỗ có khoảng trắng hay gạch nối khớp với mọi kiểu gạch và khoảng trắng.
  const GAP = "[\\s\\-\\u2010-\\u2015\\u2212]+";
  const riskSource = list => (learn(list), phraseSource(list, /[ -]/g, GAP));
  const riskPhrases = list => new RegExp(riskSource(list), "giu");
  const split = s => s.split(",").map(x => x.trim());

  /* ---------- 19 nhóm từ rủi ro ---------- */
  const DISEASE = split("acne, eczema, rosacea, psoriasis, dermatitis, melasma");
  const MARKS = split("wrinkle, wrinkles, fine lines, dark spots, scars");
  const group = (id, level, list, fix, near) =>
    ({ id, level, fix, lead: riskPhrases(split(list)), near: near ? riskPhrases(near) : null });

  const GROUPS = [
    group(1, "high", "cure, cures, cured, heal, heals", "Say how skin feels or looks."),
    group(2, "high", "treat, treats, treating", "Remove the condition. Describe the skin type.", DISEASE),
    group(3, "high", "erase, erases, remove, removes, reverse, reverses, eliminate, eliminates", 'Try "reduces the look of fine lines".', MARKS),
    group(4, "high", "boost, boosts, increase, increases, stimulate, stimulates, rebuild, rebuilds", 'Try "skin looks firmer".', ["collagen"]),
    group(5, "high", "botox, filler, fillers, prescription strength", "Remove the comparison with medicine."),
    group(6, "high", "do you have, suffer from, suffering from, struggling with, your", "Talk about the product, not the reader.", DISEASE.concat(MARKS)),
    group(7, "high", "ugly, disgusting, embarrassing, embarrassed, ashamed, hate your skin", "Start with a positive moment."),
    group(8, "high", "guarantee, guaranteed, 100% effective, works for everyone", "Remove the promise. Share a real review."),
    group(9, "high", "permanent, permanently, forever, once and for all", "Say how long one use lasts, if tested."),
    group(10, "high", "no side effects, zero side effects, 100% safe", 'Try "patch test first".'),
    group(11, "high", "fda approved, fda-approved", "Remove this claim."),
    group(12, "high", "whitening, bleaching, fairer skin", 'Try "more even-looking skin".'),
    group(13, "check", "before and after, before & after, before/after", "Describe one result in words."),
    group(14, "check", "overnight, instantly, instant results", "Give a realistic time, if tested."),
    group(15, "check", "miracle, magic, magical", "Name the ingredient instead."),
    group(16, "check", "flawless, perfect skin, poreless", 'Try "smoother-looking skin".'),
    group(17, "check", "clinically proven, dermatologist recommended, doctor recommended", "Name the test, or remove it."),
    group(18, "check", "detox, toxin-free, chemical-free", "List what is in the formula."),
    group(19, "check", "teen, teens, teenager, teenagers, kids", "Write for adults 18 or older.")
  ];

  // Ngoại lệ ở mục 10: trả về true thì bỏ đúng lần khớp đó. before, after là phần câu nằm hai bên cụm.
  const NO_LIST = new Set(split("no, zero, added, and, or, filler, fillers, fragrance, fragrances, perfume, paraben, parabens, sulfate, sulfates, dye, dyes, silicone, silicones, alcohol, additives"));
  learn([...NO_LIST]);
  const MONEY_BACK = new RegExp(riskSource(["money back"]) + GAP + "$", "iu");
  const PROMISE = riskPhrases(DISEASE.concat(MARKS, split("result, results, work, works")));
  const MY = new RegExp(riskSource(["my"]) + GAP + "$", "iu");
  const PRODUCT = new RegExp("^" + GAP + riskSource(split("serum, cleanser, moisturizer, sunscreen, cream, balm, gel, foam")), "iu");
  const SAFE = {
    5: (hit, before, after, s) => {
      const list = words(s.toLowerCase()).flatMap(w => w.split("-"));
      return /^fillers?$/.test(hit) && (list[0] === "no" || list[0] === "zero") && list.every(w => NO_LIST.has(w));
    },
    8: (hit, before, after, s) => hit === "guarantee" && MONEY_BACK.test(before) && s.search(PROMISE) < 0,
    9: (hit, before, after) => hit === "forever" && MY.test(before) && PRODUCT.test(after)
  };

  // Tìm cụm trong `near` bắt đầu ở một trong 3 từ kế tiếp, tính từ vị trí `from`. Trả về chỗ kết thúc hoặc -1.
  function nearEnd(s, from, near) {
    const rest = s.slice(from);
    for (const m of rest.matchAll(near)) {
      if (words(rest.slice(0, m.index)).length <= 2) return from + m.index + m[0].length;
    }
    return -1;
  }

  /* ---------- câu ---------- */
  // Câu kết thúc ở xuống dòng, hoặc ở . ! ? rồi các dấu đóng ngoặc, khi sau đó là khoảng trắng hay hết bài.
  // Emoji dính ngay sau dấu kết câu cũng kết thúc câu. Dấu đóng và emoji thuộc câu trước.
  // Đoạn không có chữ hay số (dòng trống, một emoji đứng riêng) không tính là câu.
  // Mỗi ký tự chỉ được khớp theo một cách, nếu không chuỗi ký tự ẩn dài sẽ làm treo trang.
  // Dấu chú thích sau dấu kết câu (¹ * † hay số thường) cũng thuộc câu trước, và vẫn cần khoảng trắng hay hết bài ở sau.
  const EMOJI = "(?:" + KEYCAP + "|(?![\u00A9\u00AE\u2122]|\\uFE0F\\u20E3)[\\p{Emoji_Presentation}\\p{Extended_Pictographic}\\u200D\\uFE0E\\uFE0F])";
  const MARK = `(?:(?!\\*\\uFE0F?\\u20E3)[\\p{No}*\\u2020\\u2021\\u200B\\u00AD\\u2060]|${AFTER_END})`;
  const END = new RegExp(`[.!?](?:(?:${CLOSE}(?:${EMOJI}|${MARK}))*${CLOSE}(?=\\s|$)|(?:${CLOSE}${EMOJI})+)`, "giu");
  function sentences(text) {
    return text.replace(END, "$&\n").split(/[\r\n\u2028\u2029]+/)
      .map(s => s.trim()).filter(s => words(straighten(s)).length > 0);
  }

  function flagSentence(raw) {
    const { text: s, at: origin } = clean(raw), hits = [];
    for (const g of GROUPS) {
      for (const m of s.matchAll(g.lead)) {
        const after = m.index + m[0].length;
        if (SAFE[g.id] && SAFE[g.id](m[0].toLowerCase(), s.slice(0, m.index), s.slice(after), s)) continue;
        const end = g.near ? nearEnd(s, after, g.near) : after;
        if (end > 0) hits.push({ start: origin[m.index], end: origin[end - 1] + 1, level: g.level, id: g.id, fix: g.fix });
      }
    }
    if (!hits.length) return null;

    // Gộp chỗ tô bị chồng nhau, giữ mức cao hơn.
    const spans = [];
    for (const h of hits.slice().sort((a, b) => a.start - b.start || b.end - a.end)) {
      const last = spans[spans.length - 1];
      if (last && h.start < last.end) {
        last.end = Math.max(last.end, h.end);
        if (h.level === "high") last.level = "high";
      } else spans.push({ start: h.start, end: h.end, level: h.level });
    }
    const parts = [];
    let at = 0;
    for (const p of spans) {
      if (p.start > at) parts.push({ text: raw.slice(at, p.start), level: null });
      parts.push({ text: raw.slice(p.start, p.end), level: p.level });
      at = p.end;
    }
    if (at < raw.length) parts.push({ text: raw.slice(at), level: null });

    const groups = [...new Set(hits.map(h => h.id))].sort((a, b) => a - b);
    return {
      line: raw,
      level: hits.some(h => h.level === "high") ? "high" : "check",
      groups,
      fixes: groups.map(id => GROUPS[id - 1].fix),
      parts
    };
  }

  /* ---------- 7 tiêu chí ---------- */
  const NUMBER = /(?<![\p{L}\p{N}\p{M}])\d+(?:[.,]\d+)*\p{L}*/gu;      // 214, 1,200, 10k
  const HOOK_WORDS = phrases(split("skin, face, dry, oily, dull, tight, flaky, greasy, redness, sunscreen, serum, cleanser, moisturizer"));
  const BRAND_OPENING = new RegExp("^[^\\p{L}\\p{N}]*" + phraseSource(split("introducing, welcome to, we are, our brand, buy now, shop now, check out")), "iu");
  const FIRST_PERSON = phrases(split("i, i'm, i've, my, me"));
  const MOMENT = phrases(split("morning, night, tonight, shower, gym, work, bed, day, week, winter, summer"));
  const FEEL = phrases(split("feel, feels, look, looks, leaves, helps, soft, softer, smooth, smoother, hydrated, comfortable, lightweight"));
  const READER = phrases(split("you, your"));
  const CROWD = phrases(split("customers, people, users, buyers, reviews, stars"));
  const EVIDENCE = phrases(split("review, reviews, tested, study, survey, rated"));
  const INGREDIENT = phrases(split("niacinamide, hyaluronic acid, vitamin c, retinol, ceramide, ceramides, oat, aloe, glycerin, spf, squalane, salicylic acid"));
  const MEASURE = /(?<![\p{L}\p{N}\p{M}])\d+(?:[.,]\d+)*\s*(?:%|(?:ml|oz|fl\s+oz|g|days|weeks|hours|minutes)(?![\p{L}\p{N}\p{M}]))/iu;
  const SKIN_OR_FORM = phrases(split("dry skin, oily skin, sensitive skin, combination skin, gel, cream, balm, foam, fragrance-free"));
  const ACTION = phrases(split("shop, try, order, get, see, tap, click, learn more"));

  const has = (list, re) => list.some(s => s.search(re) >= 0);
  const quoted = t => [...t.matchAll(/"([^"]*)"/g)].some(m => words(m[1]).length >= 4);
  const crowdNumber = s => [...s.matchAll(NUMBER)].some(m => nearEnd(s, m.index + m[0].length, CROWD) > 0);

  function score(ad) {
    const text = String(ad).trim();
    const raw = sentences(text), list = raw.map(straighten);
    const first = list[0];
    const flags = raw.map(flagSentence).filter(Boolean);
    const high = flags.filter(f => f.level === "high").length;
    const check = flags.length - high;

    const criteria = [
      ["Hook", 20, first === undefined ? 0
        : (words(first).length <= 12 ? 8 : 0)
          + (first.search(NUMBER) >= 0 || first.search(HOOK_WORDS) >= 0 ? 6 : 0)
          + (BRAND_OPENING.test(first) ? 0 : 6)],
      ["Real person", 15, (has(list, FIRST_PERSON) || quoted(straighten(text)) ? 8 : 0) + (has(list, MOMENT) ? 7 : 0)],
      ["Benefit", 15, (has(list, FEEL) ? 8 : 0) + (has(list, READER) ? 7 : 0)],
      ["Proof", 15, (list.some(crowdNumber) ? 8 : 0) + (has(list, EVIDENCE) ? 7 : 0)],
      ["Specifics", 10, (has(list, INGREDIENT) ? 4 : 0) + (has(list, MEASURE) ? 3 : 0) + (has(list, SKIN_OR_FORM) ? 3 : 0)],
      ["Call to action", 5, has(list.slice(-2), ACTION) ? 5 : 0],
      ["Safety", 20, Math.max(0, 20 - 10 * high - 5 * check)]
    ].map(([name, max, points]) => ({ name, max, points }));

    const sum = criteria.reduce((n, c) => n + c.points, 0);
    const limit = high >= 2 ? 29 : high === 1 ? 49 : 100;
    return { score: Math.min(sum, limit), sum, cap: sum > limit ? limit : null, criteria, flags, high, check };
  }

  /* ---------- trạng thái ô dán bài ---------- */
  const COMMON = phrases(split("the, and, with, is, are, this, that, you, your, my, for, of, it, our, after, before, from, when, every, made, dry, soft, feels"));
  function looksEnglish(text) {
    const t = straighten(text.normalize("NFC"));
    const letters = t.match(/\p{L}/gu) || [];
    const other = letters.filter(c => !/[A-Za-z]/.test(c)).length;
    if (other * 10 > letters.length) return false;
    return words(t).length < 8 || t.search(COMMON) >= 0;
  }
  // Trả về "empty", "long", "english" hoặc null khi chấm được. Kiểm đúng thứ tự của đặc tả.
  function problem(ad) {
    const text = String(ad).trim();
    if (!text.length) return "empty";
    if (text.length > MAX_AD) return "long";
    return looksEnglish(text) ? null : "english";
  }

  return { MAX_AD, score, problem, sentences };
});
