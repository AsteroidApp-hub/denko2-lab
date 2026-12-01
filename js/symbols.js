/* 屋内配線の図記号（JIS C 0303 の形を、過去問の配線図で確かめて描いたもの）
 * SYM.xxx(x, y, opt) は、中心 (x, y) に記号を描く SVG 文字列を返す。
 * 図記号ドリル（kigou.html）と複線図トレーニング（fukusen.html）の両方で使う。
 * 形に自信がないもの（換気扇など）は入れていない。足すときは過去問の配線図で形を確かめること。 */
(function () {
  const INK = "var(--sym-ink, #2f2f35)";
  const PAPER = "var(--sym-paper, #fff)";
  const st = `stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
  const T = (x, y, s, size = 13, anchor = "middle") =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="${anchor}" dominant-baseline="central" fill="${INK}" stroke="none" font-family="Hiragino Sans, Noto Sans JP, sans-serif">${s}</text>`;
  let uid = 0;

  const SYM = {
    lamp: (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="${PAPER}" ${st}/>`,
    pendant: (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="${PAPER}" ${st}/><path d="M${x - 16} ${y}H${x + 16}" ${st}/>`,
    lampText: (x, y, o) => `<circle cx="${x}" cy="${y}" r="18" fill="${PAPER}" ${st}/>${T(x, y, o.t, 13)}`,
    hikkakeMaru: (x, y) => `<circle cx="${x}" cy="${y}" r="18" fill="${PAPER}" ${st}/>${T(x, y, "( )", 14)}`,
    hikkakeKaku: (x, y) => `<rect x="${x - 18}" y="${y - 14}" width="36" height="28" fill="${PAPER}" ${st}/>${T(x, y, "( )", 14)}`,
    // 壁付照明：壁側（下）の半分を黒くぬる
    wallLamp: (x, y) => `<circle cx="${x}" cy="${y}" r="16" fill="${PAPER}" ${st}/><path d="M${x - 16} ${y}A16 16 0 0 0 ${x + 16} ${y}Z" fill="${INK}" ${st}/>`,
    fluor: (x, y) => `<rect x="${x - 30}" y="${y - 7}" width="60" height="14" fill="${PAPER}" ${st}/>`,
    // スイッチ：黒丸＋傍記
    sw: (x, y, o = {}) => `<circle cx="${x}" cy="${y}" r="7" fill="${INK}" ${st}/>${o.t ? T(x + 11, y - 10, o.t, 13, "start") : ""}`,
    dimmer: (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${INK}" ${st}/><path d="M${x + 4} ${y - 4}L${x + 20} ${y - 20}" ${st}/><path d="M${x + 20} ${y - 20}l-9 1 8 8z" fill="${INK}" ${st}/>`,
    wideSw: (x, y) => `<path d="M${x} ${y - 9}L${x + 9} ${y}L${x} ${y + 9}L${x - 9} ${y}Z" fill="${INK}" ${st}/>`,
    pilot: (x, y) => `<circle cx="${x - 14}" cy="${y}" r="7" fill="${INK}" ${st}/><circle cx="${x + 10}" cy="${y}" r="6" fill="${PAPER}" ${st}/>`,
    pushB: (x, y, o = {}) => `<circle cx="${x}" cy="${y}" r="12" fill="${PAPER}" ${st}/><circle cx="${x}" cy="${y}" r="5" fill="${INK}" ${st}/>${T(x + 16, y - 12, o.t || "B", 13, "start")}`,
    // コンセント：壁側（下）の半分を黒、白い側に刃の2本線
    outlet: (x, y, o = {}) => `<circle cx="${x}" cy="${y}" r="16" fill="${PAPER}" ${st}/><path d="M${x - 16} ${y}A16 16 0 0 0 ${x + 16} ${y}Z" fill="${INK}" ${st}/><path d="M${x - 5} ${y - 11}V${y - 3}M${x + 5} ${y - 11}V${y - 3}" ${st}/>${o.t ? T(x + 20, y + 10, o.t, 13, "start") : ""}${o.left ? T(x - 20, y + 4, o.left, 12, "end") : ""}`,
    jbox: (x, y) => `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" fill="${PAPER}" ${st}/>`,
    pullbox: (x, y) => `<rect x="${x - 15}" y="${y - 15}" width="30" height="30" fill="${PAPER}" ${st}/><path d="M${x - 15} ${y - 15}L${x + 15} ${y + 15}M${x + 15} ${y - 15}L${x - 15} ${y + 15}" ${st}/>`,
    // VVF用ジョイントボックス：斜線入りの丸
    vvfbox: (x, y, o = {}) => {
      const r = o.r || 16, id = "h" + (++uid);
      let lines = "";
      for (let k = -r; k <= r; k += 5) lines += `M${x + k - r} ${y + r}L${x + k + r} ${y - r}`;
      return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="${PAPER}" ${st}/><path d="${lines}" stroke="${INK}" stroke-width="1.6" clip-path="url(#${id})"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" ${st}/>`;
    },
    panel: (x, y) => `<rect x="${x - 26}" y="${y - 15}" width="52" height="30" fill="${PAPER}" ${st}/><path d="M${x - 26} ${y + 15}L${x + 26} ${y - 15}V${y + 15}Z" fill="${INK}" ${st}/>`,
    boxText: (x, y, o) => { const w = Math.max(30, o.t.length * 12 + 12); return `<rect x="${x - w / 2}" y="${y - 15}" width="${w}" height="30" fill="${PAPER}" ${st}/>${T(x, y, o.t, 14)}`; },
    circleText: (x, y, o) => `<circle cx="${x}" cy="${y}" r="16" fill="${PAPER}" ${st}/>${T(x, y, o.t, 14)}`,
    aircon: (x, y) => `<rect x="${x - 22}" y="${y - 13}" width="44" height="26" fill="${PAPER}" ${st}/>${T(x, y, "RC", 14)}${T(x + 30, y + 6, "I", 12)}`,
    ground: (x, y) => `<path d="M${x} ${y - 18}V${y}M${x - 14} ${y}H${x + 14}M${x - 9} ${y + 6}H${x + 9}M${x - 4} ${y + 12}H${x + 4}" ${st}/>`,
    line: (x, y, o) => `<path d="M${x - 34} ${y}H${x + 34}" ${st} ${o.dash ? `stroke-dasharray="${o.dash}"` : ""}/>`,
  };
  window.SYM = SYM;
  /* 記号1つを、単体の SVG として返す */
  window.symSvg = (draw, w = 120, h = 80) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${draw(w / 2, h / 2)}</svg>`;

  /* 図記号ドリルのデータ。draw は (x, y) を受けて記号を描く関数 */
  const S = (id, cat, name, yomi, draw, tip, exam) => ({ id, cat, name, yomi, draw, tip, exam });
  window.SYMBOL_CATS = { light: "照明", switch: "スイッチ", outlet: "コンセント", box: "ボックス・盤", other: "機器・配線" };
  window.SYMBOLS = [
    S("lamp", "light", "照明器具（一般）", "しょうめいきぐ", (x, y) => SYM.lamp(x, y), "ただの丸。", "白熱灯など。丸の中や横に文字が付くと種類が変わります。"),
    S("pendant", "light", "ペンダント", "ペンダント", (x, y) => SYM.pendant(x, y), "丸の中に横線。", "天井からつり下げる照明。"),
    S("cl", "light", "シーリング（天井直付）", "シーリング", (x, y) => SYM.lampText(x, y, { t: "CL" }), "丸の中に CL。", "天井にじかに付ける照明。"),
    S("ch", "light", "シャンデリヤ", "シャンデリヤ", (x, y) => SYM.lampText(x, y, { t: "CH" }), "丸の中に CH。", "CH は chandelier（シャンデリア）。"),
    S("dl", "light", "ダウンライト（埋込器具）", "ダウンライト", (x, y) => SYM.lampText(x, y, { t: "DL" }), "丸の中に DL。", "天井にうめこむ照明。写真を選ぶ問題でもよく出ます。"),
    S("hmaru", "light", "引掛シーリング（丸）", "ひっかけシーリング（まる）", (x, y) => SYM.hikkakeMaru(x, y), "丸の中に（ ）。", "照明器具をひねって取り付けるための器具。"),
    S("hkaku", "light", "引掛シーリング（角）", "ひっかけシーリング（かく）", (x, y) => SYM.hikkakeKaku(x, y), "四角の中に（ ）。", "丸形とのちがいは外の形だけ。"),
    S("wall", "light", "壁付照明（ブラケット）", "かべつきしょうめい", (x, y) => SYM.wallLamp(x, y), "丸の壁側の半分が黒い。中に線はない。", "コンセントは、黒い半分＋白い側に2本線。線があるかで見分けます。"),
    S("fluor", "light", "蛍光灯", "けいこうとう", (x, y) => SYM.fluor(x, y), "細長い長方形。", "長さで大きさを表します。"),
    S("sw1", "switch", "スイッチ（単極）", "たんきょくスイッチ", (x, y) => SYM.sw(x, y), "黒丸だけ。", "1か所で入・切するふつうのスイッチ。"),
    S("sw3", "switch", "3路スイッチ", "さんろスイッチ", (x, y) => SYM.sw(x, y, { t: "3" }), "黒丸の横に 3。", "2か所から1つの照明を入・切する（階段など）。端子は0・1・3の3つ。"),
    S("sw4", "switch", "4路スイッチ", "よんろスイッチ", (x, y) => SYM.sw(x, y, { t: "4" }), "黒丸の横に 4。", "3路スイッチ2個の間に入れて、3か所以上から入・切する。端子は4つ。"),
    S("swH", "switch", "位置表示灯内蔵スイッチ", "いちひょうじとうないぞう", (x, y) => SYM.sw(x, y, { t: "H" }), "黒丸の横に H。", "スイッチが切のとき光って、暗くても場所がわかる。"),
    S("swL", "switch", "確認表示灯内蔵スイッチ", "かくにんひょうじとうないぞう", (x, y) => SYM.sw(x, y, { t: "L" }), "黒丸の横に L。", "スイッチが入のとき光って、換気扇などが動いているとわかる。H とのちがいがよく出ます。"),
    S("swP", "switch", "プルスイッチ", "プルスイッチ", (x, y) => SYM.sw(x, y, { t: "P" }), "黒丸の横に P。", "ひもを引いて入・切する。"),
    S("swA", "switch", "自動点滅器", "じどうてんめつき", (x, y) => SYM.sw(x, y, { t: "A(3A)" }), "黒丸の横に A。", "まわりが暗くなると自動でつく。門灯や屋外灯に使う。"),
    S("swR", "switch", "リモコンスイッチ", "リモコンスイッチ", (x, y) => SYM.sw(x, y, { t: "R" }), "黒丸の横に R。", "リモコンリレーに信号を送るスイッチ。"),
    S("swD", "switch", "遅延スイッチ", "ちえんスイッチ", (x, y) => SYM.sw(x, y, { t: "D" }), "黒丸の横に D。", "切ってから少しのあいだ動き続ける（換気扇など）。"),
    S("dimmer", "switch", "調光器", "ちょうこうき", (x, y) => SYM.dimmer(x, y), "黒丸にななめの矢印。", "照明の明るさを変える。"),
    S("wideSw", "switch", "ワイドハンドル形点滅器", "ワイドハンドルがたてんめつき", (x, y) => SYM.wideSw(x, y), "黒いひし形（◆）。", "押すところが大きいスイッチ。令和5年度上期の配線図で形を確認。"),
    S("pilot", "switch", "確認表示灯（別置）", "かくにんひょうじとう", (x, y) => SYM.pilot(x, y), "スイッチ（●）の横の小さな白い丸。", "スイッチとは別に付ける表示灯。照明器具の丸より小さく描きます。"),
    S("pushB", "switch", "押しボタン（電磁開閉器用）", "おしボタン", (x, y) => SYM.pushB(x, y, { t: "B" }), "丸の中に黒丸、横に B。", "BL は確認表示灯付。モーターの運転・停止に使う。"),
    S("out", "outlet", "コンセント（差しこみ口が1つ）", "コンセント", (x, y) => SYM.outlet(x, y), "壁側の半分が黒く、白い側に2本線（刃の穴）。", "傍記がなければ 15A 125V の1口。"),
    S("out2", "outlet", "コンセント（差しこみ口が2つ）", "ふたくちコンセント", (x, y) => SYM.outlet(x, y, { t: "2" }), "横に 2。", "数字は差しこみ口の数（2口＝ふたくち）。"),
    S("outE", "outlet", "接地極付コンセント", "せっちきょくつき", (x, y) => SYM.outlet(x, y, { t: "E" }), "横に E。", "差しこみ口にアースの穴がある。"),
    S("outET", "outlet", "接地端子付コンセント", "せっちたんしつき", (x, y) => SYM.outlet(x, y, { t: "ET" }), "横に ET。", "アース線をねじでとめる端子がある。"),
    S("outEET", "outlet", "接地極付接地端子付コンセント", "せっちきょくつきせっちたんしつき", (x, y) => SYM.outlet(x, y, { t: "EET" }), "横に EET。", "E と ET の両方をもつ。電子レンジ・洗濯機など。"),
    S("outEL", "outlet", "漏電遮断器付コンセント", "ろうでんしゃだんきつき", (x, y) => SYM.outlet(x, y, { t: "EL" }), "横に EL。", "コンセントに漏電遮断器が付いている。"),
    S("outWP", "outlet", "防雨形コンセント", "ぼううがた", (x, y) => SYM.outlet(x, y, { t: "WP" }), "横に WP。", "ベランダや屋外など、雨がかかる場所に使う。"),
    S("out20", "outlet", "20A 250V 接地極付コンセント", "200ボルトよう", (x, y) => SYM.outlet(x + 22, y, { t: "E", left: "20A250V" }), "横に 20A250V と E。", "200V のエアコン用。刃受の形を写真で選ぶ問題が出ます。"),
    S("jbox", "box", "ジョイントボックス", "ジョイントボックス", (x, y) => SYM.jbox(x, y), "小さな四角。", "写真では、フタ付きの金属製ボックス（アウトレットボックス）。"),
    S("pull", "box", "プルボックス", "プルボックス", (x, y) => SYM.pullbox(x, y), "四角にバツ。", "たくさんの管が集まる場所の、深い金属の箱。"),
    S("vvfbox", "box", "VVF用ジョイントボックス", "ブイブイエフようジョイントボックス", (x, y) => SYM.vvfbox(x, y), "丸の中に斜線。", "VVFケーブルをつなぐところ。複線図を描いてリングスリーブなどを数える問題の舞台です。"),
    S("panel", "box", "分電盤", "ぶんでんばん", (x, y) => SYM.panel(x, y), "長方形にななめの線、右下が黒。", "配線用遮断器や漏電遮断器が入っている。"),
    S("wh", "box", "電力量計", "でんりょくりょうけい", (x, y) => SYM.boxText(x, y, { t: "Wh" }), "四角に Wh。", "使った電気の量をはかるメーター。"),
    S("B", "box", "配線用遮断器", "はいせんようしゃだんき", (x, y) => SYM.boxText(x, y, { t: "B" }), "四角に B。", "流れすぎ（過電流）で電気を切る。200V回路は 2P2E を使う。"),
    S("E", "box", "漏電遮断器", "ろうでんしゃだんき", (x, y) => SYM.boxText(x, y, { t: "E" }), "四角に E。", "漏電で電気を切る。"),
    S("BE", "box", "過負荷保護付漏電遮断器", "かふかほごつきろうでんしゃだんき", (x, y) => SYM.boxText(x, y, { t: "BE" }), "四角に BE。", "B と E の両方の働きをもつ。"),
    S("TS", "box", "タイムスイッチ", "タイムスイッチ", (x, y) => SYM.boxText(x, y, { t: "TS" }), "四角に TS。", "決めた時刻に入・切する。"),
    S("motor", "other", "電動機（モーター）", "でんどうき", (x, y) => SYM.circleText(x, y, { t: "M" }), "丸に M。", "M は Motor。"),
    S("heater", "other", "電熱器", "でんねつき", (x, y) => SYM.circleText(x, y, { t: "H" }), "丸に H。", "H は Heater。"),
    S("rc", "other", "ルームエアコン（屋内ユニット）", "ルームエアコン", (x, y) => SYM.aircon(x, y), "四角に RC、横に I。", "屋外ユニットは O（Outdoor）。"),
    S("ground", "other", "接地極", "せっちきょく", (x, y) => SYM.ground(x, y), "下に向かって短くなる3本線。", "アース（接地工事）をする場所。"),
    S("ceil", "other", "天井隠ぺい配線", "てんじょういんぺいはいせん", (x, y) => SYM.line(x, y, {}), "ふつうの実線。", "天井の中を通す配線。"),
    S("floor", "other", "床隠ぺい配線", "ゆかいんぺいはいせん", (x, y) => SYM.line(x, y, { dash: "12 7" }), "長めの破線。", "床の下を通す配線。"),
    S("expose", "other", "露出配線", "ろしゅつはいせん", (x, y) => SYM.line(x, y, { dash: "1 6" }), "点線。", "壁や天井の表面にそわせる配線。"),
    S("under", "other", "地中配線", "ちちゅうはいせん", (x, y) => SYM.line(x, y, { dash: "16 5 2 5" }), "一点鎖線（長い線と点のくり返し）。", "地面の下にうめる配線。"),
  ];
})();
