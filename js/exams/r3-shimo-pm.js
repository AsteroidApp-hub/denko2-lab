/*
 * 令和3年度 第二種電気工事士 下期 筆記試験【午後】（令和3年10月24日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/220211024_co_second_q02.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/220211024_co_second_a02.pdf
 *   （試験センターのURLの日付部分が「220211024」となっている）
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 * 問題PDFは全体が画像（文字情報なし）のため、問題画像は表の横線で切り出した。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r3-shimo-pm"] = {
  id: "r3-shimo-pm",
  title: "令和3年度 下期（午後）",
  date: "2021-10-24",
  source: "出典：令和3年度下期第二種電気工事士筆記試験【午後】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r3-shimo-pm/",
  diagram: "assets/exams/r3-shimo-pm/haisenzu.png",
  answers: "ロロニニロニハロニイイロロイニイニニハイハハロロハニハニハハロハハロハニニロイイニハイニハハロイロイ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "8Ωに2A流れるので、左の並列部分の電圧は16V。上の4Ω＋4Ω＝8Ωにも2A、下の4Ωには4A流れ、合計8A。右の4Ωにも8A流れるので、電圧計は 8×4＝<b>32V</b>。" },
    { n: 2, cat: "calc", lesson: "wire-resistance", exp: "R＝ρL÷A、A＝πD²/4×10⁻⁶［m²］。だから <b>R＝4ρL/(πD²)×10⁶</b>。" },
    { n: 3, cat: "calc", lesson: "power", exp: "1時間30分＝5400秒。熱量は 500×5400＝2700000J＝<b>2700kJ</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "単相の電力は P＝VI×力率。これを電流の式に直すと I＝P÷(V×力率)。2.0kW＝2000Wなので 2000÷(200×0.8)＝<b>12.5A</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Y結線。1相の抵抗にかかる電圧は 200÷√3≒115.6V。電流は 115.6÷10≒<b>11.6A</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "電流は a−b が15A、b−c が10A。往復の電圧降下は 2×0.1×15＝3V、2×0.1×10＝2V で合計5V。aa′間は 100＋5＝<b>105V</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "上下の電流が同じなので中性線には流れません。外側の2本で 2×10²×0.2＝<b>40W</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "断面積3.5mm²の許容電流は37A。37×0.70＝25.9→<b>26A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "電動機の合計 IM＝20A、電熱器 IH＝5A。IM が大きく50A以下なので IW＝20×1.25＋5＝<b>30A</b>。過電流遮断器は 3IM＋IH＝65A と 2.5IW＝75A の小さいほうで <b>IB＝65A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "30Aの配線用遮断器の回路は、電線<b>2.6mm（5.5mm²）以上</b>、コンセントは<b>20A以上30A以下</b>。5.5mm²と20Aの2口コンセントのイが適切です。" },
    { n: 11, cat: "material", lesson: "construction", exp: "絶縁ブッシングは、金属管の端に付けて<b>電線の被覆を傷つけない</b>ために使います。" },
    { n: 12, cat: "material", lesson: "construction", exp: "直接埋設式の地中配線に使えるのは<b>ケーブル</b>。CV（600V架橋ポリエチレン絶縁ビニルシースケーブル）のロです。" },
    { n: 13, cat: "material", lesson: "construction", exp: "金属管の切断には<b>金切りのこ</b>、切り口の仕上げに<b>やすり</b>、曲げには<b>パイプベンダ</b>を使います（ロ）。トーチランプは合成樹脂管を曲げる道具です。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "スターデルタ始動をするのは<b>三相かご形誘導電動機</b>です。" },
    { n: 15, cat: "machine", lesson: "grounding", exp: "高感度形漏電遮断器の定格感度電流は<b>30mA以下</b>。1000mA以下としたニが誤り。" },
    { n: 16, cat: "material", lesson: "construction", exp: "写真は<b>PF管用のカップリング</b>。合成樹脂製可とう電線管どうしをつなぐのに使います。" },
    { n: 17, cat: "material", lesson: "construction", exp: "写真は蛍光灯の<b>安定器</b>。放電を安定させるために使います。" },
    { n: 18, cat: "material", lesson: "construction", exp: "写真は<b>張線器</b>。架空線のたるみを調整するのに使います。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "ビニルテープは、半幅以上重ねて<b>2回（4層）以上</b>巻きます。1回しか巻かなかったハが不適切です（黒色粘着性ポリエチレン絶縁テープは厚いので1回でよい）。" },
    { n: 20, cat: "work", lesson: "construction", exp: "屋側配線（建物の外側）には<b>金属線ぴ工事は使えません</b>。イが不適切です。" },
    { n: 21, cat: "work", lesson: "grounding", exp: "<b>簡易接触防護措置をしていないライティングダクト</b>の電路には、漏電遮断器を省略できません（ハ）。" },
    { n: 22, cat: "work", lesson: "grounding", exp: "<b>水気のある場所</b>では、漏電遮断器を付けてもD種接地工事を省略できません。ハが不適切です。" },
    { n: 23, cat: "work", lesson: "construction", exp: "合成樹脂管の支持点間は<b>1.5m以下</b>です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "<b>検電器</b>は電路の充電の有無を確かめる道具です（ロ）。電力量は電力量計、相順は検相器、絶縁抵抗は絶縁抵抗計ではかります。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "絶縁抵抗計の出力電圧は<b>直流</b>です。「交流」としたハが誤り。" },
    { n: 26, cat: "inspect", lesson: "grounding", exp: "対地電圧200Vの電路の絶縁抵抗は<b>0.2MΩ以上</b>。動作時間0.1秒の漏電遮断器があるので、D種接地工事は<b>500Ω以下</b>でよい。両方を満たすのはニ（0.4MΩ・300Ω）です。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "ディジタル計器は<b>入力抵抗が高い</b>ので、はかる回路に影響を与えにくいです。逆に書いたハが誤り。" },
    { n: 28, cat: "law", lesson: "law", exp: "<b>自家用電気工作物（500kW未満）の低圧部分</b>の電線の接続は、第一種電気工事士か認定電気工事従事者の仕事。第二種ではできません（ニ）。" },
    { n: 29, cat: "law", lesson: "law", exp: "丸形の(PS)Eは<b>特定電気用品以外の電気用品</b>の表示。「輸入した特定電気用品」としたハが誤りです。" },
    { n: 30, cat: "law", lesson: "law", exp: "低圧は<b>直流750V以下、交流600V以下</b>です（ハ）。" },
    { n: 31, cat: "diagram", lesson: "fukusen", exp: "①の部分は、複線図を描くと<b>4本</b>必要です。" },
    { n: 32, cat: "diagram", lesson: "trunk", exp: "工場と倉庫の間の電路の長さが<b>15m以下</b>なら、倉庫の引込口開閉器を省略できます。" },
    { n: 33, cat: "diagram", lesson: "symbols", exp: "③の、黒丸に傍記Bの記号は<b>電磁開閉器用押しボタン</b>です。" },
    { n: 34, cat: "diagram", lesson: "construction", exp: "④はトラフを使った地中配線。地中に使えるのは<b>ケーブル</b>なので、架橋ポリエチレン絶縁ビニルシースケーブル（CV）のロです。" },
    { n: 35, cat: "diagram", lesson: "symbols", exp: "⑤の屋外灯の傍記「N200」の N は<b>ナトリウム灯</b>（200Wのもの）です。" },
    { n: 36, cat: "diagram", lesson: "branch", exp: "⑥は<b>単相200V回路</b>。2本とも電圧がかかるので、両方の極に過電流素子が必要です。<b>2極1素子の配線用遮断器</b>（ニ）は使えません。" },
    { n: 37, cat: "diagram", lesson: "symbols", exp: "⑦の Wh は<b>電力量計</b>。電力量を測定します。" },
    { n: 38, cat: "diagram", lesson: "grounding", exp: "⑧は三相200Vの電動機の接地なので<b>D種接地工事</b>。漏電遮断器（0.1秒以内）があるので接地抵抗は<b>500Ω以下</b>、接地線は<b>1.6mm以上</b>（ロ）。" },
    { n: 39, cat: "diagram", lesson: "symbols", exp: "⑨は「3P 30A 250V E」なので<b>三相用の接地極付コンセント</b>。刃受が3つと接地極の形のイです。" },
    { n: 40, cat: "diagram", lesson: "symbols", exp: "モータブレーカの図記号は、<b>四角にBを書き、まん中に縦線を入れたもの</b>（イ）です。BEは過負荷保護付漏電遮断器、Sは開閉器です。" },
    { n: 41, cat: "diagram", lesson: "grounding", exp: "接地抵抗をはかるのは<b>接地抵抗計</b>。補助接地棒と3色のコードが付いたニです。イは絶縁抵抗計、ハは回路計です。" },
    { n: 42, cat: "diagram", lesson: "sleeve", exp: "⑫のボックスは CV5.5−3C のケーブルが3本集まる場所。5.5mm²を3本ずつ3か所で接続するので、断面積の合計が14mm²を超え<b>大スリーブ3個</b>（ハ）になります。" },
    { n: 43, cat: "diagram", lesson: "sleeve", exp: "⑬のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用3個・4本用1個</b>（イ）になります。差込口の数で種類を見分けます（2本用は2つ、3本用は3つ、4本用は4つ、5本用は5つ）。" },
    { n: 44, cat: "diagram", lesson: "construction", exp: "⑭は壁に埋め込むスイッチ。<b>ニ</b>の露出形のボックスは使いません。" },
    { n: 45, cat: "diagram", lesson: "symbols", exp: "⑮は傍記「ET」の<b>接地端子付コンセント</b>。写真ハが該当します。" },
    { n: 46, cat: "diagram", lesson: "fukusen", exp: "⑯は3路スイッチの間の配線なので<b>3本</b>必要。<b>3心のVVFケーブル</b>（ハ）です。" },
    { n: 47, cat: "diagram", lesson: "construction", exp: "⑰のトラフは、地中のケーブルを守る<b>ロ</b>の材料です。" },
    { n: 48, cat: "diagram", lesson: "ac-pf", exp: "⑱は電動機のそばの<b>低圧進相コンデンサ</b>。写真イが該当します。" },
    { n: 49, cat: "diagram", lesson: "construction", exp: "鉄骨に金属管を支持するのに使うのは<b>ロ</b>の材料（パイラック）です。" },
    { n: 50, cat: "diagram", lesson: "construction", exp: "⑳のボックスでは IV14 の太い電線をつなぐので、太い電線用の<b>手動油圧式圧着器</b>（ニ）やケーブルカッタ（ロ）、電工ナイフ（ハ）を使います。<b>イ</b>の小形の圧着工具では、この太さの電線の接続はできません。" }
  ]
};
