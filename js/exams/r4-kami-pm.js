/*
 * 令和4年度 第二種電気工事士 上期 筆記試験【午後】（令和4年5月29日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20220529_co_second_q02.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20220529_co_second_a02.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r4-kami-pm"] = {
  id: "r4-kami-pm",
  title: "令和4年度 上期（午後）",
  date: "2022-05-29",
  source: "出典：令和4年度上期第二種電気工事士筆記試験【午後】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r4-kami-pm/",
  diagram: "assets/exams/r4-kami-pm/haisenzu.png",
  answers: "ハイイロハイハロハニニハニロイハロイハハニハロニハハニイニロニロニニニニロハハイイニハロロニハハロロ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "スイッチSを閉じると、Sと並列の30Ωには電流が流れなくなります。残りは30Ωと30Ω（a−b間）の直列なので、100Vが半分ずつかかり <b>50V</b>。右上の30Ωは、a−b間に何もつながっていないので電流が流れず、電圧も下がりません。" },
    { n: 2, cat: "calc", lesson: "wire-resistance", exp: "R＝ρL÷A、A＝πD²/4×10⁻⁶［m²］。だから <b>R＝4ρL/(πD²)×10⁶</b>。" },
    { n: 3, cat: "calc", lesson: "power", exp: "電流は 2÷0.2＝10A、電力は 2×10＝20W。1時間＝3600秒なので 20×3600＝72000J＝<b>72kJ</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "コイルのリアクタンスは周波数に比例。50Hzから60Hzにすると1.2倍になるので、電流は 6÷1.2＝<b>5A</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Δ結線。1相のインピーダンスは √(8²＋6²)＝10Ωで、200Vがかかるので電流は20A。電力を使うのは抵抗だけなので 3×20²×8＝9600W＝<b>9.6kW</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "電流は区間ごとに30A・20A・10A。往復の電圧降下は 2×0.1×30＝6V、2×0.1×20＝4V、2×0.1×10＝2V で合計12V。VCは 210−12＝<b>198V</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "上下の電流が同じなので中性線には流れません。外側の線1本で 0.1×10＝1V 下がるので、a−b間は 105−1＝<b>104V</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "直径2.0mmの許容電流は35A。管に2本なので 35×0.70＝24.5→<b>24A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "電動機の合計 IM＝40A、電熱器の合計 IH＝30A。IM が IH より大きく50A以下なので、40×1.25＋30＝<b>80A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "20Aの配線用遮断器、電線2.0mm、<b>20Aコンセント</b>のニが適切。30A回路には2.6mm（5.5mm²）以上の電線と20A〜30Aのコンセントが必要です。" },
    { n: 11, cat: "material", lesson: "construction", exp: "リングレジューサは、ボックスの<b>ノックアウトの穴が金属管より大きい</b>ときに、すき間をうめるのに使います。" },
    { n: 12, cat: "material", lesson: "construction", exp: "CV（架橋ポリエチレン）の絶縁物の最高許容温度は<b>90℃</b>です。" },
    { n: 13, cat: "material", lesson: "construction", exp: "<b>プリカナイフ</b>は2種金属製可とう電線管を切る工具。薄鋼電線管の切断には金切りのこやパイプカッタを使うので、ニが誤り。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "スターデルタ始動は、始動のときに巻線にかかる電圧を下げて<b>始動電流を小さく</b>する方法です（始動トルクも小さくなります）。" },
    { n: 15, cat: "machine", lesson: "ac-pf", exp: "<b>電気トースター</b>は電熱器（抵抗だけ）なので、力率はほぼ100%でいちばん良いです。" },
    { n: 16, cat: "material", lesson: "construction", exp: "写真は<b>PF管用のスイッチボックス</b>（合成樹脂製）。電線の引き入れを容易にするのは<b>プルボックス</b>の役目なので、ハが不適切です。" },
    { n: 17, cat: "material", lesson: "construction", exp: "写真は<b>漏電遮断器</b>（テストボタン付き）です。" },
    { n: 18, cat: "material", lesson: "construction", exp: "写真は<b>ガストーチランプ</b>。硬質ポリ塩化ビニル電線管をあたためて曲げるのに使います。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "自己融着性絶縁テープは、半幅以上重ねて<b>1回（2層）以上</b>巻き、さらに保護テープを巻きます。保護テープを巻いていないハが不適切です。" },
    { n: 20, cat: "work", lesson: "construction", exp: "<b>CD管</b>はコンクリートにうめこむ管なので、展開した場所（e）では使えません。" },
    { n: 21, cat: "work", lesson: "single-3wire", exp: "2極1素子の配線用遮断器は、<b>素子のない極に中性線</b>をつなぎます。素子のある極に中性線をつないだニが不適切です。" },
    { n: 22, cat: "work", lesson: "grounding", exp: "D種接地工事の接地線は<b>直径1.6mm以上</b>。0.75mm²のハが不適切です（漏電遮断器がないので接地抵抗は100Ω以下）。" },
    { n: 23, cat: "work", lesson: "construction", exp: "合成樹脂管の支持点間は<b>1.5m以下</b>です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "ネオン式検電器は、電線に当てて光るかどうかで<b>電気が来ているか（充電の有無）</b>を確かめる道具です。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "絶縁抵抗の測定が難しいときは、漏えい電流が<b>1mA以下</b>なら適合。0.5mAのA回路だけが適合しています（ハ）。" },
    { n: 26, cat: "inspect", lesson: "inspection", exp: "被測定接地極Eを<b>端</b>にして、E・P・Cの順に一直線上に<b>約10mずつ</b>離して打ちます（ハ）。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "負荷と並列のaは<b>電圧計</b>、直列のbは<b>電流計</b>、電圧と電流の両方をはかるcは<b>電力計</b>です（ニ）。" },
    { n: 28, cat: "law", lesson: "law", exp: "<b>自家用電気工作物（500kW未満）の低圧部分</b>の電線の接続は、第一種電気工事士か認定電気工事従事者の仕事。第二種ではできません（イ）。" },
    { n: 29, cat: "law", lesson: "law", exp: "<b>配線用遮断器（定格電流100A以下）</b>は特定電気用品です（ニ）。" },
    { n: 30, cat: "law", lesson: "law", exp: "低圧で受電するものは、<b>小出力発電設備</b>を同じ構内に施設しても一般用電気工作物です（ロ）。" },
    { n: 31, cat: "diagram", lesson: "construction", exp: "①は電力量計から分電盤への引込みの部分で、<b>600Vビニル絶縁ビニルシースケーブル丸形（VVR）を使ったケーブル工事</b>です。" },
    { n: 32, cat: "diagram", lesson: "symbols", exp: "②の、黒丸に傍記Lは<b>確認表示灯を内蔵する点滅器</b>です（位置表示灯内蔵はH）。" },
    { n: 33, cat: "diagram", lesson: "grounding", exp: "③はヒートポンプ給湯器（200V）の接地。300V以下なので<b>D種接地工事</b>。主幹に動作時間0.1秒以下の漏電遮断器があるので<b>500Ω以下</b>でよいです。" },
    { n: 34, cat: "diagram", lesson: "symbols", exp: "抜け止め形コンセントの傍記は <b>LK</b>（LocK）。T は引掛形コンセントの傍記です。" },
    { n: 35, cat: "diagram", lesson: "diagram-howto", exp: "(PF16) は<b>内径16mmの合成樹脂製可とう電線管</b>です。" },
    { n: 36, cat: "diagram", lesson: "construction", exp: "⑥はチャイムなどの小勢力回路。使える電圧の最大値は<b>60V</b>です。" },
    { n: 37, cat: "diagram", lesson: "symbols", exp: "⑦の斜線入りの丸は<b>VVF用ジョイントボックス</b>です。" },
    { n: 38, cat: "diagram", lesson: "fukusen", exp: "⑧の部分は、複線図を描くと<b>4本</b>必要です。" },
    { n: 39, cat: "diagram", lesson: "symbols", exp: "⑨の黒いひし形（◆）は<b>ワイドハンドル形点滅器</b>です。" },
    { n: 40, cat: "diagram", lesson: "inspection", exp: "⑩はルームエアコンの200V回路ですが、単相3線式なので対地電圧は100V。絶縁抵抗の最小値は<b>0.1MΩ</b>です。" },
    { n: 41, cat: "diagram", lesson: "symbols", exp: "⑪の□は<b>ジョイントボックス</b>。写真イが該当します。" },
    { n: 42, cat: "diagram", lesson: "symbols", exp: "⑫は「20A250V E」なので<b>20A250V接地極付コンセント</b>（ニ）です。" },
    { n: 43, cat: "diagram", lesson: "symbols", exp: "⑬は200Vの分岐回路の配線用遮断器（2P 20A）。200V回路なので、2極とも過電流をはかる<b>2P2E</b>のハです。" },
    { n: 44, cat: "diagram", lesson: "fukusen", exp: "⑭は3路スイッチの間の配線なので<b>3本</b>必要。<b>3心のVVFケーブル</b>（ロ）です。" },
    { n: 45, cat: "diagram", lesson: "sleeve", exp: "⑮のボックスの複線図を描くと、接続点は5か所で、どれも1.6mmが2〜4本。<b>小スリーブ5個</b>（ロ）です。" },
    { n: 46, cat: "diagram", lesson: "sleeve", exp: "⑯のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用1個・4本用1個・5本用1個</b>（ニ）になります。差込口の数で種類を見分けます（2本用は2つ、3本用は3つ、4本用は4つ、5本用は5つ）。" },
    { n: 47, cat: "diagram", lesson: "fukusen", exp: "⑰はスイッチとコンセントを1つの取付枠に付けた部分。電源の黒をスイッチとコンセントに、白をコンセントに、スイッチから電灯へ赤をつないだ<b>ハ</b>が正しい結線です。" },
    { n: 48, cat: "diagram", lesson: "symbols", exp: "⑱の「CL」は<b>シーリング（天井直付）</b>。写真ハが該当します。" },
    { n: 49, cat: "diagram", lesson: "symbols", exp: "ロは「遅れ機構」の入った<b>遅延スイッチ</b>。この配線図にはないので使われていません。" },
    { n: 50, cat: "diagram", lesson: "construction", exp: "<b>ロ</b>の材料は、この配線図の施工では一般的に使いません。" }
  ]
};
