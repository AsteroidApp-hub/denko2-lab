/* 写真で覚える 工具・材料・器具図鑑のデータ
 * 写真：Wikimedia Commons（各項目の credit に作者・ライセンス・元ページ）。640px に縮小して使用。
 * fig: true のものは、自由に使える写真が見つからず、このサイトで描いた線画（assets/figs/*.svg）を使っている項目。
 * img が null のものは文字だけで説明する（写真じゅんび中）。
 * 項目の追加・修正はこのファイルを直接編集する。 */
window.PHOTO_GROUPS = {"tool": "工具", "meter": "測定器", "material": "材料", "device": "器具"};
window.PHOTO_ITEMS = [
 {
  "id": "knife",
  "name": "電工ナイフ",
  "yomi": "でんこうナイフ",
  "group": "tool",
  "use": "電線やケーブルの外側の皮（被覆）をむくナイフ。",
  "tip": "折りたたみ式の刃。ふつうのカッターナイフより刃がじょうぶ。",
  "exam": "VVFケーブルの工事で使う工具として出ます。",
  "img": "assets/photos/knife.jpg",
  "credit": {
   "artist": "shampoorobot",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Japanese_Electricians_Knife.jpg"
  }
 },
 {
  "id": "pliers",
  "name": "ペンチ",
  "yomi": "ペンチ",
  "group": "tool",
  "use": "電線を切ったり、曲げたり、ねじったりする。",
  "tip": "先が平らでギザギザ。根もとに電線を切る刃がある。",
  "exam": "電気工事でいちばんよく使う工具のひとつです。",
  "img": "assets/photos/pliers.jpg",
  "credit": {
   "artist": "Jacek Halicki",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:2023_Kombinerki_(1).jpg"
  }
 },
 {
  "id": "cablecutter",
  "name": "ケーブルカッタ",
  "yomi": "ケーブルカッタ",
  "group": "tool",
  "use": "太い電線やケーブルを切る。",
  "tip": "刃が丸くかこむような形。ペンチでは切れない太さを切る。",
  "exam": "太い電線（14mm²など）をつなぐ場所で使う工具として出ます。",
  "img": "assets/photos/cablecutter.jpg",
  "credit": {
   "artist": "OlegMITT2k",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Kaablil%C3%B5ikur.jpg"
  }
 },
 {
  "id": "boltclipper",
  "name": "ボルトクリッパ",
  "yomi": "ボルトクリッパ",
  "group": "tool",
  "use": "ボルトや太い鉄の線を切る、大きなはさみ。",
  "tip": "持ち手がとても長く、小さな力で切れる。",
  "exam": "ほかの工具と見分ける問題で、選択肢によく出ます。",
  "img": "assets/photos/boltclipper.jpg",
  "credit": {
   "artist": "Bluemel1",
   "license": "CC0",
   "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
   "page": "https://commons.wikimedia.org/wiki/File:Bolt_Cutter_Bolzenschneider.jpg"
  }
 },
 {
  "id": "hacksaw",
  "name": "金切りのこ",
  "yomi": "かなきりのこ",
  "group": "tool",
  "use": "金属管や合成樹脂管（プラスチックの管）を切るのこぎり。",
  "tip": "コの字形のわくに、細い刃をはってある。",
  "exam": "金属管・防護管（FEP）などを切る工具として出ます。",
  "img": "assets/photos/hacksaw.jpg",
  "credit": {
   "artist": "Charlie123",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/",
   "page": "https://commons.wikimedia.org/wiki/File:Hacksaw.jpg"
  }
 },
 {
  "id": "pipecutter",
  "name": "パイプカッタ",
  "yomi": "パイプカッタ",
  "group": "tool",
  "use": "金属管を切る。管のまわりをぐるぐる回して切る。",
  "tip": "円ばん形の刃を管に当てて、ねじで少しずつしめる。",
  "exam": "金属管を切る工具として出ます。合成樹脂管には「合成樹脂管用カッタ」を使います。",
  "img": "assets/photos/pipecutter.jpg",
  "credit": {
   "artist": "Jonas Bergsten",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:Pipecutter_20050728_001.jpg"
  }
 },
 {
  "id": "reamer",
  "name": "リーマ",
  "yomi": "リーマ",
  "group": "tool",
  "use": "金属管を切ったあと、切り口の内側のギザギザ（バリ）を取る。",
  "tip": "先がとがった円すい形。クリックボールという回す道具につけて使う。",
  "exam": "バリを取らないと電線の被覆がきずつくので、金属管工事で必ず使います。",
  "img": "assets/photos/reamer.jpg",
  "credit": {
   "artist": "魔私利戸",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
   "page": "https://commons.wikimedia.org/wiki/File:Taper_reamer_K-444.jpg"
  }
 },
 {
  "id": "bender",
  "name": "パイプベンダ",
  "yomi": "パイプベンダ",
  "group": "tool",
  "use": "金属管を曲げる。",
  "tip": "先が丸く曲がったフックの形で、長い柄がついている。",
  "exam": "金属管を曲げるのはパイプベンダ。硬いビニルの管（VE管）はトーチランプで温めて曲げます。",
  "img": "assets/photos/bender.jpg",
  "credit": {
   "artist": "Wikideas1",
   "license": "CC0",
   "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
   "page": "https://commons.wikimedia.org/wiki/File:Conduit_bender.webp"
  }
 },
 {
  "id": "holesaw",
  "name": "ホルソ",
  "yomi": "ホルソ",
  "group": "tool",
  "use": "分電盤などの金属の板に、大きな丸い穴をあける。",
  "tip": "つつの形でふちに刃がならび、まん中にドリルがついている。電動ドリルにつけて使う。",
  "exam": "金属板に穴をあける工具として出ます。木材にはふつう使いません。",
  "img": "assets/photos/holesaw.jpg",
  "credit": {
   "artist": "Edenblijker",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:TCT_Tungsten_Carbide_Hole_saw_with_arbor.jpg"
  }
 },
 {
  "id": "hammerdrill",
  "name": "振動ドリル",
  "yomi": "しんどうドリル",
  "group": "tool",
  "use": "コンクリートの壁や床に穴をあける。",
  "tip": "回りながら細かくたたく（振動する）ので、かたいコンクリートにも穴があく。",
  "exam": "コンクリートに下穴をあけてカールプラグを打ちこむ、という組み合わせで出ます。",
  "img": "assets/photos/hammerdrill.jpg",
  "credit": {
   "artist": "Shakespeare at en.wikipedia",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
   "page": "https://commons.wikimedia.org/wiki/File:Hammer_drill-1.jpg"
  }
 },
 {
  "id": "megger",
  "name": "絶縁抵抗計",
  "yomi": "ぜつえんていこうけい",
  "group": "meter",
  "use": "電線と地面のあいだで、電気がもれにくいか（絶縁抵抗）をはかる。メガーともいう。",
  "tip": "目もりの単位がMΩ（メガオーム）。",
  "exam": "100Vの回路なら0.1MΩ以上あれば合格。値の問題も写真の問題も出ます。",
  "img": "assets/photos/megger.jpg",
  "credit": {
   "artist": "Megger Ltd.",
   "license": "CC BY 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
   "page": "https://commons.wikimedia.org/wiki/File:MIT520_by_Megger.jpg"
  }
 },
 {
  "id": "earthtester",
  "name": "接地抵抗計",
  "yomi": "せっちていこうけい",
  "group": "meter",
  "use": "接地工事（アース）がしっかり地面につながっているか、接地抵抗をはかる。アーステスタともいう。",
  "tip": "本体のほかに、地面にさす補助の棒2本と、3本のコードがセットになっている（この写真は本体だけ）。",
  "exam": "D種接地工事は100Ω以下（0.5秒以内に切れる漏電遮断器があれば500Ω以下）。",
  "img": "assets/photos/earthtester.jpg",
  "credit": {
   "artist": "Powerfox",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Digital_Earth_resistance_tester.jpg"
  }
 },
 {
  "id": "multimeter",
  "name": "回路計（テスタ）",
  "yomi": "かいろけい",
  "group": "meter",
  "use": "電圧・電流・抵抗をはかる。電気がつながっているか（導通）も調べられる。",
  "tip": "切りかえのつまみと、赤と黒の2本の棒（テストリード）。",
  "exam": "ほかの測定器と見分ける問題でよく出ます。",
  "img": "assets/photos/multimeter.jpg",
  "credit": {
   "artist": "Islander61",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Analog_multimeter_HARTIG_%26_HELLING_VM-10K.jpg"
  }
 },
 {
  "id": "clamp",
  "name": "クランプ形電流計",
  "yomi": "クランプがたでんりゅうけい",
  "group": "meter",
  "use": "電線をはさむだけで電流をはかる。回路を切らなくてよい。",
  "tip": "先がカニのはさみのように開く。",
  "exam": "負荷電流や漏れ電流をはかる測定器として出ます。",
  "img": "assets/photos/clamp.jpg",
  "credit": {
   "artist": "Harke",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:Clampmeter_Fluke_337.jpg"
  }
 },
 {
  "id": "detector",
  "name": "検電器",
  "yomi": "けんでんき",
  "group": "meter",
  "use": "電気が来ているか（電圧がかかっているか）を、光や音で知らせる。",
  "tip": "ペンのような形。先を電線に近づけると光ったり鳴ったりする。",
  "exam": "工事の前に、電気が止まっているかを確かめるのに使います。",
  "img": "assets/photos/detector.jpg",
  "credit": {
   "artist": "Dmitry G",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
   "page": "https://commons.wikimedia.org/wiki/File:Kopp_GVD-505A_wireless_tester.JPG"
  }
 },
 {
  "id": "phase",
  "name": "検相器",
  "yomi": "けんそうき",
  "group": "meter",
  "use": "三相の3本の電線が、正しい順番（相順）でつながっているかを調べる。",
  "tip": "R・S・Tの3つの端子があり、円ばんが回る向きで順番がわかる。",
  "exam": "三相のモーターの回る向きに関係する測定器として出ます。",
  "img": "assets/photos/phase.jpg",
  "credit": {
   "artist": "Benutzer:Düsentrieb",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:Drehfeldmessgeraet.jpg"
  }
 },
 {
  "id": "wattmeter",
  "name": "電力量計",
  "yomi": "でんりょくりょうけい",
  "group": "meter",
  "use": "使った電気の量（kWh：キロワット時）をはかる。家の外にあるメーター。",
  "tip": "数字がならぶ表示と、中で回る円板（いまは電子式のスマートメーターもある）。",
  "exam": "配線図では「Wh」の記号で出ます。",
  "img": "assets/photos/wattmeter.jpg",
  "credit": {
   "artist": "OiMax",
   "license": "CC BY 2.0",
   "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
   "page": "https://commons.wikimedia.org/wiki/File:Electricity_meter_%E6%99%AE%E9%80%9A%E9%9B%BB%E5%8A%9B%E9%87%8F%E8%A8%88_A21W_%E5%A4%A7%E5%B4%8E%E9%9B%BB%E6%B0%97%E5%B7%A5%E6%A5%AD_1990%E5%B9%B4%E8%A3%BD.jpg"
  }
 },
 {
  "id": "luxmeter",
  "name": "照度計",
  "yomi": "しょうどけい",
  "group": "meter",
  "use": "場所の明るさ（照度）をはかる。単位はルクス（lx）。",
  "tip": "上に光を受ける白い丸い窓がある。画面にlx（ルクス）と出る。",
  "exam": "写真を見て名前を答える問題で出ます。絶縁抵抗計や回路計とまちがえないように。",
  "img": "assets/photos/luxmeter.jpg",
  "credit": {
   "artist": "Arthur Murray",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
   "page": "https://commons.wikimedia.org/wiki/File:DigitalLuxmetr.jpg"
  }
 },
 {
  "id": "staple",
  "name": "ステープル",
  "yomi": "ステープル",
  "group": "material",
  "use": "VVFケーブルを木の柱や板に留める。",
  "tip": "U字形の留め具。ケーブルをまたいで打ちこむ。",
  "exam": "金属管を留めるのは「サドル」。ステープルはケーブル用、と区別します。",
  "img": "assets/photos/staple.jpg",
  "credit": {
   "artist": "N yotarou",
   "license": "CC BY 2.5",
   "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
   "page": "https://commons.wikimedia.org/wiki/File:U_Shape_Insulated_Staple02.JPG"
  }
 },
 {
  "id": "switchjp",
  "name": "埋込形スイッチ（ワイドハンドル形）",
  "yomi": "うめこみがたスイッチ",
  "group": "device",
  "use": "照明をつけたり消したりする。壁にうめこんで取り付ける。",
  "tip": "押すところ（ハンドル）が大きく、押しやすい。",
  "exam": "スイッチは傍記（記号の横の文字）で種類が変わります。3＝3路、H＝位置表示灯、L＝確認表示灯など。",
  "img": "assets/photos/switchjp.jpg",
  "credit": {
   "artist": "YDK1122",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Switch_3642759.jpg"
  }
 },
 {
  "id": "outlet_e",
  "name": "接地端子付コンセント",
  "yomi": "せっちたんしつきコンセント",
  "group": "device",
  "use": "電子レンジや洗濯機などの、アース線をつなぐためのコンセント。",
  "tip": "差しこみ口の下に、アース線をねじでとめる端子がある。",
  "exam": "図記号の傍記は「ET」。接地極付（差しこみ口にアースの穴がある）は「E」で、ちがいがよく出ます。",
  "img": "assets/photos/outlet_e.jpg",
  "credit": {
   "artist": "Fg2",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:OutletGround.jpg"
  }
 },
 {
  "id": "outletjp",
  "name": "200V用コンセント",
  "yomi": "200ボルトようコンセント",
  "group": "device",
  "use": "エアコンなど200Vで動く機器をつなぐ。",
  "tip": "100V用とは穴の形がちがうので、まちがえて差しこめない。",
  "exam": "傍記の「20A250V」「E」などから、写真の形を選ぶ問題が出ます。",
  "img": "assets/photos/outletjp.jpg",
  "credit": {
   "artist": "Fsk-goto",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Japanese_air_conditioner_electrical_outlet_200v.jpg"
  }
 },
 {
  "id": "hikkake",
  "name": "引掛シーリング",
  "yomi": "ひっかけシーリング",
  "group": "device",
  "use": "天井に取り付けて、照明器具をひねって取り付けられるようにする。",
  "tip": "天井につける平たい器具。角形（左）と丸形（右）がある。",
  "exam": "図記号は、四角の中に（ ）が角形です。",
  "img": "assets/photos/hikkake.jpg",
  "credit": {
   "artist": "Ichitaro",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:JPCeilingRosette_Variation_1.jpg"
  }
 },
 {
  "id": "pendant",
  "name": "ペンダント",
  "yomi": "ペンダント",
  "group": "device",
  "use": "天井からコードやくさりでつり下げる照明。",
  "tip": "天井から下にぶら下がっている。",
  "exam": "図記号は、丸の中に横線（⊖）です。",
  "img": "assets/photos/pendant.jpg",
  "credit": {
   "artist": "JimboGimmeJoe",
   "license": "CC BY 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Inverted_pendant_light.jpg"
  }
 },
 {
  "id": "downlight",
  "name": "ダウンライト",
  "yomi": "ダウンライト",
  "group": "device",
  "use": "天井にうめこむ照明。",
  "tip": "天井の面から出っぱらず、穴の中に光る部分がある。",
  "exam": "図記号は、丸の中に「DL」です。",
  "img": "assets/photos/downlight.jpg",
  "credit": {
   "artist": "Barbetrukitos",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Instalacion_Downlight_por_LED.jpg"
  }
 },
 {
  "id": "motion",
  "name": "人感センサ付スイッチ",
  "yomi": "じんかんセンサつきスイッチ",
  "group": "device",
  "use": "人が近づくと、自動で照明をつける。",
  "tip": "スイッチの上に、人を見つけるセンサの窓がある。",
  "exam": "まわりの明るさで自動でつくのは「自動点滅器」。人で反応するか、明るさで反応するかを区別します。",
  "img": "assets/photos/motion.jpg",
  "credit": {
   "artist": "Z22",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:Light_switch_with_passive_infrared_sensor.jpg"
  }
 },
 {
  "id": "led",
  "name": "LED電球",
  "yomi": "エルイーディーでんきゅう",
  "group": "device",
  "use": "電球の形をしたLEDの照明。",
  "tip": "中に小さなLEDの粒がならんでいる。白熱電球より電気が少なくてすみ、長もちする。",
  "exam": "白熱電球とくらべて、同じ明るさなら消費電力が小さいことが出ます。",
  "img": "assets/photos/led.jpg",
  "credit": {
   "artist": "Loadmaster (David R. Tribble) This image was made by Loadmas",
   "license": "CC BY-SA 4.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
   "page": "https://commons.wikimedia.org/wiki/File:LED-E27-Light-Bulb-1134.jpg"
  }
 },
 {
  "id": "mcb",
  "name": "配線用遮断器（ブレーカ）",
  "yomi": "はいせんようしゃだんき",
  "group": "device",
  "use": "電気が流れすぎたとき（過電流）に、自動で電気を切る。",
  "tip": "レバーで入・切をする。この写真は「ノーヒューズブレーカ」と書かれた3極のもの。",
  "exam": "図記号は「B」。200Vの回路では2極とも過電流をはかる「2P2E」を使います。",
  "img": "assets/photos/mcb.jpg",
  "credit": {
   "artist": "MebaMCB China",
   "license": "CC0",
   "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
   "page": "https://commons.wikimedia.org/wiki/File:Circuit_Breaker_2.png"
  }
 },
 {
  "id": "elcb",
  "name": "漏電遮断器",
  "yomi": "ろうでんしゃだんき",
  "group": "device",
  "use": "電気がもれた（漏電）とき、自動で電気を切る。",
  "tip": "テストボタン（この写真の「T」）があり、押すと動くか確かめられる。",
  "exam": "図記号は「E」。テストボタンがあるかどうかで配線用遮断器と見分けます。",
  "img": "assets/photos/elcb.jpg",
  "credit": {
   "artist": "Jimbob82 (at en.wikipedia.org)",
   "license": "Public domain",
   "licenseUrl": "",
   "page": "https://commons.wikimedia.org/wiki/File:Residual_current_device_2pole.jpg"
  }
 },
 {
  "id": "motor",
  "name": "三相誘導電動機",
  "yomi": "さんそうゆうどうでんどうき",
  "group": "device",
  "use": "三相200Vで回るモーター。ポンプや送風機に使う。",
  "tip": "金属のつつの形で、外側にひれ（冷やすための羽）がある。",
  "exam": "3本のうち2本をつなぎかえると逆に回る。回る速さは周波数に比例する、がよく出ます。",
  "img": "assets/photos/motor.jpg",
  "credit": {
   "artist": "Zureks",
   "license": "CC BY-SA 3.0",
   "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
   "page": "https://commons.wikimedia.org/wiki/File:Silniki_by_Zureks.jpg"
  }
 },
 {
  "id": "crimper",
  "name": "リングスリーブ用圧着工具",
  "yomi": "リングスリーブようあっちゃくこうぐ",
  "group": "tool",
  "use": "リングスリーブをしめつけて（圧着して）、電線どうしをつなぐ。",
  "tip": "柄が黄色と決まっている。「特小・小・中・大」の穴（ダイス）がある。",
  "exam": "技能試験でも使う、いちばん大事な工具のひとつです。",
  "img": "assets/figs/crimper.svg",
  "fig": true
 },
 {
  "id": "stripper",
  "name": "VVFケーブル用ストリッパ",
  "yomi": "VVFケーブルようストリッパ",
  "group": "tool",
  "use": "VVFケーブルの外側の皮と、中の電線の皮を、かんたんにむく。",
  "tip": "電線の太さに合わせた穴がいくつもある。",
  "exam": "VVFケーブル工事で使う工具として出ます。",
  "img": "assets/figs/stripper.svg",
  "fig": true
 },
 {
  "id": "torch",
  "name": "ガストーチランプ",
  "yomi": "ガストーチランプ",
  "group": "tool",
  "use": "硬いビニルの管（VE管）を火で温めて、やわらかくして曲げる。",
  "tip": "ガスのボンベに、火の出る口がついている。",
  "exam": "VE管を曲げるのはトーチランプ。金属管を曲げるパイプベンダと区別します。",
  "img": "assets/figs/torch.svg",
  "fig": true
 },
 {
  "id": "knockout",
  "name": "ノックアウトパンチャ",
  "yomi": "ノックアウトパンチャ",
  "group": "tool",
  "use": "分電盤などの金属の箱に、丸い穴をあける。",
  "tip": "上下の型ではさんで、ねじや油圧で穴をぬく。",
  "exam": "金属製キャビネットの穴あけ工具として出ます。",
  "img": "assets/figs/knockout.svg",
  "fig": true
 },
 {
  "id": "sleeve",
  "name": "リングスリーブ",
  "yomi": "リングスリーブ",
  "group": "material",
  "use": "電線どうしをつなぐ、小さな金属のつつ。圧着工具でしめつける。",
  "tip": "大きさは小・中・大。つないだあとに「○・小・中・大」の刻印がつく。",
  "exam": "1.6mmが2本なら小スリーブで刻印は「○」。数と刻印を答える問題が毎回出ます。",
  "img": "assets/figs/sleeve.svg",
  "fig": true
 },
 {
  "id": "wago",
  "name": "差込形コネクタ",
  "yomi": "さしこみがたコネクタ",
  "group": "material",
  "use": "電線を差しこむだけでつなげる。",
  "tip": "差しこみ口の数（2本用・3本用・4本用…）で種類がちがう。",
  "exam": "写真の差しこみ口の数を数えて、組み合わせを選ぶ問題が毎回出ます。",
  "img": "assets/figs/wago.svg",
  "fig": true
 },
 {
  "id": "vvf",
  "name": "VVFケーブル",
  "yomi": "ブイブイエフケーブル",
  "group": "material",
  "use": "家の中の配線でいちばん使うケーブル。",
  "tip": "灰色で平たい。中に2本か3本の電線（黒・白・赤）が入っている。",
  "exam": "配線図の「VVF1.6-2C」は、太さ1.6mmで2本の電線という意味です。",
  "img": "assets/figs/vvf.svg",
  "fig": true
 },
 {
  "id": "emt",
  "name": "ねじなし電線管とボックスコネクタ",
  "yomi": "ねじなしでんせんかん",
  "group": "material",
  "use": "電線を守る金属の管。ねじを切らずに、止めねじでつなぐ。",
  "tip": "ボックスコネクタの止めねじは、頭がねじ切れるまでしめる。",
  "exam": "配線図の「E19」「E25」などはねじなし電線管。使う材料を選ぶ問題が出ます。",
  "img": "assets/figs/emt.svg",
  "fig": true
 },
 {
  "id": "pf",
  "name": "PF管（合成樹脂製可とう電線管）",
  "yomi": "ピーエフかん",
  "group": "material",
  "use": "自由に曲げられる、プラスチックの管。",
  "tip": "表面がじゃばらになっている。",
  "exam": "PF管をボックスにつなぐのは「PF管用ボックスコネクタ」です。",
  "img": "assets/figs/pf.svg",
  "fig": true
 },
 {
  "id": "ve",
  "name": "硬質ポリ塩化ビニル電線管（VE管）とTSカップリング",
  "yomi": "こうしつポリえんかビニルでんせんかん",
  "group": "material",
  "use": "かたいビニルの管。TSカップリングに接着剤をぬってつなぐ。",
  "tip": "灰色のまっすぐな管。曲げるときはトーチランプで温める。",
  "exam": "TSカップリングは、VE管どうしをつなぐ材料として出ます。",
  "img": "assets/figs/ve.svg",
  "fig": true
 },
 {
  "id": "jbox",
  "name": "VVF用ジョイントボックス",
  "yomi": "ブイブイエフようジョイントボックス",
  "group": "material",
  "use": "VVFケーブルをつないだところにかぶせて守る。",
  "tip": "すきとおったプラスチックのカバー。",
  "exam": "図記号は、斜線の入った丸です。",
  "img": "assets/figs/jbox.svg",
  "fig": true
 },
 {
  "id": "outletbox",
  "name": "アウトレットボックス",
  "yomi": "アウトレットボックス",
  "group": "material",
  "use": "金属管の工事で、電線をつなぐところやスイッチの裏に使う金属の箱。",
  "tip": "四角や八角形の金属の箱で、丸い穴（ノックアウト）がある。",
  "exam": "図記号の□（ジョイントボックス）の写真として、フタ付きの金属ボックスが出ます。",
  "img": "assets/figs/outletbox.svg",
  "fig": true
 },
 {
  "id": "contactor",
  "name": "電磁開閉器",
  "yomi": "でんじかいへいき",
  "group": "device",
  "use": "モーターを入れたり切ったりし、流れすぎたら自動で切る。",
  "tip": "上が電磁接触器、下が熱動継電器（サーマルリレー）の2段になっている。",
  "exam": "下の部分（熱動継電器）の役目を答える問題が出ます。",
  "img": "assets/figs/contactor.svg",
  "fig": true
 },
 {
  "id": "pvccutter",
  "name": "合成樹脂管用カッタ",
  "yomi": "ごうせいじゅしかんようカッタ",
  "group": "tool",
  "use": "硬質ポリ塩化ビニル電線管（VE管）を切る。",
  "tip": "はさみのような形で、半円の刃で管をはさんで切る。",
  "exam": "VE管の工事で使う工具として出ます。金属管には使いません。",
  "img": "assets/figs/pvccutter.svg",
  "fig": true
 },
 {
  "id": "fishtape",
  "name": "呼び線挿入器",
  "yomi": "よびせんそうにゅうき",
  "group": "tool",
  "use": "管の中に先に通しておき、反対側で電線を引っかけて管の中に引っぱり入れる。",
  "tip": "丸い輪のケースに、細くて長いワイヤが巻いてある。先に金具が付いている。",
  "exam": "管の工事（PF管・金属管など）で使う工具として出ます。",
  "img": "assets/figs/fishtape.svg",
  "fig": true
 },
 {
  "id": "tensioner",
  "name": "張線器",
  "yomi": "ちょうせんき",
  "group": "tool",
  "use": "架空の電線やメッセンジャワイヤのたるみを取る。",
  "tip": "電線をはさむ金具と、ワイヤを巻きとるハンドルがある。シメラーともいう。",
  "exam": "「たるみを取る作業と張線器」の組合せで出ます。",
  "img": "assets/figs/tensioner.svg",
  "fig": true
 },
 {
  "id": "capacitor",
  "name": "低圧進相コンデンサ",
  "yomi": "ていあつしんそうコンデンサ",
  "group": "device",
  "use": "電動機と並列につないで、回路の力率をよくする。",
  "tip": "灰色の四角い箱の上に、電線をつなぐ端子が3つ（三相用）ある。容量はμF（マイクロファラド）で書かれている。",
  "exam": "写真で名前や使いみちを答える問題がよく出ます。手元開閉器の負荷側に、電動機と並列につなぎます。",
  "img": "assets/figs/capacitor.svg",
  "fig": true
 }
];
