/*
 * 令和3年度 第二種電気工事士 下期 筆記試験【午前】（令和3年10月24日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/220211024_co_second_q01.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/220211024_co_second_a01.pdf
 *   （試験センターのURLの日付部分が「220211024」となっている）
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 * 問題PDFは全体が画像（文字情報なし）のため、問題画像は表の横線で切り出した。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r3-shimo-am"] = {
  id: "r3-shimo-am",
  title: "令和3年度 下期（午前）",
  date: "2021-10-24",
  source: "出典：令和3年度下期第二種電気工事士筆記試験【午前】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r3-shimo-am/",
  diagram: "assets/exams/r3-shimo-am/haisenzu.png",
  answers: "ロハハロハニニハニイイロイニロイロハロハイイロニロニハロハハニニハイロイニニイハハイロニハハイロニロ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "S₁を閉じると、S₁と並列の30Ωには電流が流れません。S₂が開いているので右の30Ωにも流れません。残りは左の30Ωとたての30Ωの直列で <b>60Ω</b>。" },
    { n: 2, cat: "calc", lesson: "wire-resistance", exp: "R＝ρL÷A を ρ について変形すると ρ＝RA÷L。A＝πD²/4×10⁻⁶［m²］なので <b>ρ＝πD²R/(4L×10⁶)</b>。" },
    { n: 3, cat: "calc", lesson: "power", exp: "300W×2時間＝0.6kW·h。1kW·h＝3600kJ なので 0.6×3600＝<b>2160kJ</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "インピーダンスは √(8²＋6²)＝10Ω。電流は 100÷10＝10A。電力を使うのは抵抗だけなので、P＝I²R＝10²×8＝<b>800W</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Y結線で、1相の抵抗6Ωに20Aが流れるので、相電圧は 20×6＝120V。線間電圧は √3倍で 120×1.73≒<b>208V</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "電流は区間ごとに a−b が20A、b−c が10A、c−d が5A。電圧降下は 2×0.05×20＝2V、2×0.1×10＝2V、2×0.1×5＝1V で合計5V。aa′間は 100＋5＝<b>105V</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "上下の電流が同じなので中性線には流れません。外側の線1本で 0.05×20＝1V 下がるので、a−b間は 104−1＝<b>103V</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "直径2.0mmの許容電流は35A。管に4本なので電流減少係数は0.63。35×0.63＝22.05→<b>22A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "まず、分岐点から過電流遮断器までの長さを見ます。10mは8mを超えるので、分岐の電線の許容電流は幹線の過電流遮断器の55%以上が必要です。幹線の過電流遮断器は40Aなので 40×0.55＝<b>22A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "30Aの配線用遮断器、電線2.6mm、<b>20Aコンセント1個</b>のイが適切。ロは20A回路に30Aコンセント、ハは30A回路に15Aコンセント、ニは20A回路に30Aコンセントで不適切です。" },
    { n: 11, cat: "material", lesson: "construction", exp: "リングレジューサは、ボックスの<b>ノックアウトの穴が金属管より大きい</b>ときに、すき間をうめるのに使います。" },
    { n: 12, cat: "material", lesson: "construction", exp: "1.25mm²のゴムコードの許容電流は12A。100Vなら 100×12＝1200W まで使えるので、それ以下でいちばん大きい<b>1000Wのオーブントースター</b>です。" },
    { n: 13, cat: "material", lesson: "construction", exp: "<b>金属管工事とリーマ</b>の組合せが適切（金属管の切り口の内側を面取りする）。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "始動電流を小さくするのは<b>スターデルタ始動</b>。2本を入れ替えると回転の向きが逆になり、コンデンサは力率の改善に使います。" },
    { n: 15, cat: "machine", lesson: "branch", exp: "流れた40Aは、定格20Aの 40÷20＝2倍。定格30A以下の配線用遮断器は、2倍の電流なら<b>2分以内</b>に動作しなければなりません（1.25倍なら60分以内）。" },
    { n: 16, cat: "material", lesson: "construction", exp: "写真は<b>TSカップリング</b>。硬質ポリ塩化ビニル電線管どうしを接着剤でつなぐのに使います。" },
    { n: 17, cat: "material", lesson: "construction", exp: "写真は<b>線付防水ソケット</b>。屋外の照明などに使います。" },
    { n: 18, cat: "material", lesson: "inspection", exp: "目盛りにMΩとある写真の測定器は<b>絶縁抵抗計</b>です。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "1.6mm×2本＋2.0mm×1本、1.6mm×4本は、どちらも<b>小スリーブ・刻印小</b>。中スリーブとした b と c が不適切です。" },
    { n: 20, cat: "work", lesson: "grounding", exp: "漏電遮断器（15mA・0.1秒以下）があっても、<b>水気のある場所</b>ではD種接地工事を省略できません（ハ）。" },
    { n: 21, cat: "work", lesson: "construction", exp: "<b>1種金属製可とう電線管</b>は、乾燥した展開場所や点検できる隠ぺい場所にしか使えません。湿気の多い場所で使ったイが不適切です。" },
    { n: 22, cat: "work", lesson: "ac-pf", exp: "低圧進相コンデンサは、<b>手元開閉器の負荷側に電動機と並列</b>につなぎます。電動機を止めるとコンデンサも一緒に切れるからです。" },
    { n: 23, cat: "work", lesson: "construction", exp: "<b>コンビネーションカップリング</b>は、種類のちがう管（たとえば金属管と可とう電線管）をつなぐもの。同じ薄鋼電線管どうしにはふつうのカップリングを使うので、ロが不適切です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "<b>検相器</b>は三相の相順を調べる器具で、回転速度ははかれません。ニが誤り。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "一括測定では、<b>点滅器をすべて「入」</b>にして、負荷は<b>使用状態のまま</b>はかります（ロ）。スイッチを切ると、その先の配線がはかれません。" },
    { n: 26, cat: "inspect", lesson: "inspection", exp: "測定の前に、<b>地電圧が許容値以下</b>であることを確かめます（ニ）。接地抵抗計にはデジタル形もあり、出力は交流、並べ方は E・P・C の順です。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "0Ω調整は、赤と黒のテストリードを<b>短絡して（つないで）</b>行います。「開放して」としたハが誤り。" },
    { n: 28, cat: "law", lesson: "law", exp: "作業するときは、電気工事士免状を<b>携帯</b>していなければなりません。「事務所に保管」としたロが誤り。" },
    { n: 29, cat: "law", lesson: "law", exp: "<b>タイムスイッチと配線用遮断器</b>はどちらも特定電気用品です（ハ）。" },
    { n: 30, cat: "law", lesson: "law", exp: "出題当時は、出力50kW未満の太陽電池発電設備は<b>小出力発電設備</b>だったので、ハが一般用電気工作物でした。<b>注意：</b>2023年の法改正で、出力10kW以上の太陽電池発電設備は小出力発電設備ではなくなった（10kW以上50kW未満は「小規模事業用電気工作物」）ため、今の法令では扱いが変わります。" },
    { n: 31, cat: "diagram", lesson: "symbols", exp: "①の□は<b>ジョイントボックス</b>です。" },
    { n: 32, cat: "diagram", lesson: "symbols", exp: "②の黒いひし形（◆）は<b>ワイドハンドル形点滅器</b>です。" },
    { n: 33, cat: "diagram", lesson: "fukusen", exp: "③の部分は、複線図を描くと<b>4本</b>必要です。" },
    { n: 34, cat: "diagram", lesson: "construction", exp: "④は電力量計から分電盤への引込みの部分で、<b>CVTケーブルによるケーブル工事</b>です。" },
    { n: 35, cat: "diagram", lesson: "symbols", exp: "⑤は主幹の「BE 75AF 60A 30mA（欠相保護付）」。単相3線式なので<b>3極2素子の漏電遮断器（過負荷保護付・中性線欠相保護付）</b>です。" },
    { n: 36, cat: "diagram", lesson: "inspection", exp: "⑥はルームエアコンの200V回路ですが、単相3線式なので対地電圧は100V。絶縁抵抗の最小値は<b>0.1MΩ</b>です。" },
    { n: 37, cat: "diagram", lesson: "symbols", exp: "ペンダントの図記号は、<b>丸に横線</b>のニです。CLはシーリング、CHはシャンデリヤです。" },
    { n: 38, cat: "diagram", lesson: "grounding", exp: "⑧はルームエアコンの屋外ユニットの接地。<b>D種接地工事</b>で、主幹に動作時間0.1秒以下の漏電遮断器があるので<b>500Ω以下</b>でよいです。" },
    { n: 39, cat: "diagram", lesson: "diagram-howto", exp: "⑨の (FEP) は<b>波付硬質合成樹脂管</b>です。" },
    { n: 40, cat: "diagram", lesson: "symbols", exp: "傍記の「LK」は<b>抜け止め形</b>のコンセントです。" },
    { n: 41, cat: "diagram", lesson: "fukusen", exp: "⑪の部分の複線図を描いて、電源の黒・白と、スイッチから負荷への線を正しくつないだものは<b>ハ</b>です。" },
    { n: 42, cat: "diagram", lesson: "construction", exp: "⑫はVVFケーブル工事で壁に付けるスイッチ。<b>埋込用の合成樹脂製スイッチボックス</b>（イ）を使います。" },
    { n: 43, cat: "diagram", lesson: "symbols", exp: "⑬は「20A250V E」なので<b>20A250V接地極付コンセント</b>（ロ）です。" },
    { n: 44, cat: "diagram", lesson: "sleeve", exp: "⑭は2.0mmの電源が入るボックス。複線図を描いて太さと本数を数えると、<b>中スリーブ2個・小スリーブ1個（刻印○）</b>（ニ）になります。" },
    { n: 45, cat: "diagram", lesson: "sleeve", exp: "⑮のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用3個・3本用1個</b>（ハ）になります。差込口の数で種類を見分けます（2本用は2つ、3本用は3つ、4本用は4つ、5本用は5つ）。" },
    { n: 46, cat: "diagram", lesson: "symbols", exp: "⑯はルームエアコン用（200V）の配線用遮断器。200V回路なので、2極とも過電流をはかる<b>2P2E</b>のハです。" },
    { n: 47, cat: "diagram", lesson: "sleeve", exp: "⑰のボックスの複線図を描いて接続点ごとに太さと本数を数えると、<b>小スリーブ3個・中スリーブ1個</b>（イ）になります。" },
    { n: 48, cat: "diagram", lesson: "symbols", exp: "ロは、接点が2組ならんだ<b>両切スイッチ</b>（2極スイッチ）。この配線図にはないので使われていません。" },
    { n: 49, cat: "diagram", lesson: "construction", exp: "<b>ニ</b>は灰色の硬質ポリ塩化ビニル電線管（VE管）用の材料で、この配線図の工事では使われていません。" },
    { n: 50, cat: "diagram", lesson: "construction", exp: "呼び線挿入器（イ）、ハンマ（ハ）、木工用ドリルビット（ニ）は使いますが、<b>プリカナイフ</b>（ロ）は使いません。プリカナイフは2種金属製可とう電線管（プリカチューブ）を切る工具で、この配線図にはその工事がないからです。" }
  ]
};
