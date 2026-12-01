/*
 * 令和2年度 第二種電気工事士 下期 筆記試験【午前】（令和2年10月4日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20201004_co_second_q01.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20201004_co_second_a01.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 * 問題PDFは全体が画像（文字情報なし）のため、問題画像は表の横線で切り出した。
 * （令和2年度上期の筆記試験は新型コロナウイルス感染症の影響で中止）
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r2-shimo-am"] = {
  id: "r2-shimo-am",
  title: "令和2年度 下期（午前）",
  date: "2020-10-04",
  source: "出典：令和2年度下期第二種電気工事士筆記試験【午前】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r2-shimo-am/",
  diagram: "assets/exams/r2-shimo-am/haisenzu.png",
  answers: "ハイニロニハイハロニイロニハハニハロロハハロイニロハイニロロイロロイイニハハニロロニイハイハニイニロ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "右から順にまとめます。右の4Ωと4Ωの並列で2Ω、2Ωを足して4Ω。それと左の4Ωの並列で2Ω、最初の2Ωを足して全体は4Ω。電流は 16÷4＝<b>4A</b>。" },
    { n: 2, cat: "calc", lesson: "wire-resistance", exp: "A は B より直径が半分（断面積は1/4）なので抵抗は4倍、長さが半分なので1/2倍。4×1/2＝<b>2倍</b>。" },
    { n: 3, cat: "calc", lesson: "power", exp: "電力は I²R＝15²×0.2＝45W。1時間＝3600秒なので 45×3600＝162000J＝<b>162kJ</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "R と X の直列回路のインピーダンスは √(R²＋X²)。力率は R÷インピーダンスなので、％では <b>100R/√(R²＋X²)</b>（ロ）。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "三相の電力は √3VI×力率。W［kW·h］＝√3VI×力率×t÷1000 なので、力率［%］＝<b>W/(√3VIt)×10⁵</b>（ニ）。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "電力損失は、電線1本ごとに I²r です。三相3線式は電線が3本あるので、3本分を足します。だから <b>3I²r</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "上下の電流が同じなので中性線には流れません。外側の2本で 2×15²×0.1＝<b>45W</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "断面積5.5mm²の許容電流は49A。49×0.63≒30.9→<b>31A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "電動機の合計 IM＝80A、電熱器 IH＝15A。IM が大きく50Aを超えるので<b>1.1倍</b>。80×1.1＋15＝<b>103A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "50Aの配線用遮断器、電線14mm²、<b>50Aコンセント</b>のニが適切。20A回路に30Aコンセント、30A回路に2.0mmや15Aコンセントは不適切です。" },
    { n: 11, cat: "material", lesson: "construction", exp: "直接埋設式の地中配線に使えるのは<b>ケーブル</b>。CV（600V架橋ポリエチレン絶縁ビニルシースケーブル）のイです。" },
    { n: 12, cat: "material", lesson: "construction", exp: "1.25mm²のゴムコードの許容電流は12A。100Vなら 1200W まで使えるので、それ以下でいちばん大きい<b>1000Wのオーブントースター</b>です。" },
    { n: 13, cat: "material", lesson: "construction", exp: "<b>プリカナイフ</b>は2種金属製可とう電線管を切る工具。薄鋼電線管の切断には金切りのこやパイプカッタを使うので、ニが誤り。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "回転速度は周波数に比例。60Hzから50Hzに変わると<b>回転速度は減少</b>します。「増加する」としたハが誤り。" },
    { n: 15, cat: "machine", lesson: "branch", exp: "37.5Aは、定格30Aの 37.5÷30＝1.25倍。定格30A以下の配線用遮断器は、1.25倍の電流なら<b>60分以内</b>に動作しなければなりません。" },
    { n: 16, cat: "material", lesson: "construction", exp: "写真は金属製で幅25mmの<b>1種金属製線ぴ</b>。<b>金属線ぴ工事</b>に使います。" },
    { n: 17, cat: "material", lesson: "construction", exp: "○で囲まれた部分は<b>電磁接触器</b>。下の部分は熱動継電器で、合わせて電磁開閉器になります。" },
    { n: 18, cat: "material", lesson: "construction", exp: "写真は<b>ホルソ</b>。鉄板（金属板）の穴あけに使います。" },
    { n: 19, cat: "work", lesson: "construction", exp: "湿気の多い場所や水気のある場所では<b>金属線ぴ工事はできません</b>。ロが不適切です。" },
    { n: 20, cat: "work", lesson: "grounding", exp: "2種金属製線ぴの中で<b>電線を分岐する</b>場合は、D種接地工事を省略できません。ハが不適切です。" },
    { n: 21, cat: "work", lesson: "branch", exp: "住宅で対地電圧200Vの三相ルームエアコンを使えるのは<b>定格消費電力2kW以上</b>の機器だけ。<b>専用の配線用遮断器と漏電遮断器</b>を付け、<b>コンセントを使わず直接接続</b>したハが適切です。" },
    { n: 22, cat: "work", lesson: "grounding", exp: "金属管のD種接地工事を省略できるのは、管の長さが<b>4m以下</b>か、<b>対地電圧150V以下</b>で8m以下（乾燥した場所）のとき。三相200Vで5mのロは省略できません。" },
    { n: 23, cat: "work", lesson: "construction", exp: "合成樹脂管の支持点間は<b>1.5m以下</b>。2mとしたイが不適切です。" },
    { n: 24, cat: "inspect", lesson: "single-3wire", exp: "白が中性線（接地されている）なので、白と大地間は<b>0V</b>、黒と大地間は<b>100V</b>、赤と黒の間は<b>200V</b>。合っているのはニです。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "三相200V（対地電圧200V）の回路は<b>0.2MΩ以上</b>が必要。0.18MΩのロが適合しません。" },
    { n: 26, cat: "inspect", lesson: "grounding", exp: "漏電遮断器（0.1秒）があるので、D種接地工事は<b>500Ω以下</b>。接地線は<b>1.6mm以上</b>。両方を満たすのはハ（300Ω・1.6mm）です。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "U字形の記号は<b>永久磁石可動コイル形</b>（直流用）、┌┐の記号は<b>目盛板を水平に置いて</b>使う意味です（イ）。" },
    { n: 28, cat: "law", lesson: "law", exp: "電気工事士法の目的は、<b>電気工事の欠陥による災害発生の防止</b>に寄与することです。" },
    { n: 29, cat: "law", lesson: "law", exp: "<b>漏電遮断器（A）</b>と、<b>導体の太さ100mm²以下のケーブル（C）</b>は特定電気用品です（ロ）。換気扇と電線管は特定電気用品以外です。" },
    { n: 30, cat: "law", lesson: "law", exp: "低圧で受電するものは、<b>小出力発電設備</b>を同じ構内に施設しても一般用電気工作物です（ロ）。" },
    { n: 31, cat: "diagram", lesson: "symbols", exp: "①の「CL」は<b>シーリング（天井直付）</b>です。" },
    { n: 32, cat: "diagram", lesson: "fukusen", exp: "②の部分は、複線図を描くと<b>3本</b>必要です。" },
    { n: 33, cat: "diagram", lesson: "construction", exp: "小勢力回路の電線（軟銅線）は、直径<b>0.8mm以上</b>のものを使います。" },
    { n: 34, cat: "diagram", lesson: "symbols", exp: "ルームエアコンの屋外ユニットは傍記 <b>O</b>（Outdoor）、屋内ユニットは I（Indoor）です。" },
    { n: 35, cat: "diagram", lesson: "inspection", exp: "⑤はルームエアコンの200V回路ですが、単相3線式なので対地電圧は100V。絶縁抵抗の最小値は<b>0.1MΩ</b>です。" },
    { n: 36, cat: "diagram", lesson: "grounding", exp: "⑥は分電盤の接地。300V以下なので<b>D種接地工事</b>で、主幹に動作時間0.1秒以下の漏電遮断器があるので<b>500Ω以下</b>でよいです。" },
    { n: 37, cat: "diagram", lesson: "construction", exp: "⑦は (FEP) の管を使った地中配線。地中には<b>ケーブル</b>を使うので、架橋ポリエチレン絶縁ビニルシースケーブル（CV）のハです。" },
    { n: 38, cat: "diagram", lesson: "trunk", exp: "住宅と車庫の間の電路の長さが<b>15m以下</b>なら、車庫の引込口開閉器を省略できます。" },
    { n: 39, cat: "diagram", lesson: "diagram-howto", exp: "⑨の (PF22) は<b>合成樹脂製可とう電線管</b>（内径22mm）です。" },
    { n: 40, cat: "diagram", lesson: "construction", exp: "⑩は電力量計から分電盤への引込みの部分で、<b>VVRケーブルによるケーブル工事</b>です。" },
    { n: 41, cat: "diagram", lesson: "fukusen", exp: "⑪は3路スイッチの間の配線なので<b>3本</b>必要。<b>3心のVVFケーブル</b>（ロ）です。" },
    { n: 42, cat: "diagram", lesson: "sleeve", exp: "⑫は2.0mmの電源が入るボックス。複線図を描いて太さと本数を数えると、<b>中スリーブ1個・小スリーブ2個（刻印小1・○1）</b>（ニ）になります。" },
    { n: 43, cat: "diagram", lesson: "sleeve", exp: "⑬のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用2個・3本用2個・4本用1個</b>（イ）になります。差込口の数で種類を見分けます（2本用は2つ、3本用は3つ、4本用は4つ、5本用は5つ）。" },
    { n: 44, cat: "diagram", lesson: "symbols", exp: "⑭は傍記「3」の<b>3路スイッチ</b>。接点が0・1・3の写真ハが該当します。" },
    { n: 45, cat: "diagram", lesson: "symbols", exp: "⑮の、丸に横線の記号は<b>ペンダント</b>。写真イが該当します。" },
    { n: 46, cat: "diagram", lesson: "symbols", exp: "⑯は主幹の「BE 3P 50A 30mA」。単相3線式の<b>3極の漏電遮断器（過負荷保護付）</b>で、テストボタンの付いたハです。" },
    { n: 47, cat: "diagram", lesson: "construction", exp: "⑰の車庫は (E19) のねじなし電線管の工事。<b>ニ</b>は合成樹脂管用の工具なので使いません。" },
    { n: 48, cat: "diagram", lesson: "sleeve", exp: "⑱のボックスの複線図を描いて太さと本数を数えると、<b>小スリーブ2個・中スリーブ2個</b>（イ）になります。" },
    { n: 49, cat: "diagram", lesson: "symbols", exp: "<b>ニ</b>は、差込口が2つの<b>接地極付コンセント</b>。この配線図では使われていません。" },
    { n: 50, cat: "diagram", lesson: "construction", exp: "<b>ロ</b>の組合せは、この配線図の施工で使うものとしてまちがっています。" }
  ]
};
