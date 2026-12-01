/*
 * 令和5年度 第二種電気工事士 上期 学科試験【午後】（令和5年5月28日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20230528_co_second_q02.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20230528_co_second_a02.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r5-kami-pm"] = {
  id: "r5-kami-pm",
  title: "令和5年度 上期（午後）",
  date: "2023-05-28",
  source: "出典：令和5年度上期第二種電気工事士学科試験【午後】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r5-kami-pm/",
  diagram: "assets/exams/r5-kami-pm/haisenzu.png",
  answers: "ロニハロロニハロニニハイニロイイハロハイニニニイニロイイロロニニイロイニニロニイハハロハハハニロニロ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "左側は3Ωが3本並列で 3÷3＝1Ω、右側は3Ωが2本並列で 3÷2＝1.5Ω。この2つが直列なので 1＋1.5＝<b>2.5Ω</b>。" },
    { n: 2, cat: "calc", lesson: "wire-resistance", exp: "抵抗は長さに比例し、直径の2乗に反比例します。A は B より直径が半分（断面積は1/4）で長さが2倍なので、抵抗は 4×2＝<b>8倍</b>。" },
    { n: 3, cat: "calc", lesson: "power", exp: "1時間30分＝1.5時間。電力は 4.5kW·h÷1.5h＝3kW＝3000W。電圧は 3000÷15＝<b>200V</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "単相の消費電力は P＝VI×力率。電圧200V、電流15A、力率0.9を入れると 200×15×0.9＝2700W。1kW＝1000Wなので <b>2.7kW</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Y結線。1相の抵抗にかかる電圧は 200÷√3≒115.6V。電流は 115.6÷10≒<b>11.6A</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "電流は区間ごとに a−b が20A、b−c が10A、c−d が5A。電圧降下は 2×0.05×20＝2V、2×0.1×10＝2V、2×0.1×5＝1V で合計5V。aa′間は 100＋5＝<b>105V</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "中性線の電流が0なので、中性線では電圧が下がりません。電圧降下は外側の電線1本分だけで <b>rI</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "直径2.0mmの許容電流は35A。3心ケーブルなので電流減少係数0.70を掛けて 35×0.7＝24.5→<b>24A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "まず、分岐点から過電流遮断器までの長さを見ます。10mは8mを超えるので、分岐の電線の許容電流は幹線の過電流遮断器の55%以上が必要です。幹線の過電流遮断器は40Aなので 40×0.55＝<b>22A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "20Aの配線用遮断器、電線2.0mm、<b>20Aコンセント1個</b>のニが適切。イは30A回路に2.0mm、ロは20A回路に30Aコンセント、ハは30A回路に15Aコンセントで不適切です。" },
    { n: 11, cat: "material", lesson: "construction", exp: "<b>配線用遮断器を集めて取り付けるのは分電盤</b>。アウトレットボックスの使い方ではないので、ハが不適切です。" },
    { n: 12, cat: "material", lesson: "construction", exp: "ビニルコードは熱に弱いので、電熱器具（こたつ・こんろ・トースター）の移動電線には使えません。熱を出さない<b>電気扇風機</b>には使えます。" },
    { n: 13, cat: "material", lesson: "construction", exp: "<b>プリカナイフ</b>は2種金属製可とう電線管を切る工具。薄鋼電線管の切断には金切りのこやパイプカッタを使うので、ニが誤り。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "じか入れ始動の始動電流は、全負荷電流の<b>5〜8倍程度</b>と大きくなります。「2倍程度」としたロが誤り。" },
    { n: 15, cat: "machine", lesson: "construction", exp: "直管LEDランプは、<b>すべての蛍光灯器具にそのまま使えるわけではありません</b>（器具の種類によっては工事が必要）。イが誤り。" },
    { n: 16, cat: "material", lesson: "construction", exp: "写真は<b>PF管用のカップリング</b>。合成樹脂製可とう電線管どうしをつなぐのに使います。" },
    { n: 17, cat: "material", lesson: "construction", exp: "写真は<b>配線用遮断器（電動機保護兼用）</b>。電動機の過負荷や短絡のときに回路を切ります。" },
    { n: 18, cat: "material", lesson: "construction", exp: "写真はギザギザの刃が丸く並んだ<b>ホルソ</b>。電気ドリルに付けて、<b>鉄板（金属板）に丸い穴をあける</b>のに使います。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "1.6mm×4本は<b>小スリーブ・刻印小</b>。中スリーブとしたハが不適切です。" },
    { n: 20, cat: "work", lesson: "construction", exp: "<b>湿気の多い展開した場所</b>では、金属線ぴ工事（a）・金属ダクト工事（b）・ライティングダクト工事（c）はできません。点検できる隠ぺい場所で乾燥した場所（d・e・f）ではどれもできます。" },
    { n: 21, cat: "work", lesson: "single-3wire", exp: "2極1素子の配線用遮断器は、<b>素子のない極に中性線</b>（接地側）をつなぎます。素子のある極に中性線をつないだニが不適切です。" },
    { n: 22, cat: "work", lesson: "grounding", exp: "<b>水気のある場所</b>では、漏電遮断器を付けてもD種接地工事を省略できません。ニが不適切。イの絶縁変圧器（二次側非接地、3kV·A以下）の二次側の機器は省略できます。" },
    { n: 23, cat: "work", lesson: "construction", exp: "垂直に立ち上がった管の上端（A）には、雨が入らない<b>エントランスキャップ</b>を使います。A部分にターミナルキャップを使ったニが不適切です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "竣工検査は<b>点検 → 測定・試験 → 通電試験</b>の順。通電試験を先にしたイが誤りです。" },
    { n: 25, cat: "inspect", lesson: "single-3wire", exp: "単相3線式で機器Aに150Vがかかったのは、<b>中性線が断線</b>してAとBが直列になり、200Vが分かれてかかったからです。" },
    { n: 26, cat: "inspect", lesson: "inspection", exp: "接地抵抗計の出力は<b>交流</b>です（直流だと地面の中で電気分解が起きて正しくはかれないため）。ロが誤り。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "漏れ電流計は、わずかな漏れ電流（mA）をはかるので、ふつうのクランプ形電流計より<b>感度が高い</b>。「低い」としたイが誤り。" },
    { n: 28, cat: "law", lesson: "law", exp: "電気工事士法は、電気工事の作業に従事する者の資格と<b>義務</b>を定めています。「権利」としたイが誤り。" },
    { n: 29, cat: "law", lesson: "law", exp: "特定電気用品の表示は<b>ひし形の〈PS〉E</b>（または文字の<PS>E）。丸形の(PS)Eは特定電気用品以外の表示なので、ロが誤り。" },
    { n: 30, cat: "law", lesson: "law", exp: "低圧は<b>直流750V以下、交流600V以下</b>です。" },
    { n: 31, cat: "diagram", lesson: "symbols", exp: "①の□は<b>ジョイントボックス</b>です。" },
    { n: 32, cat: "diagram", lesson: "symbols", exp: "②の黒いひし形（◆）は<b>ワイドハンドル形点滅器</b>です。" },
    { n: 33, cat: "diagram", lesson: "construction", exp: "③は電力量計から分電盤への引込みの部分で、<b>CVTケーブルによるケーブル工事</b>です。" },
    { n: 34, cat: "diagram", lesson: "symbols", exp: "④は主幹の「BE 75AF 60A 30mA（欠相保護付）」。単相3線式なので<b>3極2素子の漏電遮断器（過負荷保護付・中性線欠相保護付）</b>です。" },
    { n: 35, cat: "diagram", lesson: "inspection", exp: "⑤はルームエアコンの200V回路ですが、単相3線式なので対地電圧は100V。絶縁抵抗の最小値は<b>0.1MΩ</b>です。" },
    { n: 36, cat: "diagram", lesson: "symbols", exp: "ペンダントの図記号は、<b>丸に横線</b>のニです。CLはシーリング、CHはシャンデリヤです。" },
    { n: 37, cat: "diagram", lesson: "grounding", exp: "⑦はルームエアコンの屋外ユニットの接地。<b>D種接地工事</b>で、主幹に動作時間0.1秒以下の漏電遮断器があるので<b>500Ω以下</b>でよいです。" },
    { n: 38, cat: "diagram", lesson: "fukusen", exp: "⑧の部分は、複線図を描くと<b>3本</b>必要です。" },
    { n: 39, cat: "diagram", lesson: "construction", exp: "⑨はチャイムなどの小勢力回路。使える電圧の最大値は<b>60V</b>です。" },
    { n: 40, cat: "diagram", lesson: "diagram-howto", exp: "⑩の (FEP) は<b>波付硬質合成樹脂管</b>です。" },
    { n: 41, cat: "diagram", lesson: "fukusen", exp: "⑪はスイッチとコンセントを1つの取付枠に付けた部分。電源の黒をスイッチとコンセントの両方に、白をコンセントにつないだ<b>ハ</b>が正しい結線です。" },
    { n: 42, cat: "diagram", lesson: "fukusen", exp: "⑫の部分は、複線図を描くと2本ずつ2系統の電線が必要。<b>2心のVVFケーブル2本</b>（ハ）です。" },
    { n: 43, cat: "diagram", lesson: "symbols", exp: "⑬は「20A250V E」なので<b>20A250V接地極付コンセント</b>（ロ）です。" },
    { n: 44, cat: "diagram", lesson: "sleeve", exp: "⑭は2.0mmの電源が入るボックス。複線図を描いて太さと本数を数えると、<b>小スリーブ1個・中スリーブ2個</b>（ハ）になります。" },
    { n: 45, cat: "diagram", lesson: "sleeve", exp: "⑮のボックスの複線図を描くと、すべての接続点が1.6mm×2本で4か所。<b>小スリーブ4個・刻印はすべて○</b>（ハ）です。" },
    { n: 46, cat: "diagram", lesson: "symbols", exp: "⑯はルームエアコン用（200V）の配線用遮断器。200V回路なので、2極とも過電流をはかる<b>2P2E</b>のハです。" },
    { n: 47, cat: "diagram", lesson: "sleeve", exp: "⑰のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用2個・4本用1個・5本用1個</b>（ニ）になります。差込口の数で種類を見分けます。" },
    { n: 48, cat: "diagram", lesson: "symbols", exp: "ロは、表示灯がスイッチの接点と並列に入った<b>位置表示灯内蔵スイッチ</b>（傍記H）。この配線図にはないので使われていません。" },
    { n: 49, cat: "diagram", lesson: "construction", exp: "<b>ニ</b>は灰色の硬質ポリ塩化ビニル電線管（VE管）用の材料で、この配線図の工事では使われていません。" },
    { n: 50, cat: "diagram", lesson: "construction", exp: "呼び線挿入器（イ）、ハンマ（ハ）、木工用ドリルビット（ニ）はこの工事で使いますが、<b>プリカナイフ</b>（ロ）は使いません。プリカナイフは2種金属製可とう電線管（プリカチューブ）を切る工具で、この配線図にはその工事がないからです。" }
  ]
};
