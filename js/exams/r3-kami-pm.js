/*
 * 令和3年度 第二種電気工事士 上期 筆記試験【午後】（令和3年5月30日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20210530_co_second_q02.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20210530_co_second_a02.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 * 問題PDFは全体が画像（文字情報なし）のため、問題画像は表の横線で切り出した。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r3-kami-pm"] = {
  id: "r3-kami-pm",
  title: "令和3年度 上期（午後）",
  date: "2021-05-30",
  source: "出典：令和3年度上期第二種電気工事士筆記試験【午後】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r3-kami-pm/",
  diagram: "assets/exams/r3-kami-pm/haisenzu.png",
  answers: "ロニロロハロハイハロハロロハイロイイニハロハイハニイニイイロロハニハロイロニイイニハハハニニニイニニ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "20Ωと30Ωの並列は12Ω、8Ωを足して20Ω。電流は 200÷20＝10A。8Ωでの消費電力は 10²×8＝<b>800W</b>。" },
    { n: 2, cat: "calc", lesson: "wire-resistance", exp: "直径2.6mmの断面積は 3.14×1.3²≒5.3mm²。いちばん近いのは<b>5.5mm²</b>で、長さも同じ<b>20m</b>のニです。" },
    { n: 3, cat: "calc", lesson: "power", exp: "1時間20分＝4800秒。熱量は 400×4800＝1920000J＝<b>1920kJ</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "力率は、抵抗に流れる電流÷全体の電流。6÷10＝0.6 なので <b>60%</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Y結線。1相の抵抗にかかる電圧は 200÷√3≒115.6V。電流は 115.6÷20≒<b>5.8A</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "電流は a−b が10A、b−c が5A。往復の電圧降下は 2×0.05×10＝1V、2×0.1×5＝1V で合計2V。aa′間は 100＋2＝<b>102V</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "中性線が切れると、100Ωと50Ωが直列になって200Vがかかります。電流は 200÷150≒1.33A。a−b間（100Ω）の電圧は 1.33×100≒<b>133V</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "直径1.6mmの許容電流は27A。27×0.56≒15.1→<b>15A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "分岐点から過電流遮断器までの長さで、分岐の電線に必要な許容電流が決まります。3m以下なら制限なし、8m以下なら幹線の遮断器の35%以上、8mを超えるなら55%以上。幹線の遮断器は100Aなので、35%は35A、55%は55Aです。10mで8mm²（42A）は55Aに足りないので<b>不適切</b>（ハ）。15mの14mm²（61A）は55A以上でOKです。" },
    { n: 10, cat: "design", lesson: "branch", exp: "30Aの配線用遮断器の回路には、電線<b>2.6mm（5.5mm²）以上</b>が必要。2.0mmとしたロが不適切です。" },
    { n: 11, cat: "material", lesson: "construction", exp: "ねじなしボックスコネクタの止めネジは、<b>頭部がねじ切れるまで</b>締め付けます。「ねじ切らないように」としたハが誤り。" },
    { n: 12, cat: "material", lesson: "construction", exp: "IV（600Vビニル絶縁電線）の絶縁物の最高許容温度は<b>60℃</b>です。" },
    { n: 13, cat: "material", lesson: "construction", exp: "コンクリート壁に金属管を付けるには、<b>振動ドリル</b>で穴をあけて<b>カールプラグ</b>を入れ、<b>サドル</b>を<b>木ねじ</b>で止めます（ロ）。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "誘導電動機の回転速度は周波数に比例します。60Hzから50Hzにすると<b>回転速度が減少</b>します。" },
    { n: 15, cat: "machine", lesson: "ac-pf", exp: "低圧進相コンデンサは、電動機と並列につないで<b>力率を改善</b>するために使います。" },
    { n: 16, cat: "material", lesson: "construction", exp: "写真の矢印は、たくさんのケーブルをのせる<b>ケーブルラック</b>です。" },
    { n: 17, cat: "material", lesson: "construction", exp: "写真は<b>レーザー墨出し器</b>。器具などを取り付けるための基準線を壁や床に映します。" },
    { n: 18, cat: "material", lesson: "construction", exp: "写真は<b>ガストーチランプ</b>。硬質ポリ塩化ビニル電線管をあたためて曲げるのに使います。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "電線の接続では、同等以上の絶縁で被覆し（a）、引張強さの減少は<b>20%以内</b>（b の10%はOK）、<b>電気抵抗を増加させない</b>（d）。抵抗が増えた c だけが不適切なので、ニ（a・b・d）です。" },
    { n: 20, cat: "work", lesson: "construction", exp: "低圧配線は、水管・ガス管などと<b>接触しないように</b>施設します。合成樹脂管工事で水管と接触していたハが不適切です。" },
    { n: 21, cat: "work", lesson: "fukusen", exp: "確認表示灯（同時点灯）は、<b>パイロットランプを負荷と並列</b>につなぎます。スイッチを入れると負荷と一緒にランプも点きます（ロ）。" },
    { n: 22, cat: "work", lesson: "grounding", exp: "対地電圧200Vでも、<b>乾燥した木製の床</b>の上で扱う場合などは省略できます。<b>コンクリートの床</b>に置いた三相200Vのルームエアコンは省略できません（ハ）。" },
    { n: 23, cat: "work", lesson: "ampacity", exp: "電流減少係数は、同じ管に入れる電線の本数で決まります。3本以下は0.70、4本は0.63、5〜6本は0.56、7〜15本は0.49。2本は「3本以下」なので<b>0.70</b>。2本で0.80としたイが誤り。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "電力計は電力（W）をはかる計器。<b>消費電力量</b>は<b>電力量計</b>ではかるので、ハが誤り。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "絶縁抵抗は<b>電源を切って</b>はかります。電源電圧が加わったまま測定するとしたニが誤り。" },
    { n: 26, cat: "inspect", lesson: "grounding", exp: "0.1秒で動く漏電遮断器があるので、D種接地工事は<b>500Ω以下</b>。対地電圧100Vの絶縁抵抗は<b>0.1MΩ以上</b>。600Ωのイが適合しません。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "ディジタル計器は<b>入力抵抗が高い</b>ので、はかる回路に影響を与えにくいです。逆に書いたニが誤り。" },
    { n: 28, cat: "law", lesson: "law", exp: "<b>配電盤を造営材に取り付ける</b>作業も、<b>電線管を曲げる</b>作業も、電気工事士でなければできません（イ）。" },
    { n: 29, cat: "law", lesson: "law", exp: "電気工事士は、<b>適法な表示が付いていない電気用品</b>を工事に使ってはいけません（イ）。特定電気用品の表示はひし形の〈PS〉E、漏電遮断器は特定電気用品です。" },
    { n: 30, cat: "law", lesson: "law", exp: "交流の低圧は<b>600V以下</b>、高圧は<b>600Vを超え7000V以下</b>です（ロ）。" },
    { n: 31, cat: "diagram", lesson: "construction", exp: "引込線取付点の高さは原則4m以上ですが、道路を横断せず、技術上やむを得ず交通に支障がないときは<b>2.5m以上</b>でよいです。" },
    { n: 32, cat: "diagram", lesson: "construction", exp: "②は (FEP) の管を使った地中配線。地中には<b>ケーブル</b>を使うので、絶縁電線の<b>IV</b>は使えません（ハ）。" },
    { n: 33, cat: "diagram", lesson: "symbols", exp: "③の、黒丸に傍記Hは<b>位置表示灯を内蔵する点滅器</b>です。" },
    { n: 34, cat: "diagram", lesson: "symbols", exp: "④は動力制御盤の中の開閉器で、制御配線（※1）の信号で動く<b>電磁開閉器</b>です（ハ）。" },
    { n: 35, cat: "diagram", lesson: "branch", exp: "⑤は100Vの分岐回路の配線用遮断器。配線はVVF1.6なので、定格電流は<b>20A</b>までです。" },
    { n: 36, cat: "diagram", lesson: "symbols", exp: "⑥の黒い三角形（▲）は<b>リモコンリレー</b>です。" },
    { n: 37, cat: "diagram", lesson: "grounding", exp: "⑦は300V以下の動力の機器の接地なので<b>D種接地工事</b>。引込線の電源側に地絡遮断装置がないので、接地抵抗は<b>100Ω以下</b>です。" },
    { n: 38, cat: "diagram", lesson: "symbols", exp: "⑧の傍記「LF3」は<b>フロートレススイッチ電極</b>（3極）。水位を電極で検出して、ポンプを動かします。" },
    { n: 39, cat: "diagram", lesson: "fukusen", exp: "⑨の部分は、複線図を描くと<b>2本</b>です。" },
    { n: 40, cat: "diagram", lesson: "symbols", exp: "引掛形コンセントの傍記は <b>T</b>（Twist）です。LKは抜け止め形、ELは漏電遮断器付、Hは位置表示灯内蔵（スイッチ）です。" },
    { n: 41, cat: "diagram", lesson: "symbols", exp: "⑪は「BE 3P 100A（欠相保護付）」なので、<b>中性線欠相保護付の漏電遮断器</b>。白い線（中性線欠相保護用）の付いたニです。" },
    { n: 42, cat: "diagram", lesson: "sleeve", exp: "⑫のボックスの複線図を描くと、接続点は4か所で、どれも1.6mmが2〜4本。<b>小スリーブ4個</b>（ハ）です。" },
    { n: 43, cat: "diagram", lesson: "construction", exp: "<b>ハ</b>（表示灯が2つ付いたスイッチ）は、地下1階のポンプ室では使われていません。" },
    { n: 44, cat: "diagram", lesson: "fukusen", exp: "⑭の部分は、複線図を描くと2本ずつ2系統の電線が必要。<b>2心のVVFケーブル2本</b>（ハ）です。" },
    { n: 45, cat: "diagram", lesson: "construction", exp: "⑮は (E31) の<b>ねじなし電線管</b>。ねじを切らないので、<b>ニ</b>のねじ切り器は使いません。" },
    { n: 46, cat: "diagram", lesson: "construction", exp: "⑯もねじなし電線管の工事。ねじを切った管をつなぐ<b>ニ</b>のカップリング（ねじ式）は使いません。" },
    { n: 47, cat: "diagram", lesson: "sleeve", exp: "⑰のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用3個・3本用1個・4本用1個</b>（ニ）になります。差込口の数で種類を見分けます（2本用は2つ、3本用は3つ、4本用は4つ）。" },
    { n: 48, cat: "diagram", lesson: "sleeve", exp: "⑱のボックスの複線図を描くと、接続はすべて1.6mmの3〜4本で3か所。<b>小スリーブ3個・刻印はすべて「小」</b>（イ）です。" },
    { n: 49, cat: "diagram", lesson: "symbols", exp: "<b>ニ</b>は<b>接地極付接地端子付コンセント</b>（傍記EET）。1階の自販機のところで使われています。" },
    { n: 50, cat: "diagram", lesson: "symbols", exp: "ニは、0・1・3の端子をもつ<b>3路スイッチ</b>。この配線図にはないので使われていません。" }
  ]
};
