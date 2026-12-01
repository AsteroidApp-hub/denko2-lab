/*
 * 過去問ページ（exam.html）
 *   exam.html                      … 一覧（よく出るテーマ・模擬試験への入口と、回ごとのカード）
 *   exam.html?exam=<id>&set=<…>    … 1回分を解く（set は all / general / diagram / cat-xxx / wrong / todo / q-N）
 *   exam.html?topics               … よく出るテーマの一覧（js/topics.js）
 *   exam.html?topic=<id>[&f=todo|wrong] … 1つのテーマの問題を、全回分から集めて解く
 *   exam.html?mock                 … 模擬試験（50問・120分。答え合わせは最後にまとめて）
 * 出題は「回（exam）と問（q）の組」のリストで扱うので、回をまたいだ出題もできる。
 */
(function () {
  const main = document.getElementById("main");
  const KANA = ["イ", "ロ", "ハ", "ニ"];
  const MOCK_MIN = 120;                       // 模擬試験の制限時間（分）。筆記試験と同じ2時間
  const params = () => new URLSearchParams(location.search);
  const keyOf = it => it.exam.id + ":" + it.q.n;
  const imgOf = it => `${it.exam.imgDir}q${String(it.q.n).padStart(2, "0")}.png`;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const emptyBox = (msg, back = "exam.html", backLabel = "過去問の一覧へ") =>
    `<div class="wrap"><div class="empty"><h3>${msg}</h3><a class="btn has-arr-l" href="${back}">${arr("var(--ink-3)", true)}${backLabel}</a></div></div>`;

  /* ---------- 1回分の出題セット ---------- */
  function buildSet(exam, set) {
    const qs = exam.questions;
    if (set === "general") return qs.filter(q => q.n <= 30);
    if (set === "diagram") return qs.filter(q => q.n > 30);
    if (set && set.startsWith("cat-")) return qs.filter(q => q.cat === set.slice(4));
    if (set === "wrong") { const a = Progress.answers(); return qs.filter(q => { const r = a[exam.id + ":" + q.n]; return r && !r.ok; }); }
    if (set === "todo") { const a = Progress.answers(); return qs.filter(q => !a[exam.id + ":" + q.n]); }
    return qs;
  }
  const SET_NAMES = { all: "全50問", general: "一般問題（問1〜30）", diagram: "配線図（問31〜50）", wrong: "まちがえた問題", todo: "まだ解いていない問題" };
  const setName = s => SET_NAMES[s] || (s.startsWith("cat-") ? "分野別：" + CATS[s.slice(4)] : s);

  /* ---------- テーマの集計 ---------- */
  const topicRows = () => topicStats();
  const freqTag = r => r.sets / r.nExam >= 0.9 ? `<span class="tag" style="--c:var(--pink)">ほぼ毎回</span>`
    : r.sets / r.nExam >= 0.5 ? `<span class="tag" style="--c:var(--orange)">よく出る</span>` : "";

  /* ---------- 一覧 ---------- */
  function renderHome() {
    document.title = "過去問演習｜電工二種ラボ";
    const ex = examList();
    const a = Progress.answers();
    const run = Store.get("mockRun", null);
    main.innerHTML = `<div class="wrap page-head"><div>
        <div class="crumb"><span class="tag" style="--c:var(--blue)">過去問演習</span>${ex.length}回分・${ex.length * 50}問を収録</div>
        <h1>過去問にチャレンジ</h1>
        <p class="lead">電気技術者試験センターが公表した本物の問題です。1問ずつ答えると、すぐに正解と解説が出ます。</p></div>
        <img class="illust" src="assets/illust/tools.svg" alt="" style="height:140px"></div>
      <div class="wrap exam-entry">
        <a class="sbox entry-box" style="--c:var(--pink)" href="?topics">
          <span class="t"><span class="tag" style="--c:var(--pink);align-self:flex-start">おすすめ</span>
            <span class="ttl">よく出るテーマから解く</span>
            <span class="d">${ex.length}回分の問題を「何がよく出るか」で分けました。毎回のように出るテーマから固めると、効率よく点が取れます。</span></span>
          ${arr("var(--pink)")}</a>
        <a class="sbox entry-box" style="--c:var(--navy)" href="?mock">
          <span class="t"><span class="tag" style="--c:var(--navy);align-self:flex-start">本番形式</span>
            <span class="ttl">模擬試験（50問・${MOCK_MIN}分）</span>
            <span class="d">${run && !run.done ? "とちゅうの模擬試験があります。つづきから再開できます。" : "いろいろな年度から本番と同じ形で50問。1問ずつ画面に出て、答え合わせは最後にまとめて行います。"}</span></span>
          ${arr("var(--navy)")}</a>
      </div>
      <div class="wrap"><div class="k-title" style="margin-top:40px"><h2>回ごとに解く</h2></div></div>
      <div class="wrap exam-list">` +
      ex.map(e => {
        const s = Progress.examStats(e.id);
        const wrong = e.questions.filter(q => a[e.id + ":" + q.n] && !a[e.id + ":" + q.n].ok).length;
        const cats = Object.keys(CATS).map(c => ({ c, n: e.questions.filter(q => q.cat === c).length })).filter(x => x.n);
        const mode = (set, t, sub, c) => `<a class="sbox mode" style="--c:${c}" href="?exam=${e.id}&set=${set}"><span class="t"><b>${t}</b><span class="s">${sub}</span></span>${arr(c)}</a>`;
        return `<section class="exam-card">
          <a class="thumb" href="?exam=${e.id}&set=all" style="background-image:url('${e.diagram}')" aria-label="${esc(e.title)}を問1から解く"></a>
          <div class="body">
            <div><div class="date">${esc(e.date)} 実施</div><h3>${esc(e.title)} 学科試験</h3></div>
            <div class="prog"><span>解いた問題 ${s.done} / ${s.total}・正解 ${s.ok}</span><div class="bar"><span style="width:${s.done / s.total * 100}%"></span></div></div>
            <div class="mode-grid">
              ${mode("all", "本番と同じ50問", "問1から順番に", "var(--blue)")}
              ${mode("general", "一般問題 30問", "計算・材料・施工・法令", "var(--sky)")}
              ${mode("diagram", "配線図 20問", "配線図を見ながら解く", "var(--teal)")}
              ${s.done < s.total && s.done > 0 ? mode("todo", "まだ解いていない問題", `${s.total - s.done}問`, "var(--mustard)") : ""}
              ${wrong ? mode("wrong", "まちがえた問題", `${wrong}問を復習`, "var(--ng)") : ""}
            </div>
            <div><div class="muted" style="font-size:13px;font-weight:700;margin-bottom:8px">分野別に解く</div>
            <div class="cat-chips">${cats.map(x => `<a class="cat-chip" style="--c:${CAT_COLOR[x.c]}" href="?exam=${e.id}&set=cat-${x.c}">${CATS[x.c]} ${x.n}</a>`).join("")}</div></div>
            <p class="source">${esc(e.source)}</p>
          </div>
        </section>`;
      }).join("") + `</div>`;
  }

  /* ---------- よく出るテーマの一覧 ---------- */
  function renderTopics() {
    document.title = "よく出るテーマ｜電工二種ラボ";
    const rows = topicRows();
    const nExam = examList().length;
    const filter = Store.get("topicFilter", "all");
    const row = (r, rank) => {
      const rate = r.done ? Math.round(r.ok / r.done * 100) : null;
      const btn = (f, t, c) => `<a class="btn btn-sm" href="?topic=${r.topic.id}${f ? "&f=" + f : ""}"${c ? ` style="color:${c}"` : ""}>${t}</a>`;
      return `<section class="sbox topic-row" style="--c:${r.diagram ? "var(--teal)" : "var(--sky)"}" data-kind="${r.diagram ? "diagram" : "general"}">
        <span class="rank" aria-label="${rank}位">${rank}</span>
        <div class="t">
          <div class="topic-head"><h3>${esc(r.topic.name)}</h3>${freqTag(r)}</div>
          <div class="topic-meta"><span><b>${nExam}回中 ${r.sets}回</b> 出題・${r.items.length}問</span>
            <span class="freq" aria-hidden="true"><span style="width:${r.sets / nExam * 100}%"></span></span>
            <span>${r.done ? `解いた ${r.done}/${r.items.length}・正答率 ${rate}%` : "まだ解いていません"}</span></div>
          ${r.topic.point ? `<p class="point"><span class="pt-l">ここを覚える</span>${esc(r.topic.point)}</p>` : ""}
          <div class="topic-btns">${btn("", `${r.items.length}問を解く`)}${r.done && r.done < r.items.length ? btn("todo", `まだの${r.items.length - r.done}問`) : ""}${r.wrong ? btn("wrong", `まちがえた${r.wrong}問`, "var(--ng)") : ""}</div>
        </div>
      </section>`;
    };
    main.innerHTML = `<div class="wrap page-head"><div>
        <div class="crumb"><a class="tag" style="--c:var(--blue);text-decoration:none" href="exam.html">過去問演習</a>よく出るテーマ</div>
        <h1>よく出るテーマ</h1>
        <p class="lead">${nExam}回分・${nExam * 50}問を、出題のテーマごとに分けました。上ほど多くの回に出ています。「ほぼ毎回」のテーマから順に固めていきましょう。</p></div>
        <img class="illust" src="assets/illust/bulb.svg" alt="" style="height:130px"></div>
      <div class="wrap">
        <div class="topic-filter" role="group" aria-label="しぼりこみ">
          ${[["all", "すべて"], ["general", "一般問題（問1〜30）"], ["diagram", "配線図（問31〜50）"]].map(([k, t]) => `<button type="button" class="fs-btn" data-f="${k}" aria-pressed="${filter === k}">${t}</button>`).join("")}
        </div>
        <p class="muted" style="font-size:13px;margin:10px 0 0">テーマの分け方は、問題の分野と解説の言葉から自動で決めています。同じテーマでも、数字や選択肢は回ごとに違います。</p>
        <div class="topic-list">${rows.map((r, i) => row(r, i + 1)).join("")}</div>
      </div>`;
    const apply = f => {
      Store.set("topicFilter", f);
      main.querySelectorAll(".topic-filter button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f));
      main.querySelectorAll(".topic-row").forEach(el => { el.hidden = f !== "all" && el.dataset.kind !== f; });
    };
    main.querySelector(".topic-filter").addEventListener("click", e => { const b = e.target.closest("button[data-f]"); if (b) apply(b.dataset.f); });
    apply(filter);
  }

  /* ---------- 計算問題の段階ヒント ----------
     1つめはテーマの「ここを覚える」（考え方・公式）。2つめからは解説の文を1文ずつ。
     答えの数字（太字）や選択肢の記号が出てくる文の手前で止めるので、ヒントで答えは見えない。 */
  const CHOICE = /(^|[^ァ-ヶー])[イロハニ](?=[^ァ-ヶー]|$)/;
  function hintsFor(q) {
    const t = topicOf(q);
    if (!(q.cat === "calc" || (t && t.id.startsWith("c-")))) return [];
    const out = [];
    if (t && t.point) out.push(["考え方", esc(t.point)]);
    for (const sen of q.exp.split(/(?<=。)/).map(x => x.trim()).filter(Boolean)) {
      if (/<b>/.test(sen) || CHOICE.test(sen.replace(/<[^>]+>/g, ""))) break;
      out.push([`手順${out.length}`, sen]);
    }
    return out;
  }
  function hintBox(q, i) {
    const hs = hintsFor(q); if (!hs.length) return "";
    const shown = state.hints[i] || 0;
    return `<div class="hints" id="hints">
      ${shown ? `<ol>${hs.slice(0, shown).map(([l, h]) => `<li><span class="hl">${l}</span>${h}</li>`).join("")}</ol>` : ""}
      ${shown < hs.length ? `<button class="btn btn-sm hint-btn" type="button" id="hint">${ICON.bulb}<span>ヒントを見る（${shown + 1} / ${hs.length}）</span></button>`
        : `<p class="muted" style="font-size:13px;margin:0">ヒントはここまで。最後の計算は自分でやってみよう。</p>`}
    </div>`;
  }

  /* ---------- 出題（練習・模擬試験 共通） ---------- */
  let state = null, timer = null;

  function startPractice(opts) {
    if (!opts.items.length) { main.innerHTML = emptyBox("対象の問題がありません", opts.back || "exam.html"); return; }
    state = { mode: "practice", results: {}, hints: {}, i: 0, ...opts };
    renderQuestion();
  }

  function startExam(exam, set) {
    let start = 0;
    if (set.startsWith("q-")) {           // 1問指定：全問の中のその問題から始める
      start = Math.max(0, exam.questions.findIndex(q => q.n === +set.slice(2)));
      set = "all";
    }
    const items = buildSet(exam, set).map(q => ({ exam, q }));
    startPractice({ items, i: start, label: `${exam.title}・${setName(set)}`, numbered: false, single: exam, set, sheetTitle: setName(set),
      groups: set === "all" ? [["一般問題 1–30", "var(--sky)", it => it.q.n <= 30], ["配線図 31–50", "var(--teal)", it => it.q.n > 30]] : null });
  }

  function startTopic(id, f) {
    const t = topicById(id);
    if (!t) { main.innerHTML = emptyBox("そのテーマは見つかりません", "?topics", "よく出るテーマの一覧へ"); return; }
    const g = topicGroups().find(x => x.topic.id === id);
    const a = Progress.answers();
    let items = g ? g.items : [];
    if (f === "todo") items = items.filter(it => !a[keyOf(it)]);
    if (f === "wrong") items = items.filter(it => a[keyOf(it)] && !a[keyOf(it)].ok);
    startPractice({ items, label: `よく出る：${t.name}${f === "todo" ? "（まだの問題）" : f === "wrong" ? "（まちがえた問題）" : ""}`,
      numbered: true, topic: t, back: "?topics", backLabel: "テーマの一覧", sheetTitle: t.name });
  }

  /* 解答シート */
  function sheet() {
    const { items, i, results, mode } = state;
    const saved = Progress.answers();
    const mock = mode === "mock", reviewing = mock && state.done;
    const status = (it, k) => {
      const r = results[k];
      if (mock && !reviewing) return r ? "done" : "";
      if (r) return r === it.q.ans ? "ok" : "ng";
      if (mock) return "";
      const s = saved[keyOf(it)]; return s ? (s.ok ? "ok" : "ng") : "";
    };
    const label = (it, k) => state.numbered ? k + 1 : it.q.n;
    const cells = items.map((it, k) => ({ it, k, st: status(it, k) }));
    const cell = ({ it, k, st }) => `<a href="#" data-i="${k}" class="${st}${mock && state.flags.includes(k) ? " flag" : ""}"${k === i ? ' aria-current="true"' : ""} aria-label="問${label(it, k)}${st === "ok" ? "（正解）" : st === "ng" ? "（不正解）" : st === "done" ? "（回答ずみ）" : ""}${mock && state.flags.includes(k) ? "（見直し）" : ""}">${label(it, k)}</a>`;
    const groups = state.groups
      ? state.groups.map(([lab, c, f]) => [lab, c, cells.filter(x => f(x.it, x.k))])
      : [[state.sheetTitle || "問題", "var(--blue)", cells]];
    const head = mock && !reviewing
      ? `<span class="tag" style="--c:var(--blue)">${Object.keys(results).length} / ${items.length} 回答</span>`
      : `<span class="tag" style="--c:var(--ok)">${cells.filter(x => x.st === "ok").length}問 正解</span>`;
    return `<aside class="sheet" aria-label="解答シート">
      <div class="sheet-head">${ICON.sheet}かいとうシート${head}</div>
      ${groups.filter(g => g[2].length).map(([lab, c, cs]) => `<div class="sheet-group" style="--c:${c}">${esc(lab)}</div>
        <div class="sheet-grid">${cs.map(cell).join("")}</div>`).join("")}
      ${mock && !reviewing ? `<p class="muted" style="font-size:12px;margin:4px 0 0">★は「あとで見直す」に印を付けた問題です。</p>
        <button class="btn btn-primary" type="button" id="finish">解答をおわる</button>` : ""}
      ${reviewing ? `<a class="btn" href="#" id="to-result">結果にもどる</a>` : ""}
    </aside>`;
  }

  function renderQuestion() {
    const { items, i, mode } = state;
    const it = items[i], { exam, q } = it;
    const mock = mode === "mock", reviewing = mock && state.done;
    const prev = !mock ? Progress.answers()[keyOf(it)] : null;
    const lesson = LESSONS.find(l => l.id === q.lesson);
    const img = imgOf(it);
    const num = state.numbered ? i + 1 : q.n;
    document.title = `問${num}｜${mock ? "模擬試験" : exam.title}｜電工二種ラボ`;
    const back = mock ? (reviewing ? "" : `<button class="btn btn-sm" type="button" id="suspend">${ICON.list}中断する</button>`)
      : `<a class="btn btn-sm" href="${state.back || "exam.html"}">${ICON.list}${state.backLabel || "一覧"}</a>`;
    main.innerHTML = `<div class="wrap quiz-layout"><div class="quiz-main">
      <div class="quiz-top">
        ${back}
        <span class="ttl">${esc(state.label)}</span>
        <div class="bar" role="progressbar" aria-valuemin="1" aria-valuemax="${items.length}" aria-valuenow="${i + 1}"><span style="width:${(i + 1) / items.length * 100}%"></span></div>
        <span class="count">${i + 1} / ${items.length}</span>
        ${mock && !reviewing && state.timed ? `<span class="timer" id="timer" aria-live="off"></span>` : ""}
      </div>
      <section class="q-card" aria-labelledby="qnum">
        <div class="q-head">
          <h1 class="q-num" id="qnum">問 ${num}</h1>
          ${!mock || reviewing ? `<span class="tag" style="--c:${CAT_COLOR[q.cat]}">${CATS[q.cat]}</span>` : ""}
          ${state.numbered && (!mock || reviewing) ? `<span class="chip">${esc(exam.title)} 問${q.n}</span>` : ""}
          ${prev ? `<span class="chip ${prev.ok ? "ok" : "ng"}">前回 ${prev.ok ? "正解" : "不正解"}</span>` : ""}
          <span class="sp"></span>
          ${mock && !reviewing ? `<button class="btn btn-sm flag-btn" type="button" id="flag" aria-pressed="${state.flags.includes(i)}">★<span class="lb">あとで見直す</span></button>` : ""}
          <button class="btn btn-sm" type="button" id="zoom">${ICON.zoom}<span class="lb">拡大する</span></button>
          ${q.n > 30 ? `<button class="btn btn-sm" type="button" id="dia">${ICON.map}<span class="lb">配線図を見る</span></button>` : ""}
        </div>
        <div class="q-figure" id="fig" title="タップで拡大"><img src="${img}" alt="${esc(exam.title)} 学科試験 問${q.n} の問題文と選択肢"></div>
      </section>
      <div class="answers" role="group" aria-label="答えを選ぶ">${KANA.map(k => `<button type="button" data-k="${k}"${mock && !reviewing && state.results[i] === k ? ' class="sel" aria-pressed="true"' : ""}>${k}</button>`).join("")}</div>
      ${!mock && !state.results[i] ? hintBox(q, i) : ""}
      <div id="fb"></div>
      <div class="quiz-nav">
        <button class="btn has-arr-l" type="button" id="prev" ${i === 0 ? "disabled" : ""}>${arr("var(--ink-3)", true)}前の問題</button>
        <button class="btn btn-primary has-arr" type="button" id="next">${i === items.length - 1 ? (mock && !reviewing ? "解答をおわる" : "結果を見る") : "つぎの問題"}${arr()}</button>
      </div>
      <p class="source">${esc(exam.source)} 問${q.n}</p>
    </div><div id="sheet">${sheet()}</div></div>`;

    const title = `${exam.title} 問${q.n}`;
    document.getElementById("fig").onclick = document.getElementById("zoom").onclick = () => openViewer(img, title);
    const dia = document.getElementById("dia");
    if (dia) dia.onclick = () => openViewer(exam.diagram, `${exam.title} 配線図`);

    const rkey = i;                         // 今回の回答は、リストの何番目かで持つ
    if (!mock && state.results[rkey]) showFeedback(it, state.results[rkey], lesson);
    if (reviewing) showFeedback(it, state.results[i] || null, lesson);
    main.querySelector(".answers").addEventListener("click", e => {
      const b = e.target.closest("button[data-k]"); if (!b) return;
      const k = b.dataset.k;
      if (mock) {
        if (reviewing) return;
        state.results[i] = k; saveRun();
        main.querySelectorAll(".answers button").forEach(x => { const on = x === b; x.classList.toggle("sel", on); x.setAttribute("aria-pressed", on); });
        document.getElementById("sheet").innerHTML = sheet(); bindSheet();
        return;
      }
      if (state.results[rkey]) return;
      state.results[rkey] = k;
      Progress.setAnswer(exam.id, q.n, k, k === q.ans);
      const hb = document.getElementById("hints"); if (hb) hb.remove();
      showFeedback(it, k, lesson);
      document.getElementById("sheet").innerHTML = sheet(); bindSheet();
    });
    const bindHint = () => { const h = document.getElementById("hint"); if (h) h.onclick = () => {
      state.hints[i] = (state.hints[i] || 0) + 1;
      document.getElementById("hints").outerHTML = hintBox(q, i); bindHint();
    }; };
    bindHint();
    const flag = document.getElementById("flag");
    if (flag) flag.onclick = () => {
      const f = state.flags; const at = f.indexOf(i);
      if (at < 0) f.push(i); else f.splice(at, 1);
      flag.setAttribute("aria-pressed", at < 0); saveRun();
      document.getElementById("sheet").innerHTML = sheet(); bindSheet();
    };
    const sus = document.getElementById("suspend");
    if (sus) sus.onclick = () => { saveRun(); location.href = "exam.html"; };
    document.getElementById("prev").onclick = () => go(state.i - 1);
    document.getElementById("next").onclick = () => {
      if (state.i < items.length - 1) return go(state.i + 1);
      if (mock && !reviewing) return confirmFinish();
      renderResult(); window.scrollTo(0, 0);
    };
    bindSheet();
    tick();
  }
  function go(i) { state.i = i; if (state.mode === "mock" && !state.done) saveRun(); renderQuestion(); window.scrollTo(0, 0); }
  function bindSheet() {
    const f = document.getElementById("finish"); if (f) f.onclick = confirmFinish;
    const r = document.getElementById("to-result"); if (r) r.onclick = e => { e.preventDefault(); renderResult(); window.scrollTo(0, 0); };
  }
  main.addEventListener("click", e => {
    const a = e.target.closest(".sheet-grid a, .result-grid a[data-i]"); if (!a || !state) return;
    e.preventDefault(); go(+a.dataset.i);
  });

  function showFeedback(it, k, lesson) {
    const q = it.q, ok = k === q.ans;
    main.querySelectorAll(".answers button").forEach(b => {
      b.disabled = true;
      if (b.dataset.k === q.ans) b.classList.add("ok"); else if (b.dataset.k === k) b.classList.add("ng");
    });
    const topic = topicOf(q);
    document.getElementById("fb").innerHTML = `<div class="feedback ${ok ? "ok" : "ng"}" aria-live="polite">
      <div class="verdict">${!k ? `答えていません。正解は ${q.ans}` : ok ? `○ せいかい！ 正解は ${q.ans}` : `× おしい！ 正解は ${q.ans}`}</div>
      <div class="fb-body"><p>${q.exp}</p>
      ${topic && topic.point && state.topic !== topic ? `<p class="point"><span class="pt-l">テーマ「${esc(topic.name)}」で覚えること</span>${esc(topic.point)}</p>` : ""}
      ${lesson ? `<a class="pill-soft" href="learn.html#${lesson.id}">レッスンで復習：${esc(lesson.title)}${arr(null).replace('class="arr"', 'class="arr sm"')}</a>` : ""}</div>
    </div>`;
  }

  /* ---------- 結果 ---------- */
  function catTable(items, isOk) {
    const rows = Object.keys(CATS).map(c => {
      const xs = items.map((it, k) => ({ it, k })).filter(x => x.it.q.cat === c);
      if (!xs.length) return "";
      const ok = xs.filter(x => isOk(x)).length, p = Math.round(ok / xs.length * 100);
      return `<tr><th scope="row"><span class="dot" style="--c:${CAT_COLOR[c]}"></span>${CATS[c]}</th><td>${ok} / ${xs.length}</td>
        <td class="barcell"><span class="bar"><span style="width:${p}%;background:${p >= 60 ? "var(--ok)" : "var(--ng)"}"></span></span></td><td>${p}%</td></tr>`;
    }).join("");
    return `<table class="cat-table"><caption>分野ごとの正解数</caption><tbody>${rows}</tbody></table>`;
  }

  function renderResult() {
    stopTimer();
    const { items, results, mode } = state;
    const mock = mode === "mock";
    const ansOf = (it, k) => results[k];
    const isOk = ({ it, k }) => ansOf(it, k) === it.q.ans;
    const okN = items.filter((it, k) => isOk({ it, k })).length;
    const answered = items.filter((it, k) => ansOf(it, k)).length;
    const full = items.length === 50 && (mock || state.set === "all");
    const score = okN * 2;
    const label = (it, k) => state.numbered ? k + 1 : it.q.n;
    const wrongItems = items.filter((it, k) => ansOf(it, k) && !isOk({ it, k }));
    document.title = `結果｜${mock ? "模擬試験" : state.label}｜電工二種ラボ`;
    let actions = "";
    if (mock) actions = `<a class="btn btn-primary has-arr" href="?mock">もう一度 模擬試験${arr()}</a><a class="btn" href="?topics">よく出るテーマで復習</a>`;
    else if (state.single && wrongItems.length) actions = `<a class="btn btn-primary has-arr" href="?exam=${state.single.id}&set=wrong">まちがえた問題を解き直す${arr()}</a>`;
    else if (state.topic && wrongItems.length) actions = `<a class="btn btn-primary has-arr" href="?topic=${state.topic.id}&f=wrong">まちがえた問題を解き直す${arr()}</a>`;
    main.innerHTML = `<div class="wrap"><div class="result-hero">
        <span class="tag" style="--c:var(--mustard)">${esc(mock ? "模擬試験" : state.label)}</span>
        ${full ? `<div class="score">${score}<small> / 100点</small></div>
          <p style="margin:0">${score >= 60 ? "合格の目安（60点）を超えています！" : `合格の目安（60点）まであと${60 - score}点。まちがえた問題を復習しましょう。`}</p>`
        : `<div class="score">${okN}<small> / ${items.length}問</small></div><p class="muted" style="margin:0">正答率 ${items.length ? Math.round(okN / items.length * 100) : 0}%</p>`}
        ${answered < items.length ? `<p class="muted" style="font-size:13px">（未回答 ${items.length - answered}問）</p>` : ""}
        ${mock && state.usedMin != null ? `<p class="muted" style="font-size:13px">かかった時間：${state.usedMin}分${state.timeUp ? "（時間切れ）" : ""}</p>` : ""}
        ${mock ? catTable(items, isOk) : ""}
        <p class="muted" style="font-size:13px;margin:18px 0 0">番号を押すと、その問題の解説を見られます。</p>
        <div class="result-grid">${items.map((it, k) => {
          const r = ansOf(it, k); const c = r ? (isOk({ it, k }) ? "ok" : "ng") : "";
          return `<a class="${c}" href="#" data-i="${k}" aria-label="問${label(it, k)}${c === "ok" ? "（正解）" : c === "ng" ? "（不正解）" : "（未回答）"}">${label(it, k)}</a>`; }).join("")}</div>
        <div style="display:flex;gap:12px;justify-content:center;margin-top:24px;flex-wrap:wrap">
          ${actions}
          <a class="btn has-arr-l" href="${state.back || "exam.html"}">${arr("var(--ink-3)", true)}${state.backLabel ? state.backLabel + "へ" : "過去問の一覧へ"}</a>
        </div>
      </div></div>`;
  }

  /* ---------- 模擬試験 ---------- */
  /* 問1〜30は「問n」の位置ごとに、いろいろな回から1問ずつ（まだ解いていない問題を優先）。
     問31〜50は配線図がつながっているので、1つの回の20問をまとめて使う（配線図問題をあまり解いていない回を優先）。 */
  function buildMock() {
    const ex = examList();
    const a = Progress.answers();
    const ids = [];
    for (let n = 1; n <= 30; n++) {
      const all = ex.filter(e => e.questions.some(q => q.n === n));
      const fresh = all.filter(e => !a[e.id + ":" + n]);
      ids.push(pick(fresh.length ? fresh : all).id + ":" + n);
    }
    const diaDone = e => e.questions.filter(q => q.n > 30 && a[e.id + ":" + q.n]).length;
    const least = Math.min(...ex.map(diaDone));
    const de = pick(shuffle(ex.filter(e => diaDone(e) === least)));
    for (let n = 31; n <= 50; n++) ids.push(de.id + ":" + n);
    return ids;
  }
  const itemFromId = id => { const [eid, n] = id.split(":"); const exam = EXAMS[eid]; const q = exam && exam.questions.find(x => x.n === +n); return q ? { exam, q } : null; };
  function saveRun() {
    if (!state || state.mode !== "mock" || state.done) return;
    Store.set("mockRun", { ids: state.ids, ans: state.results, flags: state.flags, start: state.start, i: state.i, timed: state.timed });
  }
  function runMock(run) {
    const items = run.ids.map(itemFromId);
    if (items.some(x => !x)) { Store.set("mockRun", null); renderMockHome(); return; }
    state = { mode: "mock", items, ids: run.ids, results: run.ans || {}, flags: run.flags || [], start: run.start, i: run.i || 0, timed: run.timed,
      label: "模擬試験", numbered: true, done: false,
      groups: [["一般問題 1–30", "var(--sky)", (it, k) => k < 30], ["配線図 31–50", "var(--teal)", (it, k) => k >= 30]] };
    saveRun();
    if (state.timed && remainingMs() <= 0) { finishMock(true); return; }
    renderQuestion();
  }
  const remainingMs = () => state.start + MOCK_MIN * 60000 - Date.now();
  function tick() {
    stopTimer();
    if (!state || state.mode !== "mock" || state.done || !state.timed) return;
    const show = () => {
      const ms = remainingMs();
      if (ms <= 0) { finishMock(true); return; }
      const el = document.getElementById("timer"); if (!el) return;
      const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60;
      el.textContent = `のこり ${m}:${String(s).padStart(2, "0")}`;
      el.classList.toggle("low", ms < 10 * 60000);
    };
    show(); timer = setInterval(show, 1000);
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function confirmFinish() {
    const left = state.items.length - Object.keys(state.results).length;
    const msg = left ? `まだ答えていない問題が${left}問あります。解答をおわって、答え合わせをしますか？` : "解答をおわって、答え合わせをしますか？";
    if (confirm(msg)) finishMock(false);
  }
  function finishMock(timeUp) {
    stopTimer();
    const st = state;
    st.done = true; st.timeUp = timeUp;
    st.usedMin = Math.min(MOCK_MIN, Math.round((Date.now() - st.start) / 60000));
    st.items.forEach((it, k) => { const r = st.results[k]; if (r) Progress.setAnswer(it.exam.id, it.q.n, r, r === it.q.ans); });
    const ok = st.items.filter((it, k) => st.results[k] === it.q.ans).length;
    const cats = {};
    st.items.forEach((it, k) => { const c = cats[it.q.cat] = cats[it.q.cat] || [0, 0]; c[1]++; if (st.results[k] === it.q.ans) c[0]++; });
    const hist = Store.get("mockHist", []);
    hist.push({ t: Date.now(), score: ok * 2, min: st.usedMin, cats });
    Store.set("mockHist", hist.slice(-30));
    Store.set("mockRun", null);
    renderResult(); window.scrollTo(0, 0);
  }

  function renderMockHome() {
    document.title = "模擬試験｜電工二種ラボ";
    stopTimer(); state = null;
    const run = Store.get("mockRun", null);
    const hist = Store.get("mockHist", []);
    const nExam = examList().length;
    const fmt = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`; };
    main.innerHTML = `<div class="wrap page-head"><div>
        <div class="crumb"><a class="tag" style="--c:var(--blue);text-decoration:none" href="exam.html">過去問演習</a>模擬試験</div>
        <h1>模擬試験</h1>
        <p class="lead">本番と同じ形の50問（一般問題30問＋配線図20問）を、${nExam}回分の過去問から選んで出します。答えはあとから変えられます。答え合わせは最後にまとめて行います。</p></div>
        <img class="illust" src="assets/illust/electrician.svg" alt="" style="height:150px"></div>
      <div class="wrap mock-home">
        ${run ? `<section class="sbox mock-box" style="--c:var(--orange)"><div class="t">
            <h2>とちゅうの模擬試験があります</h2>
            <p>${Object.keys(run.ans || {}).length} / 50問 回答ずみ。${run.timed ? `のこり時間は約${Math.max(0, Math.ceil((run.start + MOCK_MIN * 60000 - Date.now()) / 60000))}分です（中断しているあいだも時間は進みます）。` : "時間は計っていません。"}</p>
            <div class="topic-btns"><button class="btn btn-primary has-arr" type="button" id="resume">つづきから${arr()}</button>
            <button class="btn" type="button" id="discard">やめて新しく始める</button></div></div></section>` : ""}
        <section class="sbox mock-box" style="--c:var(--navy)"><div class="t">
          <h2>試験のルール</h2>
          <ul class="mock-rules">
            <li>問題は1問ずつ出ます。「つぎの問題」「前の問題」や、右の解答シートの番号で行き来できます。</li>
            <li>あとで考えたい問題は「★あとで見直す」で印を付けておけます。</li>
            <li>合格の目安は <b>60点（30問正解）</b>。1問2点です。</li>
            <li>問1〜30は、問題番号ごとにいろいろな年度から出ます（まだ解いていない問題を優先）。問31〜50は、1つの回の配線図20問です。</li>
            <li>令和9年度からの学科試験はCBT方式（パソコンで解く方式）になります。1問ずつ画面で解くこの形で、慣れておきましょう。</li>
          </ul>
          <label class="mock-timed"><input type="checkbox" id="timed" checked> 時間を計る（${MOCK_MIN}分。時間になると自動で答え合わせ）</label>
          <div class="topic-btns"><button class="btn btn-primary has-arr" type="button" id="start">${run ? "新しく始める" : "模擬試験を始める"}${arr()}</button></div>
        </div></section>
        ${hist.length ? `<section class="sbox mock-box" style="--c:var(--green)"><div class="t">
          <h2>これまでの結果</h2>
          <ol class="mock-hist">${hist.slice().reverse().slice(0, 10).map(h => `<li><span class="muted">${fmt(h.t)}</span><b class="${h.score >= 60 ? "pass" : "fail"}">${h.score}点</b><span class="muted">${h.min}分</span>
            <span class="hist-cats">${Object.keys(CATS).filter(c => h.cats[c]).map(c => `<span title="${CATS[c]}" style="--c:${CAT_COLOR[c]}">${CATS[c]} ${h.cats[c][0]}/${h.cats[c][1]}</span>`).join("")}</span></li>`).join("")}</ol>
        </div></section>` : ""}
      </div>`;
    const start = () => {
      if (run && !confirm("とちゅうの模擬試験は消えます。新しく始めますか？")) return;
      const r = { ids: buildMock(), ans: {}, flags: [], start: Date.now(), i: 0, timed: document.getElementById("timed").checked };
      Store.set("mockRun", r); runMock(r); window.scrollTo(0, 0);
    };
    document.getElementById("start").onclick = start;
    const res = document.getElementById("resume"); if (res) res.onclick = () => { runMock(run); window.scrollTo(0, 0); };
    const dis = document.getElementById("discard"); if (dis) dis.onclick = () => { if (confirm("とちゅうの模擬試験を消しますか？")) { Store.set("mockRun", null); renderMockHome(); } };
  }

  document.addEventListener("DOMContentLoaded", () => {
    const p = params();
    const exam = EXAMS[p.get("exam")];
    if (exam) startExam(exam, p.get("set") || "all");
    else if (p.has("topic")) startTopic(p.get("topic"), p.get("f"));
    else if (p.has("topics")) renderTopics();
    else if (p.has("mock")) renderMockHome();
    else renderHome();
  });
})();
