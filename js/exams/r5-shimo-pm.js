/*
 * 令和5年度 第二種電気工事士 下期 学科試験【午後】（令和5年10月29日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20231029_co_second_q02.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20231029_co_second_a02.pdf
 * answers は公式解答PDFを目で読み取り、同じ文字の形どうしの照合で確かめた問1〜50の正解（解答PDFに文字情報がないため）。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r5-shimo-pm"] = {
  id: "r5-shimo-pm",
  title: "令和5年度 下期（午後）",
  date: "2023-10-29",
  source: "出典：令和5年度下期第二種電気工事士学科試験【午後】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r5-shimo-pm/",
  diagram: "assets/exams/r5-shimo-pm/haisenzu.png",
  answers: "ロイイロハニハロニロイロイニニイロハハロロハイニニイロニロハイハイニロニニハニロロハイニハロロロニイ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "20Ωと30Ωの並列は12Ω、8Ωを足して20Ω。電流は 200÷20＝10A。8Ωでの消費電力は 10²×8＝<b>800W</b>。" },
    { n: 2, cat: "calc", lesson: "wire-resistance", exp: "R＝ρL÷A、A＝πD²/4×10⁻⁶［m²］。だから <b>R＝4ρL/(πD²)×10⁶</b>。" },
    { n: 3, cat: "calc", lesson: "power", exp: "まず接続点の電力を出します。P＝I²R＝10²×0.2＝20W。熱量は 電力×時間（秒）で、1時間＝3600秒。20×3600＝72000J＝<b>72kJ</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "インピーダンスは √(8²＋6²)＝10Ω。電流は 100÷10＝10A。電力を使うのは抵抗だけなので、P＝I²R＝10²×8＝<b>800W</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "Y結線で、1相の抵抗6Ωに20Aが流れるので、相電圧は 20×6＝120V。線間電圧は √3倍で 120×1.73≒<b>208V</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "三相3線式の電力損失は、電線3本分の I²r を足したものです。1本分は 10²×0.15＝15W。3本分で 3×15＝<b>45W</b>。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "中性線が切れると、A（20Ω）とB（10Ω）が直列になって210Vがかかります。電流は 210÷30＝7A。A の電圧は 7×20＝<b>140V</b>。抵抗の大きい側に高い電圧がかかります。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "断面積3.5mm²の許容電流は37A。管に4本なので 37×0.63≒23.3→<b>23A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "分岐の電線の長さの制限は、電線の許容電流が幹線の過電流遮断器の何%かで決まります。55%以上なら長さの制限はなく、35%以上なら8m以下、それより小さければ3m以下。50Aの55%は27.5Aです。分岐する電線の許容電流42Aはそれ以上なので、長さに<b>制限はありません</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "30Aの配線用遮断器の回路には、20A以上30A以下のコンセントを使います。<b>15Aのコンセント</b>をつないだロが不適切。" },
    { n: 11, cat: "material", lesson: "construction", exp: "<b>プルボックス</b>は、多数の金属管が集まる場所で、電線を引き入れやすくするために使います。" },
    { n: 12, cat: "material", lesson: "construction", exp: "ポリエチレン絶縁耐燃性ポリエチレンシースケーブル（エコケーブル）は、燃やしても<b>有害なハロゲン系ガスが出ない</b>のが特徴。「発生する」としたロが誤り。" },
    { n: 13, cat: "material", lesson: "construction", exp: "ノックアウトパンチャは、<b>金属製キャビネット（分電盤など）に穴をあける</b>工具です。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "誘導電動機の回転速度は周波数に比例します。50Hzから60Hzにすると<b>回転速度が増加</b>します。" },
    { n: 15, cat: "machine", lesson: "grounding", exp: "高感度形漏電遮断器の定格感度電流は<b>30mA以下</b>。1000mA以下としたニが誤り（それは中感度形の範囲です）。" },
    { n: 16, cat: "material", lesson: "construction", exp: "写真は<b>TSカップリング</b>。硬質ポリ塩化ビニル電線管どうしを接着剤でつなぐのに使います。" },
    { n: 17, cat: "material", lesson: "construction", exp: "写真は<b>リモコンリレー</b>。リモコンスイッチからの信号で照明の回路を入・切します。" },
    { n: 18, cat: "material", lesson: "construction", exp: "写真は<b>合成樹脂管用カッタ</b>。硬質ポリ塩化ビニル電線管を切るのに使います。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "ビニルテープは、半幅以上重ねて<b>2回（4層）以上</b>巻きます。1回（2層）しか巻かなかったハが不適切です。" },
    { n: 20, cat: "work", lesson: "construction", exp: "キャブタイヤケーブルの支持点間は<b>1m以下</b>。1.5mとしたロが不適切です。" },
    { n: 21, cat: "work", lesson: "branch", exp: "対地電圧200Vの三相200Vのルームエアコン（2kW以上）を住宅に施設するときは、<b>専用の漏電遮断器（過負荷保護付）</b>を付け、<b>コンセントを使わず直接接続</b>します。ロが適切です。" },
    { n: 22, cat: "work", lesson: "construction", exp: "石油を貯蔵するなど危険物のある場所では、金属管工事（薄鋼以上）・ケーブル工事・合成樹脂管工事などで施設します。<b>金属線ぴ工事</b>はできないので、ハが不適切。" },
    { n: 23, cat: "work", lesson: "construction", exp: "合成樹脂管の支持点間は<b>1.5m以下</b>。2mとしたイが不適切です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "抵抗レンジの倍率は、読んだ値に<b>掛けて</b>測定値にします。「割って」としたニが誤り。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "絶縁抵抗は<b>電源を切って</b>はかります。電源電圧が加わったまま測定するとしたニが誤り。" },
    { n: 26, cat: "inspect", lesson: "grounding", exp: "対地電圧200Vの電路の絶縁抵抗は<b>0.2MΩ以上</b>。0.1秒で動く漏電遮断器があるので、鉄台のD種接地工事は<b>500Ω以下</b>でよい。両方を満たすのはイ（0.2MΩ・300Ω）です。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "クランプ形電流計には<b>直流もはかれるもの</b>があります。「交流専用のみ」としたロが誤り。" },
    { n: 28, cat: "law", lesson: "law", exp: "<b>配電盤を造営材に取り付ける</b>作業は、電気工事士でなければできません。電動機の端子へのキャブタイヤケーブルのねじ止め、二次電圧36V以下の小型変圧器の二次側の配線、電線を支持する柱の設置は、資格がなくてもできます。" },
    { n: 29, cat: "law", lesson: "law", exp: "特定電気用品の表示は<b>ひし形の〈PS〉E</b>（または文字の<PS>E）です。丸形の(PS)Eは特定電気用品以外の表示なので、ロが誤り。" },
    { n: 30, cat: "law", lesson: "law", exp: "低圧は、<b>直流750V以下、交流600V以下</b>です。" },
    { n: 31, cat: "diagram", lesson: "symbols", exp: "①の□は<b>ジョイントボックス</b>です。" },
    { n: 32, cat: "diagram", lesson: "symbols", exp: "ルームエアコンの屋内ユニットは傍記 <b>I</b>（Indoor）、屋外ユニットは O（Outdoor）です。" },
    { n: 33, cat: "diagram", lesson: "fukusen", exp: "③の部分は、複線図を描くと<b>2本</b>です。" },
    { n: 34, cat: "diagram", lesson: "diagram-howto", exp: "④の「CVT38」は、<b>600V架橋ポリエチレン絶縁ビニルシースケーブル（単心3本のより線）</b>。CVT はCVの単心を3本より合わせたもので、数字は太さ（38mm²）です。" },
    { n: 35, cat: "diagram", lesson: "inspection", exp: "⑤は三相200V（対地電圧200V）の動力回路。絶縁抵抗の最小値は<b>0.2MΩ</b>です。" },
    { n: 36, cat: "diagram", lesson: "grounding", exp: "⑥は三相200Vのルームエアコンの屋外ユニットの接地。300V以下なので<b>D種接地工事</b>。回路に漏電遮断器があるので、接地抵抗は<b>500Ω以下</b>でよいです。" },
    { n: 37, cat: "diagram", lesson: "symbols", exp: "⑦の「BE」は<b>過負荷保護付漏電遮断器</b>です。" },
    { n: 38, cat: "diagram", lesson: "symbols", exp: "⑧の、丸にバツの記号に数字が書かれたものは<b>リモコンセレクタスイッチ</b>です。" },
    { n: 39, cat: "diagram", lesson: "symbols", exp: "⑨のコンセントの記号は、壁付のように片側が黒くぬられていないので、<b>天井に取り付ける</b>コンセントです。" },
    { n: 40, cat: "diagram", lesson: "diagram-howto", exp: "耐衝撃性硬質ポリ塩化ビニル電線管の傍記は <b>HIVE</b>。VE はふつうの硬質ポリ塩化ビニル電線管、FEP は波付硬質合成樹脂管、CD はCD管です。" },
    { n: 41, cat: "diagram", lesson: "sleeve", exp: "⑪のボックスの複線図を描くと、1.6mm×2本の接続が2か所（刻印○）、1.6mm×3〜4本の接続が2か所（刻印小）。<b>小スリーブ4個（○2・小2）</b>のロです。" },
    { n: 42, cat: "diagram", lesson: "construction", exp: "⑫は引込線（DV線）を建物に引き留める部分。DV線の<b>引留め用の器具</b>（ハ）を使います。" },
    { n: 43, cat: "diagram", lesson: "sleeve", exp: "⑬のボックスの複線図を描くと、接続はすべて1.6mm×2〜4本で4か所。<b>小スリーブ4個</b>（イ）です。" },
    { n: 44, cat: "diagram", lesson: "symbols", exp: "⑭の黒い三角形（▲）は<b>リモコンリレー</b>。写真ニが該当します。イは漏電遮断器、ロはタイムスイッチです。" },
    { n: 45, cat: "diagram", lesson: "grounding", exp: "接地工事には、電工ナイフ（イ）、接地棒（ロ）、圧着端子（ニ）を使います。<b>リーマ</b>（ハ）は金属管の切り口を整える工具で、使いません。" },
    { n: 46, cat: "diagram", lesson: "fukusen", exp: "⑯の部分は、複線図を描くと2本ずつ2系統の電線が必要。<b>2心のVVFケーブル2本</b>（ロ）です。" },
    { n: 47, cat: "diagram", lesson: "sleeve", exp: "⑰のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用3個・3本用1個・4本用1個</b>（ロ）になります。" },
    { n: 48, cat: "diagram", lesson: "symbols", exp: "⑱の「LD」は<b>ライティングダクト</b>。照明器具を好きな位置に取り付けられるレールです（ロ）。" },
    { n: 49, cat: "diagram", lesson: "symbols", exp: "ニは、接点が2組ならんだ<b>両切スイッチ</b>（2極スイッチ）。この配線図にはないので使われていません。自動点滅器（イ）、リモコントランス（ロ）、3路スイッチ（ハ）は使われています。" },
    { n: 50, cat: "diagram", lesson: "symbols", exp: "イは<b>抜け止め形コンセント</b>（傍記 LK）。カウンタのところで使われています。" }
  ]
};
