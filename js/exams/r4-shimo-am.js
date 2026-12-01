/*
 * 令和4年度 第二種電気工事士 下期 筆記試験【午前】（令和4年10月30日実施）
 * 出典：一般財団法人 電気技術者試験センター 公表問題
 *   問題 https://www.shiken.or.jp/construction/upload/20221030_co_second_q01.pdf
 *   解答 https://www.shiken.or.jp/construction/upload/20221030_co_second_a01.pdf
 * answers は公式解答PDFから機械的に抽出した問1〜50の正解。
 */
window.EXAMS = window.EXAMS || {};
window.EXAMS["r4-shimo-am"] = {
  id: "r4-shimo-am",
  title: "令和4年度 下期（午前）",
  date: "2022-10-30",
  source: "出典：令和4年度下期第二種電気工事士筆記試験【午前】（一般財団法人 電気技術者試験センター）",
  imgDir: "assets/exams/r4-shimo-am/",
  diagram: "assets/exams/r4-shimo-am/haisenzu.png",
  answers: "ハイハハハハハイニロロイハハニニニイロハイハロハロロイロハロハハハイロハニハニハハニロハハハニロイイ",
  questions: [
    { n: 1, cat: "calc", lesson: "series-parallel", exp: "右から順にまとめます。右の4Ωと4Ωの並列で2Ω、2Ωを足して4Ω。それと左の4Ωの並列で2Ω、最初の2Ωを足して全体は4Ω。電流は 16÷4＝<b>4A</b>。" },
    { n: 2, cat: "calc", lesson: "ampacity", exp: "電線は、電流が流れると熱が出ます。周りの温度が上がると、その熱が逃げにくくなります。だから安全に流せる電流（許容電流）は<b>小さくなります</b>。「大きくなる」としたイが誤り。" },
    { n: 3, cat: "calc", lesson: "power", exp: "必要な熱量は 90×4.2×20＝7560kJ。1kW·h＝3600kJ なので、7560÷3600＝<b>2.1kW·h</b>。" },
    { n: 4, cat: "calc", lesson: "ac-pf", exp: "インピーダンスは √(12²＋16²)＝20Ω。電流は 200÷20＝10A。抵抗12Ωの電圧は 10×12＝<b>120V</b>。" },
    { n: 5, cat: "calc", lesson: "three-phase", exp: "×印で b への線が切れると、電源の電圧 E は a−c 間だけにかかります。a−c 間の抵抗 R の電流は <b>E/R</b>。" },
    { n: 6, cat: "calc", lesson: "voltage-drop", exp: "電圧降下を4V以内にするには、往復の電線の抵抗が 4÷25＝0.16Ω以下。往復の長さは100m＝0.1kmなので、1kmあたり1.6Ω以下の電線が必要。表から<b>14mm²</b>（1.30Ω/km）です。" },
    { n: 7, cat: "calc", lesson: "single-3wire", exp: "上下の負荷の電流が同じなので、中性線には流れません。電力損失は 2×15²×0.1＝<b>45W</b>。" },
    { n: 8, cat: "calc", lesson: "ampacity", exp: "直径1.6mmの許容電流は27A。管に3本なので 27×0.70＝18.9→<b>19A</b>。" },
    { n: 9, cat: "calc", lesson: "trunk", exp: "分岐点から10m（8mを超える）なので、許容電流は60Aの55%以上。60×0.55＝<b>33A</b>。" },
    { n: 10, cat: "design", lesson: "branch", exp: "30Aの配線用遮断器の回路は、電線<b>2.6mm（5.5mm²）以上</b>が必要。2.0mmとしたロが不適切です。" },
    { n: 11, cat: "material", lesson: "construction", exp: "2号コネクタは、硬質ポリ塩化ビニル電線管を<b>アウトレットボックスなどにつなぐ</b>のに使います。" },
    { n: 12, cat: "material", lesson: "construction", exp: "絶縁物の最高許容温度は <b>CV 90℃</b>、HIV 75℃、VVR・IV 60℃。いちばん高いのはCVです。" },
    { n: 13, cat: "material", lesson: "construction", exp: "<b>金属管工事とクリックボール</b>の組合せが適切（リーマを付けて切り口を面取りする）。パイプベンダは金属管用、ボルトクリッパや圧着ペンチは組合せが合いません。" },
    { n: 14, cat: "machine", lesson: "three-phase", exp: "回転速度は周波数に比例。60Hzから50Hzにすると<b>回転速度が減少</b>します。" },
    { n: 15, cat: "machine", lesson: "construction", exp: "高周波点灯専用形の蛍光灯は、ちらつきが少なく、効率が高く、インバータを使い、<b>すぐに点灯</b>します。「点灯に時間がかかる」としたニが誤り。" },
    { n: 16, cat: "material", lesson: "construction", exp: "表示の「EM 600V EEF/F」「TAINEN」から、<b>600Vポリエチレン絶縁耐燃性ポリエチレンシースケーブル平形</b>（エコケーブル）とわかります。" },
    { n: 17, cat: "material", lesson: "ac-pf", exp: "写真は<b>低圧進相コンデンサ</b>。電動機などと並列につないで力率を改善します。" },
    { n: 18, cat: "material", lesson: "inspection", exp: "写真は<b>検相器</b>。三相回路の相順（電線の順番）を調べます。" },
    { n: 19, cat: "work", lesson: "sleeve", exp: "電線を接続するときは、<b>電気抵抗を増加させてはいけません</b>。10%増加したロが不適切。引張強さの15%減少は（20%以内なので）問題ありません。" },
    { n: 20, cat: "work", lesson: "construction", exp: "屋側配線（建物の外側）には<b>金属線ぴ工事は使えません</b>。ハが不適切です。" },
    { n: 21, cat: "work", lesson: "construction", exp: "<b>CD管</b>はコンクリートにうめこんで使う管。木造の床下・壁の中・天井裏に配管したイが不適切です。" },
    { n: 22, cat: "work", lesson: "construction", exp: "危険物のある場所に<b>金属線ぴ工事</b>はできません。ハが不適切です。" },
    { n: 23, cat: "work", lesson: "grounding", exp: "2種金属製可とう電線管のD種接地工事を省略できるのは、管の長さが<b>4m以下</b>の場合。6mで省略したロが不適切です。" },
    { n: 24, cat: "inspect", lesson: "inspection", exp: "電圧をはかるときは、想定される値の<b>直近上位のレンジ</b>を選ぶ（ハ）。アナログ式も抵抗測定に電池が必要、回路計では絶縁抵抗ははかれない、抵抗測定の出力は直流です。" },
    { n: 25, cat: "inspect", lesson: "inspection", exp: "三相200V（対地電圧200V）の回路は<b>0.2MΩ以上</b>が必要。0.18MΩのロが適合しません。" },
    { n: 26, cat: "inspect", lesson: "inspection", exp: "被測定接地極を<b>端</b>にして、補助接地極2つを一直線上に<b>約10mずつ</b>離して打ちます（ロ）。" },
    { n: 27, cat: "inspect", lesson: "inspection", exp: "単相2線式の漏れ電流は、<b>2本の電線をまとめてはさみ</b>、接地線ははさまずにはかります（イ）。行きと帰りの電流が打ち消し合い、漏れた分だけが表示されます。" },
    { n: 28, cat: "law", lesson: "law", exp: "「電気設備に関する技術基準を定める省令」は、<b>電気事業法</b>にもとづいて定められています。「電気工事士法」としたロが誤り。" },
    { n: 29, cat: "law", lesson: "law", exp: "特定電気用品の表示は<b>ひし形の〈PS〉E</b>（または文字の<PS>E）。丸形の(PS)Eは特定電気用品以外の表示なので、ハが誤り。" },
    { n: 30, cat: "law", lesson: "law", exp: "低圧は<b>直流750V以下、交流600V以下</b>です。" },
    { n: 31, cat: "diagram", lesson: "symbols", exp: "①のスイッチの横の小さな白い丸は<b>確認表示灯</b>です。" },
    { n: 32, cat: "diagram", lesson: "symbols", exp: "ペンダントの図記号は<b>丸に横線</b>（ハ）です。CHはシャンデリヤ、CPはチェーンペンダント、CLはシーリングです。" },
    { n: 33, cat: "diagram", lesson: "trunk", exp: "住宅と車庫の間の電路の長さが<b>15m以下</b>なら、車庫の引込口開閉器を省略できます。" },
    { n: 34, cat: "diagram", lesson: "inspection", exp: "④は200Vの回路ですが、単相3線式なので対地電圧は100V。絶縁抵抗の最小値は<b>0.1MΩ</b>です。" },
    { n: 35, cat: "diagram", lesson: "trunk", exp: "⑤はルームエアコン用の200V回路。2本とも電圧がかかるので、<b>2極2素子</b>の配線用遮断器を使います。" },
    { n: 36, cat: "diagram", lesson: "symbols", exp: "⑥の四角にバツの記号は<b>プルボックス</b>です。" },
    { n: 37, cat: "diagram", lesson: "construction", exp: "⑦はチャイムなどの小勢力回路。使える電圧の最大値は<b>60V</b>です。" },
    { n: 38, cat: "diagram", lesson: "diagram-howto", exp: "波付硬質合成樹脂管の傍記は <b>FEP</b> です。" },
    { n: 39, cat: "diagram", lesson: "grounding", exp: "⑨は300V以下の機器の接地なので<b>D種接地工事</b>。主幹に動作時間0.1秒以下の漏電遮断器があるので、接地抵抗は<b>500Ω以下</b>でよいです。" },
    { n: 40, cat: "diagram", lesson: "fukusen", exp: "⑩の部分は、複線図を描くと<b>4本</b>必要です。" },
    { n: 41, cat: "diagram", lesson: "construction", exp: "⑪はVVFケーブル工事で壁に付けるスイッチ。<b>埋込用の合成樹脂製スイッチボックス</b>（ハ）を使います。" },
    { n: 42, cat: "diagram", lesson: "sleeve", exp: "⑫のボックスの複線図を描くと（RASの器具は2線式）、1.6mm×2本の接続が1か所（刻印○）、3〜4本の接続が2か所（刻印小）。<b>小スリーブ3個（○1・小2）</b>のニです。" },
    { n: 43, cat: "diagram", lesson: "inspection", exp: "負荷電流は、電線をはさんではかる<b>クランプ形電流計</b>（ロ）ではかります。イ・ニは回路計など、ハは照度計です。" },
    { n: 44, cat: "diagram", lesson: "fukusen", exp: "⑭は車庫のスイッチとコンセントを1つの取付枠に付けた部分。電源の黒をスイッチとコンセントに、白をコンセントに、スイッチから電灯へ赤をつないだ<b>ハ</b>が正しい結線です。" },
    { n: 45, cat: "diagram", lesson: "sleeve", exp: "⑮は分電盤からの電線が集まるボックス。複線図を描いて本数を数えると、<b>小スリーブ4個・中スリーブ2個</b>（ハ）になります。" },
    { n: 46, cat: "diagram", lesson: "fukusen", exp: "⑯の部分は、複線図を描くと2本ずつ2系統の電線が必要。<b>2心のVVFケーブル2本</b>（ハ）です。" },
    { n: 47, cat: "diagram", lesson: "sleeve", exp: "⑰のボックスの複線図を描いて接続点ごとに本数を数えると、<b>2本用4個・4本用2個</b>（ニ）になります。" },
    { n: 48, cat: "diagram", lesson: "symbols", exp: "<b>ロ</b>のコンセントは、この配線図のどこにも使われていません。" },
    { n: 49, cat: "diagram", lesson: "symbols", exp: "イは表示灯を内蔵した3路スイッチで、この配線図では使われていません。ロ（位置表示灯内蔵・傍記H）、ハ（3路）、ニ（2極・傍記2P）は使われています。" },
    { n: 50, cat: "diagram", lesson: "construction", exp: "車庫の金属管工事はねじなし電線管（E19）です。<b>イ</b>のコネクタはこの工事で使う種類ではないので、組合せが不適切です。" }
  ]
};
