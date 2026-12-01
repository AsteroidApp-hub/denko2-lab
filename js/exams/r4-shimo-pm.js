/*
 * 令和4年度 第二種電気工事士 下期 筆記試験【午後】（令和4年10月30日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20221030_co_second_q02.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20221030_co_second_a02.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r4-shimo-pm"] = {
  id: "r4-shimo-pm",
  title: "令和4年度 下期（午後）",
  date: "2022-10-30",
  source: "出典：令和4年度下期第二種電気工事士筆記試験【午後】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r4-shimo-pm/",
  diagram: "assets/exams/r4-shimo-pm/haisenzu.png",
  answers: "イニロロロハハロロニイイハニロニロイハロロニイハロハニニニイハハハニイニロニニロロロロロハロロハニイ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "40Ωと60Ωの直列に200Vがかかるので、電流は 200÷100＝2A。40Ωで 2×40＝80V 下がります。a は電池のまん中（100V）、b は上から80V下がった点（120V）なので、差は <b>20V</b>。" },
    { n: 2, cat: "calc", lesson: "power", exp: "電力の式 P＝VI に、オームの法則 V＝IR を入れると P＝I²R。これを R について直すと R＝P÷I²。だから <b>R＝P/I²</b> が正しく、R＝P/I としたニが誤りです。" },
    { n: 3, cat: "calc", lesson: "power", exp: "熱量は 電力×時間。単位をそろえて計算すると<b>1920kJ</b>になります（1kW·h＝3600kJ）。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "R と X の直列回路のインピーダンスは √(R²＋X²)。力率は R÷インピーダンスなので、％では <b>100R/√(R²＋X²)</b>（ロ）。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Y結線。1相の抵抗にかかる電圧は 200÷√3≒115.6V。電流は 115.6÷10≒<b>11.6A</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "電圧降下は往復2本分。20A×（2本ぶんの抵抗）0.08Ω＝<b>1.6V</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "上下の電流のちがいが中性線に流れます。それぞれの電線で I²r を計算して足すと、電力損失は<b>80W</b>です。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "直径2.0mmの許容電流は35A。管に4本以上（4〜6本）なので 35×0.56＝19.6→<b>19A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "まず、分岐点から過電流遮断器までの長さを見ます。7mは3mを超え8m以下なので、分岐の電線の許容電流は幹線の過電流遮断器の35%以上が必要です。幹線の過電流遮断器は50Aなので 50×0.35＝<b>17.5A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "配線用遮断器の定格・電線の太さ・コンセントの定格の組合せがすべて合っているのは<b>ニ</b>。20A回路は2.0mm（1.6mmも可）で15A・20Aコンセント、30A回路は2.6mm以上で20A・30Aコンセントです。" },
    { n: 11, cat: "material", lesson: "construction", exp: "多数の金属管が集まる場所で、電線を引き入れやすくするために使うのは<b>プルボックス</b>です。" },
    { n: 12, cat: "material", lesson: "construction", exp: "ビニルコードは熱に弱いので、電熱器具の移動電線には使えません。熱を出さない<b>電気扇風機</b>には使えます。" },
    { n: 13, cat: "material", lesson: "construction", exp: "<b>金属管工事とクリックボール</b>の組合せが適切（リーマを付けて切り口を面取りする）。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "誘導電動機の回転速度は周波数に比例します。周波数を高くすると<b>回転速度が増加</b>します。" },
    { n: 15, cat: "machine", lesson: "branch", exp: "流れた電流は定格の2倍です。定格30Aを超え60A以下のヒューズは、2倍の電流なら<b>4分以内</b>に溶けなければなりません。" },
    { n: 16, cat: "material", lesson: "construction", exp: "表示の「EM」「EEF」から、<b>600Vポリエチレン絶縁耐燃性ポリエチレンシースケーブル平形</b>（エコケーブル）とわかります。" },
    { n: 17, cat: "material", lesson: "construction", exp: "写真は<b>人感センサ付きの照明スイッチ</b>（熱線式自動スイッチ）。人が近づくと自動で照明を点けます。" },
    { n: 18, cat: "material", lesson: "inspection", exp: "写真は<b>検相器</b>。三相回路の相順（電線の順番）を調べます。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "ビニルテープは、半幅以上重ねて<b>2回（4層）以上</b>巻きます。1回しか巻かなかったものが不適切です。" },
    { n: 20, cat: "work", lesson: "construction", exp: "<b>展開した湿気の多い場所</b>では、金属線ぴ工事（b）と金属ダクト工事（f）はできません。" },
    { n: 21, cat: "work", lesson: "fukusen", exp: "異時点滅（負荷が点いていないときにパイロットランプが点く）は、<b>パイロットランプをスイッチと並列</b>につなぎます。スイッチが切れているときだけランプに電圧がかかります（ロ）。" },
    { n: 22, cat: "work", lesson: "grounding", exp: "対地電圧200Vの機器でも、<b>定格感度電流30mA・動作時間0.1秒以下の漏電遮断器</b>を付けると、D種接地工事の接地抵抗は500Ω以下でよくなります。条件に合うのは<b>ニ</b>です。" },
    { n: 23, cat: "work", lesson: "ampacity", exp: "電流減少係数は、同じ管に入れる電線の本数で決まります。3本以下は0.70、4本は0.63、5〜6本は0.56、7〜15本は0.49。2本は「3本以下」なので<b>0.70</b>。2本で0.80としたものが不適切です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "<b>検相器</b>は三相の相順を調べる器具で、回転速度ははかれません。組合せが誤りです。" },
    { n: 25, cat: "inspect", lesson: "single-3wire", exp: "単相3線式で、負荷の電圧がかたよって一方が高くなったのは、<b>中性線が断線</b>して2つの負荷が直列になったからです。" },
    { n: 26, cat: "inspect", lesson: "grounding", exp: "対地電圧200Vの電路の絶縁抵抗は<b>0.2MΩ以上</b>。漏電遮断器がないので、D種接地工事の接地抵抗は<b>100Ω以下</b>。両方を満たすのはハです。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "単相3線式の漏れ電流は、<b>中性線をふくむ3本をまとめてはさんで</b>はかります（ニ）。行きと帰りの電流が打ち消し合い、漏れた分だけが表示されます。" },
    { n: 28, cat: "law", lesson: "law", exp: "<b>電線管とボックスを接続する</b>作業は、電気工事士でなければできません。" },
    { n: 29, cat: "law", lesson: "law", exp: "<b>漏電遮断器（定格電流100A以下）</b>は特定電気用品です。30Aの漏電遮断器が該当します。" },
    { n: 30, cat: "law", lesson: "law", exp: "出力の大きな太陽電池発電設備は<b>小出力発電設備ではない</b>ので、それを同じ構内に持つ設備は一般用電気工作物になりません。イが誤りです（小出力発電設備の範囲はくわしく覚えるより「小さいものだけ」と理解しておきましょう）。" },
    { n: 31, cat: "diagram", lesson: "symbols", exp: "ペンダントの図記号は<b>丸に横線（⊖）</b>のハです。CHはシャンデリヤ、CPはチェーンペンダント、CLはシーリングです。" },
    { n: 32, cat: "diagram", lesson: "symbols", exp: "②の黒いひし形（◆）は<b>ワイドハンドル形点滅器</b>です。" },
    { n: 33, cat: "diagram", lesson: "symbols", exp: "③は「20A E」の<b>20A接地極付コンセント</b>。差込口の形がこれに合うハです。" },
    { n: 34, cat: "diagram", lesson: "construction", exp: "④は電力量計から分電盤への引込みの部分で、<b>CVTケーブルによるケーブル工事</b>です。" },
    { n: 35, cat: "diagram", lesson: "inspection", exp: "⑤は単相3線式の回路なので対地電圧は100V。絶縁抵抗の最小値は<b>0.1MΩ</b>です。" },
    { n: 36, cat: "diagram", lesson: "grounding", exp: "⑥は300V以下の機器の接地なので<b>D種接地工事</b>。主幹に動作時間0.1秒以下の漏電遮断器があるので、接地抵抗は<b>500Ω以下</b>でよいです。" },
    { n: 37, cat: "diagram", lesson: "fukusen", exp: "⑦の部分は、複線図を描くと<b>3本</b>必要です。" },
    { n: 38, cat: "diagram", lesson: "diagram-howto", exp: "⑧の「PF22」は、<b>合成樹脂製可とう電線管で内径22mm</b>という意味です。" },
    { n: 39, cat: "diagram", lesson: "construction", exp: "⑨はチャイムなどの小勢力回路。使える電圧の最大値は<b>60V</b>です。" },
    { n: 40, cat: "diagram", lesson: "diagram-howto", exp: "配線の線が<b>破線</b>なのは<b>床隠ぺい配線</b>です（実線は天井隠ぺい、点線は露出）。" },
    { n: 41, cat: "diagram", lesson: "sleeve", exp: "⑪のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用2個・4本用1個・5本用1個</b>（ロ）になります。" },
    { n: 42, cat: "diagram", lesson: "sleeve", exp: "⑫のボックスの複線図を描いて太さと本数を数えると、<b>中スリーブ1個・小スリーブ3個</b>（刻印○2・小1）のロです。" },
    { n: 43, cat: "diagram", lesson: "fukusen", exp: "⑬の部分は、複線図を描くと2本。<b>2心のVVFケーブル</b>（ロ）です。" },
    { n: 44, cat: "diagram", lesson: "sleeve", exp: "⑭のボックスの複線図を描くと、<b>小スリーブ4個・中スリーブ1個</b>（ロ）になります。" },
    { n: 45, cat: "diagram", lesson: "fukusen", exp: "⑮はスイッチとコンセントを1つの取付枠に付けた部分。電源の黒をスイッチとコンセントに、白をコンセントに、スイッチから電灯へ赤をつないだ<b>ハ</b>が正しい結線です。" },
    { n: 46, cat: "diagram", lesson: "construction", exp: "この配線図の工事では<b>金属製のスイッチボックス</b>（ロ）は使いません。" },
    { n: 47, cat: "diagram", lesson: "construction", exp: "呼び線挿入器（イ）、ハンマ（ハ）、木工用ドリルビット（ニ）はこの工事で使いますが、<b>プリカナイフ</b>（ロ）は使いません。プリカナイフは2種金属製可とう電線管（プリカチューブ）を切る工具で、この配線図にはその工事がないからです。" },
    { n: 48, cat: "diagram", lesson: "symbols", exp: "ハは、表示灯がスイッチの接点と並列に入った<b>位置表示灯内蔵スイッチ</b>（傍記H）。この配線図にはないので使われていません。2極（イ）・4路（ロ）・3路（ニ）は使われています。" },
    { n: 49, cat: "diagram", lesson: "construction", exp: "<b>ニ</b>は灰色の硬質ポリ塩化ビニル電線管（VE管）用の材料で、この配線図の工事では使われていません。ライティングダクト（イ）、接地棒（ロ）、PF管用カップリング（ハ）は使われています。" },
    { n: 50, cat: "diagram", lesson: "symbols", exp: "<b>イ</b>のコンセントは、この配線図で1個使われています。" }
  ]
};
