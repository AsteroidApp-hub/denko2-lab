/*
 * 令和3年度 第二種電気工事士 上期 筆記試験【午前】（令和3年5月30日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20210530_co_second_q01.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20210530_co_second_a01.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 * 問題PDFは全体が画像（文字情報なし）のため、問題画像は表の横線で切り出した。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r3-kami-am"] = {
  id: "r3-kami-am",
  title: "令和3年度 上期（午前）",
  date: "2021-05-30",
  source: "出典：令和3年度上期第二種電気工事士筆記試験【午前】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r3-kami-am/",
  diagram: "assets/exams/r3-kami-am/haisenzu.png",
  answers: "ハイハロロロニハハイイハハロイニハイロニハロニイロロニロイイイニロイロイロイハイハロニロハロハロニハ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "スイッチSを閉じると、Sと並列の30Ωには電流が流れなくなります。残りは30Ωと30Ω（a−b間）の直列なので、100Vが半分ずつかかり <b>50V</b>。" },
    { n: 2, cat: "calc", lesson: "ohm", exp: "R＝V/I＝P/I²＝V²/P。<b>PI/V</b> は I² になってしまうので誤り（イ）。" },
    { n: 3, cat: "calc", lesson: "power", exp: "電力は I²R＝20²×0.5＝200W。1時間＝3600秒なので 200×3600＝720000J＝<b>720kJ</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "並列なので、抵抗にもコイルにも100Vがかかります。電力を使うのは抵抗だけなので 100²÷16＝<b>625W</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "断線前はY結線なので、a−o間には線間電圧の1/√3がかかります。c−o が切れると、a−o と b−o の抵抗Rが直列になって、a−b間の200Vを半分ずつ分けます。断線前は 200÷√3≒<b>116V</b>、断線後は <b>100V</b>。" },
    { n: 6, cat: "calc", lesson: "single-3wire", exp: "aだけ閉じると、aの電熱器にだけ電流が流れます。その電流 200W÷100V＝2A は、中性線を通って戻ります。aとbを閉じると上下の電流が同じ2Aになり、中性線では打ち消し合います。中性線の電流は <b>2A</b> と <b>0A</b>。" },
    { n: 7, cat: "calc", lesson: "voltage-drop", exp: "三相3線式の電力損失は、電線3本分の I²r を足したものです。1本分は 15²×0.2＝45W。3本分で 3×45＝<b>135W</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "断面積5.5mm²の許容電流は49A。49×0.49≒24.0→<b>24A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "電動機の合計 IM＝40A、電熱器 IH＝10A。IM が大きく50A以下なので IW＝40×1.25＋10＝<b>60A</b>。過電流遮断器は 3IM＋IH＝130A と 2.5IW＝150A の小さいほうで <b>IB＝130A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "20Aの配線用遮断器、電線2.0mm、<b>20Aコンセント</b>のイが適切。30A回路には2.6mm以上が必要、20A回路に30Aコンセントは不可、40A回路に30Aコンセントは不可です。" },
    { n: 11, cat: "material", lesson: "construction", exp: "エントランスキャップは、<b>垂直な金属管の上端</b>に付けて雨水が入るのを防ぎます。" },
    { n: 12, cat: "material", lesson: "construction", exp: "<b>MIケーブル</b>（無機絶縁ケーブル）は、絶縁物に無機物を使っているので耐熱性がいちばん優れています。" },
    { n: 13, cat: "material", lesson: "construction", exp: "<b>金属管工事とパイプベンダ</b>（金属管を曲げる工具）の組合せが適切です。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "同期速度は 120×周波数÷極数＝120×60÷6＝<b>1200</b>［min⁻¹］。実際はこれより少し遅く回ります。" },
    { n: 15, cat: "machine", lesson: "construction", exp: "直管LEDランプは、<b>すべての蛍光灯器具にそのまま使えるわけではありません</b>。イが誤り。" },
    { n: 16, cat: "material", lesson: "construction", exp: "表示の「EM 600V EEF/F」「TAINEN」から、<b>600Vポリエチレン絶縁耐燃性ポリエチレンシースケーブル平形</b>（エコケーブル）とわかります。" },
    { n: 17, cat: "material", lesson: "construction", exp: "写真は<b>配線用遮断器（電動機保護兼用）</b>。電動機の過負荷や短絡のときに回路を切ります。" },
    { n: 18, cat: "material", lesson: "sleeve", exp: "写真は<b>手動油圧式圧着器</b>。太い電線の圧着接続に使います。" },
    { n: 19, cat: "work", lesson: "construction", exp: "<b>展開した湿気の多い場所</b>では、ライティングダクト工事（e）はできません。合成樹脂管工事とケーブル工事はどちらの場所でもできます。" },
    { n: 20, cat: "work", lesson: "construction", exp: "ケーブルを曲げるときは、内側の半径を<b>ケーブル外径の6倍以上</b>にします。8倍にしたニが適切。支持点間は、接触防護措置をした場所で垂直に取り付けても<b>6m以下</b>（8mは不可）、弱電流電線と同じ管には入れない、コンクリートに直接埋めない、です。" },
    { n: 21, cat: "work", lesson: "grounding", exp: "金属管とボックスは、<b>ボンド線</b>で電気的につなぎます。施工上、最も適切なつなぎ方は<b>ハ</b>です。" },
    { n: 22, cat: "work", lesson: "construction", exp: "ケーブルと弱電流電線は<b>接触しないように</b>します。離して施設した c と、堅ろうな隔壁を設けた d が適切です（ロ）。" },
    { n: 23, cat: "work", lesson: "construction", exp: "<b>TSカップリング</b>は硬質ポリ塩化ビニル電線管どうしをつなぐもの。可とう電線管と金属管をつなぐには<b>コンビネーションカップリング</b>を使うので、ニが不適切です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "<b>検電器</b>は電路の充電の有無を確かめる道具です（イ）。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "絶縁抵抗の最小値は、対地電圧150V以下が<b>0.1MΩ</b>、その他の300V以下が<b>0.2MΩ</b>、300Vを超えるものが<b>0.4MΩ</b>です（ロ）。" },
    { n: 26, cat: "inspect", lesson: "inspection", exp: "被測定接地極Eを<b>端</b>にして、E・P・Cの順に一直線上に<b>約10mずつ</b>離して打ちます（ロ）。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "電圧計は<b>負荷と並列</b>、電流計は<b>直列</b>、電力計は電圧と電流の両方をはかるようにつなぎます。正しいのはニです。" },
    { n: 28, cat: "law", lesson: "law", exp: "<b>配電盤を造営材に取り付ける</b>作業は、電気工事士でなければできません（ロ）。" },
    { n: 29, cat: "law", lesson: "law", exp: "<b>配線用遮断器（定格電流100A以下）</b>は特定電気用品です（イ）。" },
    { n: 30, cat: "law", lesson: "law", exp: "<b>内燃力発電設備</b>は出力10kW未満でないと小出力発電設備になりません。15kWのものがあるイは一般用電気工作物ではありません。<b>注意：</b>2023年の法改正で、出力10kW以上の太陽電池発電設備も小出力発電設備ではなくなったので、今の法令ではニも一般用電気工作物になりません。" },
    { n: 31, cat: "diagram", lesson: "symbols", exp: "①の記号は<b>チャイム</b>です。" },
    { n: 32, cat: "diagram", lesson: "construction", exp: "②はチャイムなどの小勢力回路。使える電圧の最大値は<b>60V</b>です。" },
    { n: 33, cat: "diagram", lesson: "diagram-howto", exp: "③の「CVT14」は、<b>600V架橋ポリエチレン絶縁ビニルシースケーブル（単心3本のより線）</b>です。" },
    { n: 34, cat: "diagram", lesson: "symbols", exp: "④の、黒丸に傍記Hは<b>位置表示灯を内蔵する点滅器</b>です（確認表示灯内蔵はL）。" },
    { n: 35, cat: "diagram", lesson: "symbols", exp: "⑤は「20A 250V E」の<b>20A250V接地極付コンセント</b>。刃受の形はロです。" },
    { n: 36, cat: "diagram", lesson: "symbols", exp: "ルームエアコンの屋外ユニットは傍記 <b>O</b>（Outdoor）、屋内ユニットは I（Indoor）です。" },
    { n: 37, cat: "diagram", lesson: "branch", exp: "⑦は100Vの分岐回路の配線用遮断器。配線はVVF1.6なので、定格電流は<b>20A</b>までです。" },
    { n: 38, cat: "diagram", lesson: "inspection", exp: "⑧は200Vの回路ですが、単相3線式なので対地電圧は100V。絶縁抵抗の最小値は<b>0.1MΩ</b>です。" },
    { n: 39, cat: "diagram", lesson: "construction", exp: "白熱電球をコードで吊るすには、<b>断面積0.75mm²以上</b>の丸打ちゴムコードなどを使います（ハ）。ビニルコードやビニルキャブタイヤコードは熱に弱いので使えません。" },
    { n: 40, cat: "diagram", lesson: "fukusen", exp: "⑩の部分は、複線図を描くと<b>2本</b>です。" },
    { n: 41, cat: "diagram", lesson: "symbols", exp: "⑪の、丸にTの記号は<b>ベル変圧器</b>（チャイム用の変圧器）。写真ハが該当します。" },
    { n: 42, cat: "diagram", lesson: "construction", exp: "⑫は (PF36) の合成樹脂製可とう電線管の工事。PF管（イ）、呼び線挿入器（ハ）、合成樹脂管用カッタ（ニ）は使いますが、灰色の<b>硬質ポリ塩化ビニル電線管どうしをつなぐカップリング</b>（ロ）はPF管には使いません。" },
    { n: 43, cat: "diagram", lesson: "symbols", exp: "⑬は傍記Pの蛍光灯なので<b>プルスイッチ付</b>。ひもの付いたニが該当します。" },
    { n: 44, cat: "diagram", lesson: "inspection", exp: "コンセントの電圧は<b>回路計</b>で、極性（どちらが接地側か）は<b>検電器</b>で確かめます（ロ）。" },
    { n: 45, cat: "diagram", lesson: "symbols", exp: "⑮はルームエアコン用（200V）の配線用遮断器。200V回路なので、2極とも過電流をはかる<b>2P2E</b>のハです。" },
    { n: 46, cat: "diagram", lesson: "sleeve", exp: "⑯のボックスの複線図を描くと、1.6mm×2本の接続が2か所（刻印○）、3〜4本の接続が2か所（刻印小）。<b>小スリーブ4個（○2・小2）</b>のロです。" },
    { n: 47, cat: "diagram", lesson: "sleeve", exp: "⑰のボックスの複線図を描いて本数を数えると、<b>小スリーブ1個・中スリーブ2個</b>（ハ）になります。" },
    { n: 48, cat: "diagram", lesson: "sleeve", exp: "⑱のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用1個・4本用2個</b>（ロ）になります。差込口の数で種類を見分けます（2本用は2つ、3本用は3つ、4本用は4つ、5本用は5つ）。" },
    { n: 49, cat: "diagram", lesson: "symbols", exp: "<b>ニ</b>は、接地極の穴がなく接地用の端子だけが付いた<b>接地端子付コンセント</b>（傍記ET）。この配線図では使われていません。" },
    { n: 50, cat: "diagram", lesson: "symbols", exp: "ハは、表示灯を内蔵した<b>3路スイッチ</b>（接点の図の○が表示灯）。この配線図にはないので使われていません。" }
  ]
};
