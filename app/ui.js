"use strict";
/* Giao diện. Mọi chữ đều vào trang qua textContent hoặc value, không ghép chuỗi HTML. */
(() => {
const { score, problem, MAX_AD } = window.HookScore;
const { reviewLink, replyLink, read, MAX_NOTE } = window.HookLink;

const ABOUT = {
  "Hook": "A short first line about skin, with no brand intro.",
  "Real person": "Sounds like someone talking about their day.",
  "Benefit": "Says how skin feels or looks, and speaks to you.",
  "Proof": "Customer numbers, reviews or a test.",
  "Specifics": "Ingredient, size and skin type.",
  "Call to action": "Ends by telling people what to do.",
  "Safety": "Starts at 20. Drops for each flagged line."
};
const ERR = {
  empty: "Paste your ad text first.",
  long: "Your ad is over 1,500 characters. Shorten it to score.",
  english: "This does not look like English. HookSure only checks English ads.",
  note: "Write what should change first.",
  noteLong: "Your note is over 500 characters. Shorten it."
};
const CAPPED = {
  49: "Capped at 49 because 1 line is high risk.",
  29: "Capped at 29 because 2 or more lines are high risk."
};

/* ---------- dựng thẻ ---------- */
const $ = id => document.getElementById(id);
function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === "onclick") el.addEventListener("click", v);
    else if (k === "oninput") el.addEventListener("input", v);
    else el.setAttribute(k, v);
  }
  el.append(...children.flat().filter(c => c !== null));
  return el;
}
const button = (label, cls, onclick, id) => h("button", Object.assign({ type: "button", class: "btn " + cls, onclick }, id ? { id } : {}), label);
const title = text => h("h1", { id: "title", tabindex: "-1" }, text);
const say = text => { $("live").textContent = text; };

/* ---------- các khối ---------- */
function sheet(r) {
  const rows = (r || score("")).criteria.map(c => {
    const li = h("li", null,
      h("div", null, h("span", null, c.name),
        r ? h("span", { class: "pts" }, c.points + " ", h("span", null, "/ " + c.max))
          : h("span", { class: "pts" }, h("span", null, c.max + " points"))),
      h("p", { class: "small soft" }, ABOUT[c.name]));
    li.style.setProperty("--p", (r ? c.points / c.max * 100 : 0) + "%");
    return li;
  });
  if (!r) return h("div", { class: "sheet" }, h("h2", null, "What we score"),
    h("p", { class: "small soft" }, "Seven things, 100 points in total."), h("ul", { class: "crit" }, rows));

  const fill = h("i"), limit = r.cap ? h("u") : null;
  fill.style.setProperty("width", r.score + "%");
  if (limit) limit.style.setProperty("width", 100 - r.cap + "%");
  return h("div", { class: "sheet" },
    h("h2", { id: "scored", tabindex: "-1" }, "Score"),
    h("p", { class: "total" }, h("b", null, String(r.score)), h("span", { class: "soft" }, "out of 100")),
    h("div", { class: "ruler", "aria-hidden": "true" }, limit, fill),
    h("div", { class: "scale", "aria-hidden": "true" }, h("span", null, "0"), h("span", null, "50"), h("span", null, "100")),
    r.cap ? h("p", { class: "capped" }, CAPPED[r.cap]) : null,
    h("ul", { class: "crit" }, rows),
    r.cap ? h("p", { class: "sum small" }, h("span", null, "Sum before the cap"), h("span", null, String(r.sum))) : null);
}

function flagged(r) {
  if (!r.flags.length) return [h("h2", null, "Flagged lines"), h("p", { class: "adtext" }, "No risky phrases found from our list.")];
  return [h("h2", null, "Flagged lines"), h("ul", { class: "flags" }, r.flags.map(f => h("li", null,
    h("span", { class: "tag " + f.level }, f.level === "high" ? "High risk" : "Check"),
    h("div", null,
      h("p", { class: "line" }, f.parts.map(p => p.level ? h("mark", { class: p.level }, p.text) : p.text)),
      f.fixes.map(fix => h("p", null, h("span", { class: "soft" }, "Fix:"), " " + fix))))))];
}

const adBlock = text => [h("h2", null, "The ad"), h("p", { class: "adtext" }, text)];

/* Nút copy và chỗ báo kết quả. Không copy được thì hiện link trong ô chọn sẵn. */
function copyBlock(label, link, toWhom, extra) {
  const result = h("div");
  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      result.replaceChildren(h("p", null, h("strong", null, "Link copied."), " Paste it into a message to " + toWhom + "."));
      say("Link copied.");
    } catch {
      const field = h("input", { type: "text", id: "manual", readonly: "", class: "mt2" });
      field.value = link;
      result.replaceChildren(h("label", { for: "manual" }, "Copy this link manually."), field);
      field.focus();
      field.select();
    }
  }
  return h("div", { class: "stack" }, h("div", { class: "row" }, button(label, "main", copy, "copybtn"), extra || null), result);
}

