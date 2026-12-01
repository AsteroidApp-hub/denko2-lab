/* 共通：ヘッダー・フッター、保存、テーマ切替 */
(function () {
  const KEY = "denko2:";
  const Store = {
    get(k, def) {
      try { const v = localStorage.getItem(KEY + k); return v == null ? def : JSON.parse(v); }
      catch (e) { return def; }
    },
    set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} }
  };
  window.Store = Store;

  /* 学習記録 */
  window.Progress = {
    lessons() { return Store.get("lessons", {}); },
    setLesson(id, done) { const m = this.lessons(); if (done) m[id] = Date.now(); else delete m[id]; Store.set("lessons", m); },
    answers() { return Store.get("answers", {}); },
    setAnswer(exam, n, choice, ok) { const m = this.answers(); m[exam + ":" + n] = { c: choice, ok, t: Date.now() }; Store.set("answers", m); },
    examStats(exam) {
      const m = this.answers(); const e = window.EXAMS && window.EXAMS[exam]; if (!e) return { done: 0, ok: 0, total: 0 };
      let done = 0, ok = 0;
      e.questions.forEach(q => { const a = m[exam + ":" + q.n]; if (a) { done++; if (a.ok) ok++; } });
      return { done, ok, total: e.questions.length };
    }
  };

  /* 学習記録のバックアップ（このブラウザの denko2: の記録をファイルに書き出す・読み込む） */
  window.Backup = {
    exportFile() {
      const data = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(KEY)) data[k.slice(KEY.length)] = localStorage.getItem(k);
      }
      const d = new Date(), ymd = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const blob = new Blob([JSON.stringify({ app: "denko2-lab", version: 1, savedAt: d.toISOString(), data }, null, 1)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = `denko2-kiroku-${ymd}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      return Object.keys(Store.get("answers", {})).length;
    },
    /* ファイルを読んで、いまの記録と合わせる。
       解いた問題（answers）とレッスン（lessons）は新しいほうを残して合わせ、模擬試験の結果（mockHist）はつなげる。
       ほかの記録（図鑑・ドリルの「おぼえた」、表示の設定など）はファイルの内容にする。 */
    importText(text) {
      let f;
      try { f = JSON.parse(text); } catch (e) { throw new Error("ファイルを読めませんでした（電工二種ラボの記録ファイルではないようです）"); }
      if (!f || f.app !== "denko2-lab" || typeof f.data !== "object") throw new Error("電工二種ラボの記録ファイルではないようです");
      const parse = v => { try { return JSON.parse(v); } catch (e) { return undefined; } };
      const before = Object.keys(Store.get("answers", {})).length;
      Object.entries(f.data).forEach(([k, raw]) => {
        const v = parse(raw); if (v === undefined) return;
        if (k === "answers") {
          const cur = Store.get("answers", {});
          Object.entries(v).forEach(([q, r]) => { if (!cur[q] || (r && r.t > cur[q].t)) cur[q] = r; });
          Store.set("answers", cur);
        } else if (k === "lessons") {
          const cur = Store.get("lessons", {});
          Object.entries(v).forEach(([id, t]) => { cur[id] = Math.max(cur[id] || 0, t); });
          Store.set("lessons", cur);
        } else if (k === "mockHist") {
          const cur = Store.get("mockHist", []), seen = new Set(cur.map(h => h.t));
          v.forEach(h => { if (!seen.has(h.t)) cur.push(h); });
          Store.set("mockHist", cur.sort((a, b) => a.t - b.t).slice(-30));
        } else Store.set(k, v);
      });
      return { savedAt: f.savedAt, added: Object.keys(Store.get("answers", {})).length - before };
    }
  };

  window.CATS = {
    calc: "計算", design: "配線設計", material: "材料・工具", machine: "電気機器",
    work: "施工方法", inspect: "検査・測定", law: "法令", diagram: "配線図"
  };

  /* テーマ */
  const saved = Store.get("theme", null);
  if (saved) document.documentElement.dataset.theme = saved;
  function toggleTheme() {
    const cur = document.documentElement.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next; Store.set("theme", next);
  }

  /* 分野・章の色（css/style.css の色トークン） */
  window.CAT_COLOR = {
    calc: "var(--pink)", design: "var(--orange)", material: "var(--mustard)", machine: "var(--green)",
    work: "var(--sky)", inspect: "var(--navy)", law: "var(--purple)", diagram: "var(--teal)"
  };
  window.CH_COLOR = { basic: "var(--pink)", design: "var(--mustard)", work: "var(--sky)", law: "var(--green)", diagram: "var(--navy)" };

  /* アイコン（lucide 相当の線アイコン） */
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  window.ICON = {
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 2 4 14h6.5L9 22l11-13h-7z"/></svg>',
    home: ic('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>'),
    book: ic('<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>'),
    pencil: ic('<path d="M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>'),
    moon: ic('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
    check: ic('<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>'),
    bulb: ic('<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>'),
    zoom: ic('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6M8 11h6"/>'),
    map: ic('<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>'),
    sheet: ic('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>'),
    list: ic('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
    camera: ic('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>')
  };
  /* 丸い矢印（.arr）。c は色、l で左向き */
  window.arr = (c, l) => `<span class="arr${l ? " l" : ""}"${c ? ` style="--c:${c}"` : ""} aria-hidden="true"></span>`;

  /* 文字サイズ */
  const fs = Store.get("fs", "md");
  if (fs === "lg") document.documentElement.dataset.fs = "lg";
  function setFs(v) {
    if (v === "lg") document.documentElement.dataset.fs = "lg"; else delete document.documentElement.dataset.fs;
    Store.set("fs", v);
    document.querySelectorAll(".fs-btn").forEach(b => b.setAttribute("aria-pressed", b.dataset.fs === v));
  }

  /* ---------- ふりがなと用語 ---------- */
  const rubyOn = () => Store.get("ruby", true);
  if (!rubyOn()) document.documentElement.dataset.ruby = "off";
  function setRuby(v) {
    Store.set("ruby", v);
    if (v) delete document.documentElement.dataset.ruby; else document.documentElement.dataset.ruby = "off";
    document.querySelectorAll(".ruby-btn").forEach(b => { b.setAttribute("aria-pressed", v); if (b.classList.contains("foot-ruby")) b.textContent = "ふりがな：" + (v ? "あり" : "なし"); });
  }
  const KANJI = /[\u4E00-\u9FFF々〆ヶ]/;
  const GL = {};
  (window.GLOSSARY || []).forEach(([w, r, m, l]) => { GL[w] = { w, r, m, l }; });
  window.termEntry = w => GL[w];
  /* 漢字の部分だけに読みを付ける（例：可動コイル形 → 可動(かどう)コイル形(がた)） */
  function rubyHTML(w, r) {
    if (!KANJI.test(w)) return esc(w);
    const parts = w.split(/([^\u4E00-\u9FFF々〆ヶ]+)/).filter(Boolean);
    const re = new RegExp("^" + parts.map(p => KANJI.test(p[0]) ? "(.+?)" : p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("") + "$");
    const m = r.match(re);
    if (!m) return `<ruby>${esc(w)}<rt>${esc(r)}</rt></ruby>`;
    let k = 1;
    return parts.map(p => KANJI.test(p[0]) ? `<ruby>${esc(p)}<rt>${esc(m[k++])}</rt></ruby>` : esc(p)).join("");
  }
  window.rubyHTML = rubyHTML;
  const WORDS = Object.keys(GL).filter(w => KANJI.test(w) || GL[w].m).sort((a, b) => b.length - a.length);
  const WRE = WORDS.length ? new RegExp(WORDS.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g") : null;
  const SKIP = "script,style,svg,ruby,rt,textarea,input,select,option,title,code,.no-ruby,.term-pop";
  const NO_TERM = "button,a,summary,label,.term";
  function rubify(root) {
    if (!WRE || !root) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (!n.nodeValue.trim() || (n.parentElement && n.parentElement.closest(SKIP))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
    nodes.forEach(n => {
      const t = n.nodeValue; WRE.lastIndex = 0;
      if (!WRE.test(t)) return;
      WRE.lastIndex = 0;
      const interactive = n.parentElement && n.parentElement.closest(NO_TERM);
      let html = "", last = 0, m, changed = false;
      while ((m = WRE.exec(t))) {
        const e = GL[m[0]];
        const asTerm = e.m && !interactive, hasKanji = KANJI.test(e.w);
        // ふりがなも意味の窓も付かない言葉（ボタンの中のカタカナ語など）は、そのまま残す（置きかえると無限にくり返すため）
        if (!asTerm && !hasKanji) continue;
        html += esc(t.slice(last, m.index));
        const ru = rubyHTML(e.w, e.r);
        html += asTerm ? `<span class="term" tabindex="0" role="button" data-term="${esc(e.w)}">${ru}</span>` : ru;
        last = m.index + m[0].length; changed = true;
      }
      if (!changed) return;
      html += esc(t.slice(last));
      // 1つの span にまとめて置く（横ならびのレイアウトの中で、言葉ごとにすき間が空かないように）
      const span = document.createElement("span"); span.className = "rb"; span.innerHTML = html;
      n.parentNode.replaceChild(span, n);
    });
  }
  window.rubify = rubify;
  /* 用語の意味を出す小さな窓 */
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  function openPop(el) {
    const e = GL[el.dataset.term]; if (!e) return;
    closePop();
    pop = document.createElement("div"); pop.className = "term-pop"; pop.setAttribute("role", "dialog");
    pop.innerHTML = `<div class="tp-w">${esc(e.w)}${e.r !== e.w ? `<span class="tp-r">${esc(e.r)}</span>` : ""}</div><p>${esc(e.m)}</p><a href="yougo.html#g-${encodeURIComponent(e.w)}">用語集で見る</a>`;
    document.body.appendChild(pop);
    const r = el.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    let x = Math.min(Math.max(8, r.left), window.innerWidth - pw - 8);
    let y = r.bottom + 8; if (y + ph > window.innerHeight - 8) y = Math.max(8, r.top - ph - 8);
    pop.style.left = x + "px"; pop.style.top = y + "px";
  }
  document.addEventListener("click", e => {
    const t = e.target.closest(".term");
    if (t) { e.preventDefault(); openPop(t); return; }
    if (pop && !e.target.closest(".term-pop")) closePop();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closePop();
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("term")) { e.preventDefault(); openPop(e.target); }
  });
  window.addEventListener("scroll", closePop, { passive: true });

  function header(active) {
    const items = [["index.html", "ホーム", "home", ICON.home], ["learn.html", "レッスン", "learn", ICON.book], ["zukan.html", "図鑑", "zukan", ICON.camera], ["exam.html", "過去問", "exam", ICON.pencil]];
    const cur = Store.get("fs", "md");
    return `<header class="site-header"><div class="wrap">
      <a class="logo" href="index.html"><span class="logo-mark">${ICON.bolt}</span>
        <span class="logo-text"><small>第二種電気工事士 学科の学習サイト</small>電工二種ラボ</span></a>
      <nav class="nav" aria-label="メイン">${items.map(([h, t, k, i]) =>
        `<a href="${h}"${k === active ? ' aria-current="page"' : ""}>${i}${t}</a>`).join("")}</nav>
      <div class="hdr-tools"><span class="lbl">文字</span>
        <button class="fs-btn" type="button" data-fs="md" aria-pressed="${cur !== "lg"}">標準</button>
        <button class="fs-btn" type="button" data-fs="lg" aria-pressed="${cur === "lg"}">大</button>
        <button class="fs-btn ruby-btn" type="button" aria-pressed="${rubyOn()}">ふりがな</button>
        <button class="theme-btn" type="button" aria-label="明るい表示と暗い表示を切り替え">${ICON.moon}</button></div>
    </div></header>`;
  }
  function footer() {
    return `<footer class="site-footer"><div class="wrap">
      <p class="foot-links"><a href="yougo.html">用語集</a><a href="index.html#backup">学習記録のバックアップ</a><button class="ruby-btn foot-ruby" type="button" aria-pressed="${rubyOn()}">ふりがな：${rubyOn() ? "あり" : "なし"}</button></p>
      <p class="foot-note"><b>このサイトは、個人が作った非公式の学習サイトです。</b>一般財団法人 電気技術者試験センターとは関係ありません。</p>
      <p>過去問題の出典：第二種電気工事士学科試験（一般財団法人 電気技術者試験センター）。各問題に年度・期を記載しています。問題画像は<a href="https://www.shiken.or.jp/construction/second/qa/" rel="noopener">試験センターが公表しているPDF</a>から切り出したもので、改変していません。</p>
      <p>解説・レッスン・図鑑の説明は本サイト独自のもので、まちがいがふくまれている可能性があります。正式な情報は試験センターの公表資料で確かめてください。法令の問題の正解は出題当時のものです。その後の法令の改正（2023年の電気事業法施行規則の改正など）で、いまとは扱いが変わっている場合があります。</p>
      <p>図鑑の写真は Wikimedia Commons の自由に使える写真で、各写真の下に作者とライセンスを表示しています。</p>
      <p>学習記録はこのブラウザにだけ保存されます。名前などの個人情報は集めていません。</p>
    </div></footer>`;
  }
  /* 背景の淡い形 */
  const BLOB1 = "M60,10 C110,-10 190,20 190,80 C190,150 130,190 80,180 C20,170 -10,120 5,70 C15,35 30,20 60,10 Z";
  const BLOB2 = "M40,30 C80,-5 170,0 185,60 C200,120 160,185 100,180 C45,176 0,150 8,100 C14,70 10,55 40,30 Z";
  window.blob = (cls, style, two) => `<svg class="blob ${cls}" style="${style}" viewBox="-10 -10 210 210" aria-hidden="true"><path d="${two ? BLOB2 : BLOB1}"/></svg>`;
  function bgBlobs() {
    return `<div class="bg-blobs" aria-hidden="true">
      ${blob("y", "left:-180px;top:640px;width:620px;height:520px;transform:rotate(8deg)")}
      ${blob("g", "right:-160px;top:380px;width:560px;height:600px;transform:rotate(-12deg)", 1)}
      ${blob("p", "left:-220px;top:1500px;width:640px;height:560px;transform:rotate(20deg)", 1)}
      ${blob("b", "right:-180px;top:1750px;width:620px;height:540px;transform:rotate(-6deg)")}
      ${blob("y", "right:-240px;top:2600px;width:700px;height:520px;transform:rotate(15deg)", 1)}
    </div>`;
  }

  /* 試験データの正規化：answers（50文字）から各問の ans を埋める */
  function prepareExams() {
    Object.values(window.EXAMS || {}).forEach(e => {
      e.questions.forEach(q => { if (!q.ans && e.answers) q.ans = e.answers[q.n - 1]; });
    });
  }
  /* 新しい試験から順に並べた一覧 */
  window.examList = () => Object.values(window.EXAMS || {}).sort((a, b) => b.date.localeCompare(a.date));
  /* あるレッスンに関連する過去問を全試験から集める */
  window.pastFor = lessonId => examList().map(e => ({
    exam: e, qs: e.questions.filter(q => q.lesson === lessonId)
  })).filter(x => x.qs.length);

  document.addEventListener("DOMContentLoaded", () => {
    prepareExams();
    const active = document.body.dataset.page;
    document.body.insertAdjacentHTML("afterbegin", header(active) + bgBlobs());
    document.body.insertAdjacentHTML("beforeend", footer());
    document.querySelector(".theme-btn").addEventListener("click", toggleTheme);
    document.querySelectorAll(".fs-btn[data-fs]").forEach(b => b.addEventListener("click", () => setFs(b.dataset.fs)));
    document.querySelectorAll(".ruby-btn").forEach(b => b.addEventListener("click", () => setRuby(!rubyOn())));
    const main = document.querySelector("main");
    if (main) {
      rubify(main);
      new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
        if (n.nodeType === 1) rubify(n); else if (n.nodeType === 3 && n.parentNode) rubify(n.parentNode);
      }))).observe(main, { childList: true, subtree: true });
    }
  });

  /* 画像ビューア（拡大・縮小） */
  window.openViewer = function (src, title) {
    let v = document.querySelector(".viewer");
    if (!v) {
      document.body.insertAdjacentHTML("beforeend", `<div class="viewer" role="dialog" aria-modal="true">
        <div class="viewer-bar"><span class="t"></span>
        <button type="button" data-z="-1" aria-label="縮小">－</button>
        <button type="button" data-z="1" aria-label="拡大">＋</button>
        <button type="button" data-close>閉じる</button></div>
        <div class="viewer-body"><img alt=""></div></div>`);
      v = document.querySelector(".viewer");
      const img = v.querySelector("img");
      v.addEventListener("click", e => {
        const z = e.target.closest("[data-z]");
        if (z) { v._w = Math.max(320, (v._w || img.naturalWidth) * (z.dataset.z > 0 ? 1.25 : 0.8)); img.style.width = v._w + "px"; }
        if (e.target.closest("[data-close]")) v.classList.remove("open");
      });
      document.addEventListener("keydown", e => { if (e.key === "Escape") v.classList.remove("open"); });
    }
    const img = v.querySelector("img");
    v.querySelector(".t").textContent = title || "";
    img.onload = () => { v._w = /\.svg(#|$)/.test(src) ? Math.min(window.innerWidth - 32, 960) : Math.min(img.naturalWidth, Math.max(window.innerWidth, 900)); img.style.width = v._w + "px"; };
    img.src = src; img.alt = title || "";
    v.classList.add("open");
  };

  window.esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
})();
