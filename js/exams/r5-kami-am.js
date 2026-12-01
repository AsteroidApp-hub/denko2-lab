/*
 * 令和5年度 第二種電気工事士 上期 学科試験【午前】（令和5年5月28日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20230528_co_second_q01.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20230528_co_second_a01.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解（目で読んだ表とも一致を確認）。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r5-kami-am"] = {
  id: "r5-kami-am",
  title: "令和5年度 上期（午前）",
  date: "2023-05-28",
  source: "出典：令和5年度上期第二種電気工事士学科試験【午前】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r5-kami-am/",
  diagram: "assets/exams/r5-kami-am/haisenzu.png",
  answers: "ハイイロハニロハニハロイロハイロニイニニニハニハロイニニハイハニニハニイニイロイロロイハハニイニイハ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "スイッチSを閉じると、上の30Ωは短絡されて電流が流れません。残るのは左の30Ωと縦の30Ωの直列（60Ω）。右の30Ωには電流が流れないので、a−b間の電圧は縦の30Ωの電圧と同じで、100V×30/60＝<b>50V</b>。" },
    { n: 2, cat: "calc", lesson: "wire-resistance", exp: "R＝ρL÷A、A＝πD²/4×10⁻⁶［m²］。だから <b>R＝4ρL/(πD²)×10⁶</b>。" },
    { n: 3, cat: "calc", lesson: "power", exp: "2時間30分＝2.5時間。電力は 4kW·h÷2.5h＝1.6kW＝1600W。電流は 1600÷100＝<b>16A</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "電力を使うのは抵抗だけ。抵抗に100Vがかかって4A流れるので、P＝100×4＝<b>400W</b>。リアクタンスの3Aは電力を使いません。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Δ結線で、1相は抵抗8Ωとリアクタンス6Ωの直列（インピーダンス10Ω）。1相の電流は 200÷10＝20A、1相の電力は 20²×8＝3200W。3相で 3×3200＝9600W＝<b>9.6kW</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "三相3線式の電力損失は、電線3本分の I²r を足したものです。1本分は 10²×0.15＝15W。3本分で 3×15＝<b>45W</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "図1は2つの負荷の電流20Aが2本の電線に流れ、損失は 2×20²×0.2＝160W。図2は外側の線に10Aずつ、中性線は0Aで、損失は 2×10²×0.2＝40W。損失は<b>小さくなります</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "断面積5.5mm²の許容電流は49A。7本なので電流減少係数0.49を掛けて 49×0.49≒24.0→<b>24A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "まず、分岐点から過電流遮断器までの長さを見ます。10mは8mを超えるので、分岐の電線の許容電流は幹線の過電流遮断器の55%以上が必要です。幹線の過電流遮断器は60Aなので 60×0.55＝<b>33A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "40Aの配線用遮断器の回路は、電線8mm²以上、コンセント30A以上40A以下。ハが適切です。イは20A回路に30Aコンセント、ロは30A回路に2.0mm（2.6mm以上が必要）、ニは30A回路に15Aコンセントで不適切。" },
    { n: 11, cat: "material", lesson: "construction", exp: "多数の金属管が集まる場所で、通線を楽にするために使うのは<b>プルボックス</b>です。" },
    { n: 12, cat: "material", lesson: "construction", exp: "絶縁物の最高許容温度は、<b>CV（架橋ポリエチレン）90℃</b>、HIV 75℃、VVR・IV 60℃。いちばん高いのはCVです。" },
    { n: 13, cat: "material", lesson: "construction", exp: "コンクリート壁に金属管をとめるには、<b>振動ドリル</b>で下穴をあけて<b>カールプラグ</b>を打ち、<b>サドル</b>を<b>木ねじ</b>でとめます（ロ）。ステープルはVVFケーブル用、ホルソは金属板に穴をあける工具です。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "同期速度＝120×周波数÷極数＝120×60÷4＝<b>1800 min⁻¹</b>。" },
    { n: 15, cat: "machine", lesson: "construction", exp: "ネオン変圧器はネオン管用。<b>高圧水銀灯には専用の安定器</b>を使うので、イの組合せが誤りです。" },
    { n: 16, cat: "material", lesson: "construction", exp: "表示から、ポリエチレン絶縁耐燃性ポリエチレンシースケーブル（エコケーブル）とわかります。燃やしても<b>有害なハロゲン系ガスが出ない</b>のが特徴なので、ロが誤り。" },
    { n: 17, cat: "material", lesson: "construction", exp: "写真は<b>自動点滅器</b>。周囲の明るさに応じて、屋外灯などを自動で点滅させます。" },
    { n: 18, cat: "material", lesson: "construction", exp: "写真は<b>VVFケーブル用ストリッパ</b>。VVFケーブルの外装や絶縁被覆をはぎ取るのに使います。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "電線を接続するときは、<b>電気抵抗を増加させてはいけません</b>。5%増加したニが不適切。引張強さは20%以上へらさなければよいので、15%の減少は問題ありません。" },
    { n: 20, cat: "work", lesson: "construction", exp: "ケーブルの曲げ半径は外径の6倍以上なので、<b>8倍</b>のニは適切。イの垂直の支持点間は6m以下、ロの弱電流電線と同じ管に入れること、ハのコンクリートへの直接埋設（VVFでは不可）は不適切です。" },
    { n: 21, cat: "work", lesson: "grounding", exp: "太陽電池の発電設備をつなぐと、漏電遮断器の負荷側からも電気が来ます。そのため<b>逆接続可能型</b>の漏電遮断器（過負荷保護付）を使います。" },
    { n: 22, cat: "work", lesson: "grounding", exp: "200Vの電動機はD種接地工事。接地線は<b>直径1.6mm以上</b>、接地抵抗は100Ω以下。公称断面積<b>0.75mm²</b>の接地線は細すぎるので、ハが不適切です。" },
    { n: 23, cat: "work", lesson: "construction", exp: "<b>TSカップリング</b>は硬質ポリ塩化ビニル電線管どうしをつなぐ材料。2種金属製可とう電線管と金属管をつなぐのには使えないので、ニが不適切です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "電圧をはかるときは、想定される値の<b>直近上位のレンジ</b>を選ぶのが正しい使い方（ハ）。アナログ式も抵抗測定には電池が必要、回路計では絶縁抵抗ははかれない、抵抗測定のときの出力は直流です。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "三相200V（対地電圧200V）の回路は<b>0.2MΩ以上</b>が必要。0.18MΩのロが適合しません。単相3線式の200V回路は対地電圧100Vなので0.1MΩ以上でよいです。" },
    { n: 26, cat: "inspect", lesson: "grounding", exp: "0.1秒で遮断する装置があるので、D種接地工事は500Ω以下でよい。<b>600Ω</b>のイが適合しません。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "電流計は負荷と<b>直列</b>、電圧計は負荷と<b>並列</b>、電力計は電流コイルを直列・電圧コイルを並列につなぎます。この形になっているのはニです。" },
    { n: 28, cat: "law", lesson: "law", exp: "最大電力500kW未満の自家用電気工作物の<b>低圧部分の電線接続</b>は、第一種電気工事士（または認定電気工事従事者）でないとできません。" },
    { n: 29, cat: "law", lesson: "law", exp: "ひし形の〈PS〉E（文字では<PS>E）は<b>特定電気用品</b>の表示です。「特定電気用品以外」としたハが誤り。" },
    { n: 30, cat: "law", lesson: "law", exp: "過電流遮断器は電路の<b>必要な箇所</b>に、また<b>地絡</b>が生じたときのために地絡遮断器などを施設する、と定められています（イ）。" },
    { n: 31, cat: "diagram", lesson: "symbols", exp: "①のスイッチの横の小さな白い丸は<b>確認表示灯</b>（スイッチと別に付ける表示灯）です。" },
    { n: 32, cat: "diagram", lesson: "symbols", exp: "②の黒いひし形（◆）は<b>ワイドハンドル形点滅器</b>です。" },
    { n: 33, cat: "diagram", lesson: "grounding", exp: "③はルームエアコン用の200Vコンセントの接地。D種接地工事で、主幹に動作時間0.1秒以下の漏電遮断器があるので、接地抵抗は<b>500Ω以下</b>でよいです。" },
    { n: 34, cat: "diagram", lesson: "fukusen", exp: "④の部分は、複線図を描くと<b>4本</b>必要です。" },
    { n: 35, cat: "diagram", lesson: "symbols", exp: "⑤の□は<b>ジョイントボックス</b>です。" },
    { n: 36, cat: "diagram", lesson: "inspection", exp: "⑥は単相3線式の200V回路ですが、対地電圧は100V。絶縁抵抗の最小値は<b>0.1MΩ</b>です。" },
    { n: 37, cat: "diagram", lesson: "symbols", exp: "⑦の傍記 RAS は<b>熱線式自動スイッチ</b>（人の体温を感じて自動で点灯する）です。" },
    { n: 38, cat: "diagram", lesson: "construction", exp: "⑧はチャイムなどの小勢力回路。使える軟銅線は直径<b>0.8mm以上</b>です。" },
    { n: 39, cat: "diagram", lesson: "diagram-howto", exp: "⑨の (FEP) は<b>波付硬質合成樹脂管</b>。地中にうめたケーブルを守る管です。" },
    { n: 40, cat: "diagram", lesson: "construction", exp: "⑩は木造の住宅の屋側（外壁）の配線。木造の屋側配線では<b>金属管工事はできません</b>（合成樹脂管工事・がいし引き工事・ケーブル工事はできます）。" },
    { n: 41, cat: "diagram", lesson: "sleeve", exp: "⑪のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用4個・3本用1個</b>（ロ）になります。" },
    { n: 42, cat: "diagram", lesson: "sleeve", exp: "⑫のボックスの複線図を描くと、接続はすべて1.6mm×2〜4本で5か所。<b>小スリーブ5個</b>（ロ）です。" },
    { n: 43, cat: "diagram", lesson: "construction", exp: "⑬はVVFケーブル工事の壁に付けるスイッチ。<b>埋込用の合成樹脂製スイッチボックス</b>（イ）を使います。" },
    { n: 44, cat: "diagram", lesson: "symbols", exp: "⑭はヒートポンプ給湯器（200V）の回路の配線用遮断器。200V回路なので、2極とも過電流をはかる<b>2P2E</b>のハを使います。" },
    { n: 45, cat: "diagram", lesson: "fukusen", exp: "⑮はスイッチとコンセントを1つの取付枠に付けた部分。スイッチには非接地側の黒と負荷へ行く赤、コンセントには黒と接地側の白がつながる<b>ハ</b>が正しい結線です。" },
    { n: 46, cat: "diagram", lesson: "diagram-howto", exp: "⑯の部分に使うケーブルとして適切なのは<b>ニ</b>です。この種類の問題は、配線図の【注意】の書き方と、その部分の配線の種類・電線の本数から選びます。" },
    { n: 47, cat: "diagram", lesson: "sleeve", exp: "⑰のボックスの複線図を描くと、1.6mm×2本の接続が3か所（刻印○）、3〜4本の接続が1か所（刻印小）。<b>小スリーブ4個（○3・小1）</b>のイです。" },
    { n: 48, cat: "diagram", lesson: "symbols", exp: "ニは<b>接地極付接地端子付コンセント</b>（傍記 EET）。この配線図で使われています。" },
    { n: 49, cat: "diagram", lesson: "symbols", exp: "イは表示灯を内蔵した3路スイッチで、この配線図では使われていません。" },
    { n: 50, cat: "diagram", lesson: "sleeve", exp: "リングスリーブは、<b>柄が黄色のリングスリーブ用圧着工具</b>で圧着します。柄が赤い工具（裸圧着端子・スリーブ用）との組合せのハが不適切です。" }
  ]
};