/* Ô nhập có bộ đếm và chỗ báo lỗi. Gõ chữ không vẽ lại ô, nên con trỏ không nhảy. */
function field(id, label, rows, max, help, onedit) {
  const box = h("textarea", { id, rows, autocomplete: "off", "aria-describedby": id + "count " + id + "msg" + (help ? " " + id + "help" : "") });
  const count = h("span", { class: "count", id: id + "count" });
  const msg = h("div", { id: id + "msg" });
  const recount = () => {
    const n = box.value.trim().length;
    count.textContent = n + " / " + max;
    count.classList.toggle("over", n > max);
  };
  const show = (error, ...nodes) => {
    box.setAttribute("aria-invalid", error ? "true" : "false");
    msg.replaceChildren(...(error ? [h("p", { class: "error", role: "alert" }, error)] : []), ...nodes);
    if (error) box.focus();
  };
  box.addEventListener("input", () => { recount(); show(null); if (onedit) onedit(); });
  recount();
  return { box, show, nodes: [
    h("div", { class: "labelrow" }, h("label", { for: id }, label), count), box,
    help ? h("p", { class: "small soft mt2", id: id + "help" }, help) : null, msg] };
}

/* ---------- các màn ---------- */
function scoreView() {
  const side = h("section", { class: "side" }, sheet(null)), flags = h("section"), share = h("section");
  let scored = false, stale = false;            // stale: đã chấm rồi mới sửa chữ
  const ad = field("ad", "Your ad text", 8, MAX_AD, null, () => {
    if (scored) clear();
    if (!ad.box.value.trim()) stale = false;
    if (stale) ad.show(null, h("p", { class: "mt3" }, "You changed the ad. Score it again to see the new result."));
  });

  function clear() {                                  // ẩn điểm và link cũ
    scored = false; stale = true;
    side.replaceChildren(sheet(null)); flags.replaceChildren(); share.replaceChildren();
    say("");
  }
  function run(force) {
    const text = ad.box.value.trim(), kind = problem(text);
    clear(); stale = false;
    if (kind && !(force && kind === "english")) {
      ad.show(ERR[kind], ...(kind === "english" ? [button("Score anyway", "mt3", () => run(true))] : []));
      return;
    }
    const r = score(text);
    scored = true;
    ad.show(null);
    side.replaceChildren(sheet(r));
    flags.replaceChildren(...flagged(r));
    share.replaceChildren(h("h2", null, "Send it to your client"),
      h("p", { class: "intro" }, "Your client will see the ad, the score and the flagged lines. Anyone with this link can read the ad. It cannot be revoked."),
      copyBlock("Copy review link", reviewLink(location.href, text), "your client"));
    say("Score " + r.score + " out of 100");
    $("scored").focus({ preventScroll: true });
    if (!matchMedia("(min-width:900px)").matches) side.scrollIntoView();
  }

  return h("div", { class: "cols" },
    h("section", null, title("Check your skincare ad before your client sees it"),
      h("p", { class: "intro soft" }, "Paste the text. You get a score out of 100, the lines that use risky phrases, and a way to fix each one."),
      ad.nodes, h("div", { class: "row mt4" }, button("Score my ad", "main", () => run(false)))),
    side, flags, share);
}

function reviewView({ text }) {
  const r = score(text);
  const note = field("note", "Note to the sender", 4, MAX_NOTE, "Needed only if you ask for changes.");
  function answer(decision) {
    const n = note.box.value.trim();
    if (n.length > MAX_NOTE) return note.show(ERR.noteLong);
    if (decision === "changes" && !n) return note.show(ERR.note);
    show(doneView(text, decision, n), true);
  }
  return h("div", { class: "cols" },
    h("section", null, title("Review this ad"),
      h("p", { class: "intro soft mb6" }, "Read it, look at the flagged lines, then approve it or ask for changes."), adBlock(text)),
    h("section", { class: "side" }, sheet(r)),
    h("section", null, flagged(r)),
    h("section", null, h("h2", null, "Your answer"), h("div", { class: "mt4" }, note.nodes),
      h("div", { class: "row answers mt4" },
        button("Approve", "main", () => answer("approve")), button("Ask for changes", "", () => answer("changes")))));
}

const doneView = (text, decision, note) => h("div", { class: "single" },
  title(decision === "approve" ? "You approved this ad" : "You asked for changes"),
  h("p", { class: "intro" }, "Nothing is sent until you send this link back."),
  copyBlock("Copy reply link", replyLink(location.href, text, decision, note), "the person who sent you the ad",
    button("Score your own ad", "plain", startOver)),
  note ? h("section", { class: "block" }, h("h2", null, "Your note"), h("p", { class: "note" }, note)) : null,
  h("section", { class: "block" }, adBlock(text)),
  h("p", { class: "small soft mt5" }, "To change your answer, open the review link again."));

const replyView = ({ text, decision, note }) => h("div", { class: "single" },
  title(decision === "approve" ? "Approved" : "Changes requested"),
  h("p", { class: "intro soft" }, "This answer came from a reply link. It is not a signature."),
  note ? h("section", { class: "mt6" }, h("h2", null, "Note from your client"), h("p", { class: "note" }, note)) : null,
  h("section", { class: "mt6" }, adBlock(text)),
  h("div", { class: "mt6" }, button("Score another ad", "main", startOver)));

const brokenView = () => h("div", { class: "single" },
  title("This link is broken or incomplete. Ask the sender for a new one."),
  h("div", { class: "mt6" }, button("Score an ad", "main", startOver)));

/* ---------- chuyển màn ---------- */
function show(view, moveFocus) {
  $("app").replaceChildren(view);
  say("");
  if (moveFocus) { window.scrollTo(0, 0); $("title").focus({ preventScroll: true }); }
}
function route(moveFocus) {
  const link = read(location.hash);
  const views = { score: scoreView, review: reviewView, reply: replyView, broken: brokenView };
  show(views[link.view](link), moveFocus);
}
function startOver() { location.hash = ""; }          // hashchange sẽ mở ô chấm trống

window.addEventListener("hashchange", () => route(true));
route(false);
})();
