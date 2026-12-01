/*
 * 令和2年度 第二種電気工事士 下期 筆記試験【午後】（令和2年10月4日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 * 問題PDFは全体が画像（文字情報なし）のため、問題画像は表の横線で切り出した。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r2-shimo-pm"] = {
  id: "r2-shimo-pm",
  title: "令和2年度 下期（午後）",
  date: "2020-10-04",
  source: "出典：令和2年度下期第二種電気工事士筆記試験【午後】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r2-shimo-pm/",
  diagram: "assets/exams/r2-shimo-pm/haisenzu.png",
  answers: "ロニイニハロハロロハロイニハニロイハイニハニイイハイイロロハロイハニロロハニニロイハイニイロハニニロ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "20Ωと30Ωの直列に200Vがかかるので、電流は 200÷50＝4A。30Ωの電圧は 4×30＝120V。a は電池のまん中（下から100V）、b は下から120V なので、差は <b>20V</b>。" },
    { n: 2, cat: "calc", lesson: "wire-resistance", exp: "A は B より直径が半分（断面積は1/4）なので抵抗は4倍、長さが2倍なので2倍。4×2＝<b>8倍</b>。" },
    { n: 3, cat: "calc", lesson: "power", exp: "電力は I²R＝10²×0.2＝20W。1時間＝3600秒なので 20×3600＝72000J＝<b>72kJ</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "力率は、抵抗の電圧÷電源の電圧。180÷204≒0.88 なので <b>88%</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Y結線で、1相の抵抗10Ωに15Aが流れるので、相電圧は 15×10＝150V。線間電圧は √3倍で 150×1.73≒<b>260V</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "電流は 1600÷100＝16A。電線の抵抗は往復24mで 5.0×24÷1000＝0.12Ω。電圧降下は 16×0.12≒<b>2V</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "上下の電流が同じなので中性線には流れません。外側の2本で 2×20²×0.1＝<b>80W</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "断面積3.5mm²の許容電流は37A。37×0.63≒23.3→<b>23A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "電動機の電流の合計は 12×5×0.8＝48A。50A以下なので<b>1.25倍</b>して 48×1.25＝<b>60A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "40Aの配線用遮断器、電線8mm²、<b>30Aコンセント</b>のハが適切。40A回路は8mm²以上の電線と30A〜40Aのコンセントです。" },
    { n: 11, cat: "material", lesson: "construction", exp: "多数の金属管が集まる場所で、電線を引き入れやすくするために使うのは<b>プルボックス</b>です。" },
    { n: 12, cat: "material", lesson: "construction", exp: "絶縁物の最高許容温度は <b>CV 90℃</b>、HIV 75℃、VVR・IV 60℃。いちばん高いのはCVです。" },
    { n: 13, cat: "material", lesson: "construction", exp: "ねじなし電線管（金属管）を曲げるには<b>パイプベンダ</b>を使います。トーチランプは合成樹脂管を曲げる道具です。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "同期速度は 120×周波数÷極数＝120×60÷4＝<b>1800</b>［min⁻¹］。" },
    { n: 15, cat: "machine", lesson: "grounding", exp: "零相変流器は、行きと帰りの電流の差を見て<b>地絡電流（漏れ電流）を検出</b>します。" },
    { n: 16, cat: "material", lesson: "construction", exp: "写真は<b>ノーマルベンド</b>。金属管を直角に曲げてつなぐのに使います。" },
    { n: 17, cat: "material", lesson: "ac-pf", exp: "写真は<b>低圧進相コンデンサ</b>（容量の単位μF）。回路の<b>力率を改善</b>します。" },
    { n: 18, cat: "material", lesson: "inspection", exp: "写真は<b>照度計</b>。明るさ（ルクス）をはかります。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "自己融着性絶縁テープは、半幅以上重ねて1回（2層）以上巻き、さらに<b>保護テープ</b>を巻きます。保護テープを巻いていないイが不適切です。" },
    { n: 20, cat: "work", lesson: "construction", exp: "<b>展開した乾燥した場所の金属ダクト工事</b>はできます（ニ）。点検できない隠ぺい場所では金属線ぴ・平形保護層はできず、湿気の多い場所ではライティングダクトはできません。" },
    { n: 21, cat: "work", lesson: "branch", exp: "対地電圧200Vの三相ルームエアコンには<b>専用の</b>配線用遮断器（と漏電遮断器）を付けます。他の負荷と共用にしたハが不適切です。" },
    { n: 22, cat: "work", lesson: "grounding", exp: "<b>水気のある場所</b>では、漏電遮断器を付けてもD種接地工事を省略できません。ニが不適切です。" },
    { n: 23, cat: "work", lesson: "construction", exp: "金属管に入れるときは、<b>1つの回路の電線を全部同じ管</b>に入れます（電磁的平衡）。三相の3本・単相の2本をそれぞれまとめたイが適切です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "電圧をはかるときは、想定される値の<b>直近上位のレンジ</b>を選びます（イ）。抵抗測定の出力は直流、アナログ式も電池が必要、回路計では絶縁抵抗ははかれません。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "単相3線式100/200Vは対地電圧が100Vなので、電路と大地間・電線相互間とも<b>0.1MΩ以上</b>です（ハ）。" },
    { n: 26, cat: "inspect", lesson: "inspection", exp: "被測定接地極を<b>端</b>にして、補助接地極2つを一直線上に<b>約10mずつ</b>離して打ちます（イ）。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "導通試験は、断線・未接続・接続のまちがいを見つける試験。<b>充電の有無の確認</b>は検電器の仕事なので、イが誤り。" },
    { n: 28, cat: "law", lesson: "law", exp: "一般用電気工作物の定義は<b>電気事業法</b>で定められています。「電気設備に関する技術基準を定める省令」としたロが誤り。" },
    { n: 29, cat: "law", lesson: "law", exp: "<b>配線用遮断器（定格電流100A以下）</b>は特定電気用品です（ロ）。" },
    { n: 30, cat: "law", lesson: "law", exp: "出題当時は、出力50kW未満の太陽電池発電設備は<b>小出力発電設備</b>だったので、ハが一般用電気工作物でした。<b>注意：</b>2023年の法改正で、出力10kW以上の太陽電池発電設備は小出力発電設備ではなくなった（10kW以上50kW未満は「小規模事業用電気工作物」）ため、今の法令では扱いが変わります。" },
    { n: 31, cat: "diagram", lesson: "symbols", exp: "①は「20A250V E」の<b>20A250V接地極付コンセント</b>。刃受の形はロです。" },
    { n: 32, cat: "diagram", lesson: "symbols", exp: "②の図記号の器具は<b>天井面</b>に取り付けます。" },
    { n: 33, cat: "diagram", lesson: "diagram-howto", exp: "③の配線は<b>破線</b>なので<b>床隠ぺい配線</b>です（実線は天井隠ぺい、点線は露出）。" },
    { n: 34, cat: "diagram", lesson: "diagram-howto", exp: "④の (FEP) は<b>波付硬質合成樹脂管</b>です。" },
    { n: 35, cat: "diagram", lesson: "symbols", exp: "⑤の「BE」は<b>漏電遮断器（過負荷保護付）</b>です。" },
    { n: 36, cat: "diagram", lesson: "inspection", exp: "⑥は三相200V（対地電圧200V）の動力回路。絶縁抵抗の最小値は<b>0.2MΩ</b>です。" },
    { n: 37, cat: "diagram", lesson: "symbols", exp: "⑦の黒い三角形（▲）は<b>リモコンリレー</b>です。" },
    { n: 38, cat: "diagram", lesson: "grounding", exp: "⑧は300V以下の機器の接地なので<b>D種接地工事</b>。接地線は<b>1.6mm以上</b>です。" },
    { n: 39, cat: "diagram", lesson: "symbols", exp: "⑨の「S」に「f40A」は<b>ヒューズ付の開閉器</b>。ヒューズは<b>過電流だけ</b>を遮断します。" },
    { n: 40, cat: "diagram", lesson: "construction", exp: "引込線取付点の高さは原則4m以上ですが、道路を横断せず、技術上やむを得ず交通に支障がないときは<b>2.5m以上</b>でよいです。" },
    { n: 41, cat: "diagram", lesson: "symbols", exp: "⑪の「LD」は<b>ライティングダクト</b>。写真イが該当します。" },
    { n: 42, cat: "diagram", lesson: "sleeve", exp: "⑫は CV5.5−3C が集まるボックス。5.5mm²を3本ずつつなぐので<b>大スリーブ</b>と、<b>リングスリーブ用圧着工具</b>（ハ）を使います。" },
    { n: 43, cat: "diagram", lesson: "symbols", exp: "⑬の「A(3A)」は<b>自動点滅器</b>。明るさで自動的に照明を入・切します（イ）。" },
    { n: 44, cat: "diagram", lesson: "symbols", exp: "⑭の、丸にTに傍記Rは<b>リモコントランス</b>。写真ニが該当します。" },
    { n: 45, cat: "diagram", lesson: "sleeve", exp: "⑮のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用1個・3本用2個</b>（イ）になります。差込口の数で種類を見分けます（2本用は2つ、3本用は3つ、4本用は4つ、5本用は5つ）。" },
    { n: 46, cat: "diagram", lesson: "fukusen", exp: "⑯の部分は、複線図を描くと<b>3本</b>必要。<b>3心のVVFケーブル</b>（ロ）です。" },
    { n: 47, cat: "diagram", lesson: "sleeve", exp: "⑰は2.0mmの電源が入るボックス。複線図を描くと、<b>小スリーブ2個（刻印○）・中スリーブ2個</b>（ハ）になります。" },
    { n: 48, cat: "diagram", lesson: "construction", exp: "<b>木工用ドリルビット</b>（ニ）は木の穴あけ用なので、金属製の分電盤の穴あけには使いません。" },
    { n: 49, cat: "diagram", lesson: "symbols", exp: "<b>ニ</b>は、差込口が2つの<b>接地極付コンセント</b>。この配線図では使われていません。" },
    { n: 50, cat: "diagram", lesson: "symbols", exp: "四角にバツの<b>プルボックス</b>は、配線図に<b>2個</b>あります（ロ）。" }
  ]
};
