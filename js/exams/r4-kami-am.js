/*
 * 令和4年度 第二種電気工事士 上期 筆記試験【午前】（令和4年5月29日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20220529_co_second_q01.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20220529_co_second_a01.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r4-kami-am"] = {
  id: "r4-kami-am",
  title: "令和4年度 上期（午前）",
  date: "2022-05-29",
  source: "出典：令和4年度上期第二種電気工事士筆記試験【午前】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r4-kami-am/",
  diagram: "assets/exams/r4-kami-am/haisenzu.png",
  answers: "イイハニハニロイロニイロハニニイニイハハニハイハハロイイロロロニニハイニハロニロニニロロハハニロイニ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "8Ωに1A流れるので、左の並列部分の電圧は8V。上の4Ω＋4Ω＝8Ωにも1A、下の4Ωには2A流れ、合計4A。右の4Ωにも4A流れるので、電圧計は 4×4＝<b>16V</b>。" },
    { n: 2, cat: "calc", lesson: "ampacity", exp: "電線は、電流が流れると熱が出ます。周りの温度が上がると、その熱が逃げにくくなります。だから安全に流せる電流（許容電流）は<b>小さくなります</b>。「大きくなる」としたイが誤り。" },
    { n: 3, cat: "calc", lesson: "power", exp: "電力は 100×5＝500W。1時間30分＝5400秒なので、熱量は 500×5400＝2700000J＝<b>2700kJ</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "インピーダンスは √(8²＋6²)＝10Ω。電流は 100÷10＝10A。抵抗8Ωの電圧は 10×8＝<b>80V</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Δ結線。1相のインピーダンスは √(6²＋8²)＝10Ωで、200Vがかかるので電流は20A。電力を使うのは抵抗だけなので 3×20²×6＝7200W＝<b>7.2kW</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "三相3線式の電力損失は、電線3本分の I²r を足したものです。1本分は 10²×0.15＝15W。3本分で 3×15＝<b>45W</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "中性線が切れると、10Ωと50Ωが直列になって200Vがかかります。電流は 200÷60≒3.33A。a−b 間（10Ω）の電圧は 3.33×10≒<b>33V</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "直径2.0mmの許容電流は35A。管に4本なので 35×0.63＝22.05→<b>22A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "電動機の電流の合計は 12×5×0.8＝48A。50A以下なので<b>1.25倍</b>して 48×1.25＝<b>60A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "30Aの配線用遮断器の回路は、電線<b>2.6mm（5.5mm²）以上</b>、コンセントは<b>20A以上30A以下</b>。5.5mm²と20Aの2口コンセントのニが適切です。" },
    { n: 11, cat: "material", lesson: "construction", exp: "直接埋設式の地中配線に使えるのは<b>ケーブル</b>。CV（600V架橋ポリエチレン絶縁ビニルシースケーブル）のイです。" },
    { n: 12, cat: "material", lesson: "construction", exp: "EM-EEF（エコケーブル）の絶縁物の最高許容温度は<b>75℃</b>です。" },
    { n: 13, cat: "material", lesson: "construction", exp: "<b>金属管工事とクリックボール</b>の組合せが適切（リーマを付けて切り口を面取りする）。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "誘導電動機の回転速度は周波数に比例します。50Hzから60Hzにすると<b>回転速度が増加</b>します。" },
    { n: 15, cat: "machine", lesson: "construction", exp: "蛍光灯は白熱電灯より<b>発光効率が高い</b>（同じ明るさなら電力が少ない）。力率は悪く、雑音は多く、寿命は長いです。" },
    { n: 16, cat: "material", lesson: "construction", exp: "写真は<b>PF管用のサドル</b>。PF管を支持するのに使います。" },
    { n: 17, cat: "material", lesson: "ac-pf", exp: "写真は<b>低圧進相コンデンサ</b>。電動機などと並列につないで力率を改善します。" },
    { n: 18, cat: "material", lesson: "inspection", exp: "写真は<b>接地抵抗計</b>。接地抵抗の測定に使います。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "電線どうしは、<b>指でねじっただけではだめ</b>。リングスリーブや差込形コネクタなどの接続器具を使います。ハが不適切です。" },
    { n: 20, cat: "work", lesson: "construction", exp: "簡易接触防護措置の最小の高さは、<b>屋内で床から1.8m、屋外で地表から2m</b>です（ハ）。" },
    { n: 21, cat: "work", lesson: "diagram-howto", exp: "傍記の（F2 17）は<b>2種金属製可とう電線管</b>。露出配線（点線）なので、ニが正しい組合せです。E19はねじなし電線管、PF16は合成樹脂製可とう電線管、(16)は薄鋼電線管です。" },
    { n: 22, cat: "work", lesson: "grounding", exp: "<b>水気のある場所</b>では、漏電遮断器を付けてもD種接地工事を省略できません。ハが不適切です。" },
    { n: 23, cat: "work", lesson: "construction", exp: "合成樹脂管の支持点間は<b>1.5m以下</b>。2mとしたイが不適切です。" },
    { n: 24, cat: "inspect", lesson: "single-3wire", exp: "白が中性線（接地されている）なので、白と大地間は<b>0V</b>、黒と大地間・赤と大地間は<b>100V</b>、赤と黒の間は<b>200V</b>。合っているのはハです。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "単相3線式100/200Vは対地電圧が100Vなので、電路と大地間・電線相互間とも<b>0.1MΩ以上</b>です（ハ）。" },
    { n: 26, cat: "inspect", lesson: "grounding", exp: "対地電圧200Vの電路の絶縁抵抗は<b>0.2MΩ以上</b>。漏電遮断器が0.5秒を超えるので、D種接地工事の接地抵抗は<b>100Ω以下</b>。両方を満たすのはロ（0.3MΩ・60Ω）です。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "U字形の記号は<b>永久磁石可動コイル形</b>（直流用）、⊥の記号は<b>目盛板を鉛直に立てて</b>使う意味です（イ）。" },
    { n: 28, cat: "law", lesson: "law", exp: "<b>配電盤を造営材に取り付ける</b>作業も、<b>電線管に電線を収める</b>作業も、電気工事士でなければできません（イ）。" },
    { n: 29, cat: "law", lesson: "law", exp: "丸形の(PS)Eは<b>特定電気用品以外の電気用品</b>の表示。ひし形の〈PS〉Eを「特定電気用品以外」としたロが誤りです。" },
    { n: 30, cat: "law", lesson: "law", exp: "<b>小出力発電設備</b>を同じ構内に施設しても、一般用電気工作物のままです。「ならない」としたロが誤り。" },
    { n: 31, cat: "diagram", lesson: "fukusen", exp: "①の部分は、複線図を描くと<b>4本</b>必要です。" },
    { n: 32, cat: "diagram", lesson: "trunk", exp: "工場と倉庫の間の電路の長さが12mで<b>15m以下</b>なので、倉庫の引込口開閉器は省略できます（ニ）。" },
    { n: 33, cat: "diagram", lesson: "diagram-howto", exp: "③の (FEP) は<b>波付硬質合成樹脂管</b>です。" },
    { n: 34, cat: "diagram", lesson: "symbols", exp: "④の、黒丸に傍記Bの記号は<b>電磁開閉器用押しボタン</b>です。" },
    { n: 35, cat: "diagram", lesson: "construction", exp: "引込線取付点の高さは原則4m以上ですが、道路を横断せず、技術上やむを得ず交通に支障がないときは<b>2.5m以上</b>でよいです。" },
    { n: 36, cat: "diagram", lesson: "branch", exp: "⑥は<b>単相200V回路</b>。2本とも電圧がかかるので、両方の極に過電流素子が必要です。<b>2極1素子の配線用遮断器</b>（ニ）は使えません。" },
    { n: 37, cat: "diagram", lesson: "grounding", exp: "⑦は三相200Vの電動機の接地なので<b>D種接地工事</b>。回路に漏電遮断器があるので接地抵抗は<b>500Ω以下</b>、接地線は<b>1.6mm以上</b>（ハ）。" },
    { n: 38, cat: "diagram", lesson: "inspection", exp: "⑧は三相200V（対地電圧200V）の電動機の回路。絶縁抵抗の最小値は<b>0.2MΩ</b>です。" },
    { n: 39, cat: "diagram", lesson: "symbols", exp: "モータブレーカ（電動機保護兼用の配線用遮断器）の図記号は、<b>四角にBを書き、まん中に縦線を入れたもの</b>（ニ）です。Mに縦線（ハ）とまちがえないようにしましょう。" },
    { n: 40, cat: "diagram", lesson: "symbols", exp: "⑩は「3P 30A 250V E」なので<b>三相用の接地極付コンセント</b>。刃受が3つと接地極の形のロです。" },
    { n: 41, cat: "diagram", lesson: "sleeve", exp: "⑪のボックスは CV5.5−3C のケーブルが3本集まる場所。5.5mm²を3本ずつ3か所で接続するので、断面積の合計が14mm²を超え<b>大スリーブ3個</b>（ニ）になります。" },
    { n: 42, cat: "diagram", lesson: "sleeve", exp: "⑫のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用3個・4本用1個</b>（ニ）になります。差込口の数で種類を見分けます（2本用は2つ、3本用は3つ、4本用は4つ、5本用は5つ）。" },
    { n: 43, cat: "diagram", lesson: "construction", exp: "⑬は壁に埋め込むスイッチ。<b>ロ</b>の露出形のボックスは使いません。" },
    { n: 44, cat: "diagram", lesson: "fukusen", exp: "⑭は3路スイッチの間の配線なので<b>3本</b>必要。<b>3心のVVFケーブル</b>（ロ）です。" },
    { n: 45, cat: "diagram", lesson: "sleeve", exp: "⑮のボックスの複線図を描くと、1.6mm×2本の接続が2か所（刻印○）、1.6mm×3本の接続が1か所（刻印小）。<b>小スリーブ3個（○2・小1）</b>のハです。" },
    { n: 46, cat: "diagram", lesson: "fukusen", exp: "⑯はスイッチとコンセントを1つの取付枠に付けた部分。電源の黒をスイッチとコンセントに、白をコンセントに、スイッチから電灯へ赤をつないだ<b>ハ</b>が正しい結線です。" },
    { n: 47, cat: "diagram", lesson: "construction", exp: "⑰は (E31) なので<b>ねじなし電線管</b>。管どうしをつなぐのは<b>ねじなしカップリング</b>（ニ）です。" },
    { n: 48, cat: "diagram", lesson: "construction", exp: "⑱のボックスでは IV14 の太い電線をつなぐので、太い電線用の<b>手動油圧式圧着器</b>（ニ）やケーブルカッタ（イ）、電工ナイフ（ハ）を使います。<b>ロ</b>の小形の圧着工具では、この太さの電線の接続はできません。" },
    { n: 49, cat: "diagram", lesson: "symbols", exp: "⑲の記号は<b>電流計付箱開閉器</b>。写真イが該当します。" },
    { n: 50, cat: "diagram", lesson: "symbols", exp: "<b>ニ</b>は、接地極の穴がなく接地用の端子だけが付いた<b>接地端子付コンセント</b>（傍記ET）。この配線図では使われていません。" }
  ]
};
