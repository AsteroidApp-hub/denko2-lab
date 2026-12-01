/* 複線図トレーニングのデータと描画
 * 1つの練習 = 器具（devices）＋ ボックス内の接続（conns）。
 * conns の ends は「器具id.端子名」。接続点の電線の本数・太さから、リングスリーブと差込形コネクタを自動で数える。 */
(function () {
  /* ---------- リングスリーブ（電線の断面積の合計で決める） ---------- */
  // 1.6mm＝約2.0mm²、2.0mm＝約3.1mm²。1.6mm×2本だけは刻印「○」。
  // 小：〜8mm²（1.6×4、2.0×2、2.0×1＋1.6×2 まで）、中：〜14mm²（1.6×6、2.0×4、2.0×1＋1.6×5、2.0×2＋1.6×3 まで）、大：それ以上
  window.sleeveFor = (n16, n20) => {
    if (n16 === 2 && n20 === 0) return { size: "小", mark: "○" };
    const area = n16 * 2.011 + n20 * 3.142;
    if (area <= 8.1) return { size: "小", mark: "小" };
    if (area <= 14.05) return { size: "中", mark: "中" };
    return { size: "大", mark: "大" };
  };

  /* ---------- 器具の形と端子（中心からの位置、線を出す向き） ---------- */
  const TERM = {
    power: { w: [40, -20, "h"], k: [40, 20, "h"] },
    lamp: { w: [-10, 20, "v"], r: [10, 20, "v"] },
    sw: { a: [-8, -14, "v"], b: [8, -14, "v"] },
    outlet: { w: [-22, -9, "h"], k: [-22, 9, "h"] },
    sw3: { "0": [-14, -14, "v"], "1": [0, -14, "v"], "3": [14, -14, "v"] },
    sw3R: { "0": [-26, -14, "h"], "1": [-26, 0, "h"], "3": [-26, 14, "h"] },
    // 4路は 3・1・2・4 の順にならべる（渡り線が交差しないように）
    sw4: { "3": [-21, -14, "v"], "1": [-7, -14, "v"], "2": [7, -14, "v"], "4": [21, -14, "v"] },
  };
  const COLORS = { w: "#ffffff", k: "#2f2f35", r: "#d6336c" };
  const INK = "#2f2f35";
  const txt = (x, y, s, size = 13, anchor = "middle", fill = INK) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="${anchor}" dominant-baseline="central" fill="${fill}" font-family="Hiragino Sans, Noto Sans JP, sans-serif">${s}</text>`;

  function termPos(ex, ref) {
    const [id, t] = ref.split(".");
    const d = ex.devices.find(x => x.id === id);
    const [dx, dy, dir] = TERM[d.type][t];
    return { x: d.x + dx, y: d.y + dy, dir, size: d.size || "1.6" };
  }
  function drawDevice(d) {
    const { x, y } = d, s = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;
    const term = Object.entries(TERM[d.type]).map(([n, [dx, dy]]) => `<circle cx="${x + dx}" cy="${y + dy}" r="3.5" fill="#fff" ${s} stroke-width="2"/>`).join("");
    const tl = (n, dx, dy, ox, oy) => txt(x + dx + ox, y + dy + oy, n, 10, "middle", "#55565e");
    switch (d.type) {
      case "power": return `<rect x="${x - 40}" y="${y - 40}" width="80" height="80" rx="8" fill="#f3f6f9" ${s}/>${txt(x - 4, y - 14, "電源", 14)}${txt(x - 4, y + 6, d.v || "100V", 12)}${txt(x + 26, y - 30, "白", 11)}${txt(x + 26, y + 32, "黒", 11)}${term}`;
      case "lamp": return `<circle cx="${x}" cy="${y}" r="20" fill="#fff8d6" ${s}/>${txt(x, y, d.label, 15)}${term}`;
      case "sw": return `<rect x="${x - 18}" y="${y - 14}" width="36" height="30" rx="5" fill="#eef4fb" ${s}/>${txt(x, y + 3, d.label, 14)}${term}`;
      case "outlet": return `<rect x="${x - 22}" y="${y - 20}" width="40" height="40" rx="6" fill="#eef4fb" ${s}/><path d="M${x - 6} ${y - 8}V${y + 2}M${x + 4} ${y - 8}V${y + 2}" ${s}/>${txt(x - 2, y + 30, "コンセント", 10)}${term}`;
      case "sw3": return `<rect x="${x - 24}" y="${y - 14}" width="48" height="30" rx="5" fill="#eef4fb" ${s}/>${txt(x, y + 6, d.label, 12)}${["0", "1", "3"].map(n => tl(n, TERM.sw3[n][0], TERM.sw3[n][1], 0, 9)).join("")}${term}`;
      case "sw3R": return `<rect x="${x - 26}" y="${y - 24}" width="44" height="48" rx="5" fill="#eef4fb" ${s}/>${txt(x - 2, y + 34, d.label, 12)}${["0", "1", "3"].map(n => tl(n, TERM.sw3R[n][0], TERM.sw3R[n][1], 9, 0)).join("")}${term}`;
      case "sw4": return `<rect x="${x - 30}" y="${y - 14}" width="60" height="30" rx="5" fill="#eef4fb" ${s}/>${txt(x, y + 6, d.label, 12)}${["3", "1", "2", "4"].map(n => tl(n, TERM.sw4[n][0], TERM.sw4[n][1], 0, 9)).join("")}${term}`;
    }
  }
  function wirePath(p, j) {
    return p.dir === "v" ? `M${p.x} ${p.y}V${j[1]}H${j[0]}` : `M${p.x} ${p.y}H${j[0]}V${j[1]}`;
  }
  function drawWire(d, role) {
    if (role === "w") return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
    return `<path d="${d}" fill="none" stroke="${COLORS[role]}" stroke-width="4" stroke-linejoin="round"/>`;
  }

  /* 複線図：step までの電線を描く。count=true なら接続点に番号 */
  window.drawFukusen = (ex, step, count) => {
    const B = ex.box;
    let out = `<rect x="${B[0]}" y="${B[1]}" width="${B[2]}" height="${B[3]}" rx="14" fill="#f7fafc" stroke="#9aa3ae" stroke-width="2" stroke-dasharray="8 6"/>${txt(B[0] + 10, B[1] + 14, "ジョイントボックス", 12, "start", "#75767e")}`;
    const shown = ex.conns.filter(c => c.step <= step);
    shown.forEach(c => c.ends.forEach(e => { out += drawWire(wirePath(termPos(ex, e), c.at), c.role); }));
    if (ex.jumper && step >= 2) { // 同じ場所のスイッチどうしの渡り（スイッチの中でつなぐ）
      const a = termPos(ex, ex.jumper[0]), c = termPos(ex, ex.jumper[1]);
      out += drawWire(`M${a.x} ${a.y}V${a.y - 12}H${c.x}V${c.y}`, "k");
    }
    out += ex.devices.map(drawDevice).join("");
    shown.forEach(c => {
      out += `<circle cx="${c.at[0]}" cy="${c.at[1]}" r="7" fill="${INK}" stroke="#fff" stroke-width="2"/>`;
    });
    if (count) ex.conns.forEach((c, i) => {
      out += `<circle cx="${c.at[0] + 15}" cy="${c.at[1] - 15}" r="11" fill="#fff3bf" stroke="${INK}" stroke-width="1.5"/>${txt(c.at[0] + 15, c.at[1] - 15, i + 1, 12)}`;
    });
    return `<svg viewBox="0 0 ${ex.w || 640} ${ex.h || 420}" role="img" aria-label="複線図">${out}</svg>`;
  };

  /* 単線図：JIS の図記号で描く。q は最少本数をたずねる器具 id */
  window.drawTansen = (ex) => {
    const B = ex.box, cx = B[0] + B[2] / 2, cy = B[1] + B[3] / 2;
    let out = "";
    ex.devices.forEach(d => {
      if (d.type === "power") {
        out += `<path d="M${d.x - 30} ${cy}H${cx}" stroke="${INK}" stroke-width="2.5" fill="none"/><circle cx="${d.x - 30}" cy="${cy}" r="4" fill="#fff" stroke="${INK}" stroke-width="2.5"/>${txt(d.x - 30, cy - 34, "電源", 13, "start")}${txt(d.x - 30, cy - 16, "1φ2W " + (d.v || "100V"), 12, "start")}${txt((d.x + cx) / 2 + 10, cy + 16, "VVF" + (d.size || "1.6"), 11)}`;
        return;
      }
      if (d.with) return; // 同じ場所の器具には線を引かない（1本のケーブルで行く）
      // ボックスから器具へ、1本ずつまっすぐ引く（線が重なるとケーブルを共用しているように見えるため）
      out += `<path d="M${cx} ${cy}L${d.x} ${d.y}" stroke="${INK}" stroke-width="2.5" fill="none"/>`;
      const mx = (cx + d.x) / 2, my = (cy + d.y) / 2;
      const nx = -(d.y - cy), ny = d.x - cx, nl = Math.hypot(nx, ny) || 1; // 線に直角な向き（ラベルをずらす）
      const ox = nx / nl * 22, oy = ny / nl * 22;
      if (ex.q === d.id) out += `<circle cx="${mx + ox}" cy="${my + oy}" r="13" fill="#fff3bf" stroke="${INK}" stroke-width="2"/>${txt(mx + ox, my + oy, "?", 15)}`;
      else out += txt(mx + ox * 1.5, my + oy * 1.2, "VVF1.6", 11);
    });
    out += SYM.vvfbox(cx, cy, { r: 18 });
    ex.devices.forEach(d => {
      const L = (s, dx, dy) => txt(d.x + dx, d.y + dy, s, 14);
      if (d.type === "lamp") out += SYM.lamp(d.x, d.y) + L(d.label, 26, -14);
      if (d.type === "sw" && d.with) { const m = ex.devices.find(x => x.id === d.with); out += SYM.sw(m.x + 22, m.y) + txt(m.x + 22, m.y + 20, d.label, 14); }
      else if (d.type === "sw") out += SYM.sw(d.x, d.y) + L(d.label, d.with ? 0 : -18, 4);
      if (d.type === "sw3" || d.type === "sw3R") out += SYM.sw(d.x, d.y, { t: "3" }) + L(d.label, -20, 4);
      if (d.type === "sw4") out += SYM.sw(d.x, d.y, { t: "4" }) + L(d.label, -20, 4);
      if (d.type === "outlet") out += SYM.outlet(d.x, d.y);
    });
    return `<svg viewBox="0 0 ${ex.w || 640} ${ex.h || 420}" role="img" aria-label="単線図">${out}</svg>`;
  };

  /* ---------- 練習問題 ---------- */
  // 電源の白は上（y-20）、黒は下（y+20）。照明は左が白、右が帰り線。
  const P = (v, size) => ({ id: "P", type: "power", x: 60, y: 205, v, size });
  window.FUKUSEN = [
    {
      id: "basic", title: "1灯1スイッチ", lead: "いちばん基本の形。電灯「イ」を、スイッチ「イ」で入・切します。",
      devices: [P(), { id: "L", type: "lamp", label: "イ", x: 320, y: 50 }, { id: "S", type: "sw", label: "イ", x: 270, y: 375 }],
      box: [180, 125, 280, 170], q: "S",
      conns: [
        { role: "w", step: 1, at: [310, 185], ends: ["P.w", "L.w"] },
        { role: "k", step: 2, at: [262, 225], ends: ["P.k", "S.a"] },
        { role: "r", step: 3, at: [330, 260], ends: ["S.b", "L.r"] },
      ],
    },
    {
      id: "outlet", title: "コンセントつき", lead: "1灯1スイッチに、コンセントが1つ加わります。コンセントは白と黒の両方につなぎます。",
      devices: [P(), { id: "L", type: "lamp", label: "イ", x: 300, y: 50 }, { id: "S", type: "sw", label: "イ", x: 250, y: 375 }, { id: "O", type: "outlet", x: 580, y: 205 }],
      box: [180, 125, 300, 170], q: "O",
      conns: [
        { role: "w", step: 1, at: [290, 185], ends: ["P.w", "L.w", "O.w"] },
        { role: "k", step: 2, at: [242, 225], ends: ["P.k", "S.a", "O.k"] },
        { role: "r", step: 3, at: [310, 262], ends: ["S.b", "L.r"] },
      ],
    },
    {
      id: "two", title: "2灯2スイッチ", lead: "電灯「イ」「ロ」を、同じ場所にならんだスイッチ「イ」「ロ」で別々に入・切します。",
      devices: [P(), { id: "L1", type: "lamp", label: "イ", x: 270, y: 50 }, { id: "L2", type: "lamp", label: "ロ", x: 420, y: 50 },
        { id: "S1", type: "sw", label: "イ", x: 250, y: 375 }, { id: "S2", type: "sw", label: "ロ", x: 305, y: 375, with: "S1" }],
      box: [180, 125, 300, 170], q: "S1", qLabel: "スイッチ「イ」「ロ」",
      // スイッチ2個は同じ場所なので、黒はスイッチの中で「渡り」→ ボックスからは黒1本＋帰り線2本＝3本
      conns: [
        { role: "w", step: 1, at: [260, 175], ends: ["P.w", "L1.w", "L2.w"] },
        { role: "k", step: 2, at: [242, 215], ends: ["P.k", "S1.a"] },
        { role: "r", step: 3, at: [280, 250], ends: ["S1.b", "L1.r"] },
        { role: "r", step: 3, at: [430, 270], ends: ["S2.b", "L2.r"] },
      ],
      extra: "スイッチ「イ」と「ロ」は同じ場所にあるので、黒はスイッチの中でとなりへ渡します（わたり）。だからボックスからスイッチへは、黒1本＋帰り線2本の3本です。",
      jumper: ["S1.a", "S2.a"],
    },
    {
      id: "3way", title: "3路スイッチ", lead: "階段の上と下など、2か所から電灯「イ」を入・切します。3路スイッチは0・1・3の3つの端子をもちます。",
      devices: [P(), { id: "L", type: "lamp", label: "イ", x: 330, y: 50 }, { id: "A", type: "sw3", label: "イ", x: 250, y: 375 }, { id: "B", type: "sw3R", label: "イ", x: 585, y: 205 }],
      box: [180, 125, 310, 170], q: "A", qLabel: "3路スイッチ（左下）",
      conns: [
        { role: "w", step: 1, at: [320, 185], ends: ["P.w", "L.w"] },
        { role: "k", step: 2, at: [236, 225], ends: ["P.k", "A.0"] },
        { role: "r", step: 3, at: [250, 205], ends: ["A.1", "B.1"] },
        { role: "r", step: 3, at: [264, 219], ends: ["A.3", "B.3"] },
        { role: "r", step: 4, at: [420, 191], ends: ["B.0", "L.r"] },
      ],
      stepText: { 3: "3路スイッチどうしの 1 と 1、3 と 3 をつなぐ（渡り線）。", 4: "もう一方の3路スイッチの 0 から電灯へ（帰り線）。" },
    },
    {
      id: "4way", title: "3路＋4路スイッチ", lead: "3か所から電灯「イ」を入・切します。3路スイッチ2個のあいだに4路スイッチをはさみます。",
      devices: [P(), { id: "L", type: "lamp", label: "イ", x: 330, y: 50 }, { id: "A", type: "sw3", label: "イ", x: 230, y: 375 }, { id: "F", type: "sw4", label: "イ", x: 380, y: 375 }, { id: "B", type: "sw3R", label: "イ", x: 585, y: 205 }],
      box: [170, 120, 330, 190], q: "F", qLabel: "4路スイッチ",
      conns: [
        { role: "w", step: 1, at: [320, 185], ends: ["P.w", "L.w"] },
        { role: "k", step: 2, at: [216, 225], ends: ["P.k", "A.0"] },
        { role: "r", step: 3, at: [230, 270], ends: ["A.1", "F.1"] },
        { role: "r", step: 3, at: [244, 292], ends: ["A.3", "F.3"] },
        { role: "r", step: 3, at: [387, 205], ends: ["F.2", "B.1"] },
        { role: "r", step: 3, at: [401, 219], ends: ["F.4", "B.3"] },
        { role: "r", step: 4, at: [460, 191], ends: ["B.0", "L.r"] },
      ],
      stepText: { 3: "3路 → 4路 → 3路 の順に渡り線でつなぐ（3路の1・3 を 4路の1・3 へ、4路の2・4 をもう一方の3路の1・3 へ）。", 4: "もう一方の3路スイッチの 0 から電灯へ（帰り線）。" },
    },
    {
      id: "mix", title: "電源だけ2.0mm", lead: "電源からのケーブルだけ太さ2.0mm、ほかは1.6mm。太さがまざると、リングスリーブの選び方が変わります。",
      devices: [P("100V", "2.0"), { id: "L", type: "lamp", label: "イ", x: 300, y: 50 }, { id: "S", type: "sw", label: "イ", x: 250, y: 375 }, { id: "O", type: "outlet", x: 580, y: 205 }],
      box: [180, 125, 300, 170], q: "S",
      conns: [
        { role: "w", step: 1, at: [290, 185], ends: ["P.w", "L.w", "O.w"] },
        { role: "k", step: 2, at: [242, 225], ends: ["P.k", "S.a", "O.k"] },
        { role: "r", step: 3, at: [310, 262], ends: ["S.b", "L.r"] },
      ],
    },
  ];

  /* ---------- 数える ---------- */
  window.analyze = (ex) => {
    const rows = ex.conns.map(c => {
      const sizes = c.ends.map(e => termPos(ex, e).size);
      const n16 = sizes.filter(s => s === "1.6").length, n20 = sizes.filter(s => s === "2.0").length;
      return { n: c.ends.length, n16, n20, sleeve: sleeveFor(n16, n20) };
    });
    return { rows };
  };
  /* 何本の電線がボックスから器具へ行くか（同じ場所の器具はまとめる） */
  window.coresTo = (ex, id) => {
    const ids = ex.jumper ? [ex.jumper[0].split(".")[0], ex.jumper[1].split(".")[0]] : [id];
    const group = ids.includes(id) ? ids : [id];
    return ex.conns.flatMap(c => c.ends).filter(e => group.includes(e.split(".")[0])).length;
  };
})();
