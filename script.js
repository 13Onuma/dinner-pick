
/* ========================================
   01. DISH DATA
======================================== */

const dishes = {
    
"揚げ物": [
    "鶏の唐揚げ", "チキン南蛮", "とんかつ", "メンチカツ", "アジフライ",
    "エビフライ", "コロッケ", "春巻き", "天ぷら", "油淋鶏",
    "カキフライ", "ささみチーズフライ", "ハムカツ", "イカリング", "ポテトフライ",
    "ごぼうの唐揚げ", "揚げ出し豆腐", "チーズ春巻き", "鶏むね肉のフライ", "白身魚フライ",
    "かぼちゃコロッケ", "れんこんのはさみ揚げ", "豚肉の串カツ", "エビの天ぷら", "鶏皮の唐揚げ",
    "チーズカツ", "さつまいも天ぷら", "イワシフライ", "揚げ餃子", "ポテトコロッケ",

    "鶏むね肉のチーズカツ",
    "豚肉の梅しそ巻きフライ",
    "厚揚げの肉巻きフライ",
    "ごぼうの唐揚げ",
    "長芋の磯辺揚げ",
    "カニカマのチーズ春巻き",
    "アスパラの豚巻きフライ",
    "エリンギのフライ",
    "カリフラワーのフリット",
    "さつまいもの天ぷら",
    "ちくわのチーズ揚げ",
    "はんぺんの明太揚げ",
    "イカリングフライ",
    "タコの唐揚げ",
    "鮭の竜田揚げ",
    "ブロッコリーの唐揚げ",
    "餃子の皮チップス",
    "えのきのカリカリ揚げ",
    "鶏皮のパリパリ揚げ"
],


    
"焼き物": [
    "ハンバーグ", "生姜焼き", "照り焼きチキン", "焼き鳥", "餃子",
    "サバの塩焼き", "鮭の塩焼き", "豚キムチ焼き", "ホッケの塩焼き", "鶏の味噌焼き",
    "豚バラのネギ塩焼き", "チキンステーキ", "お好み焼き", "チヂミ", "たこ焼き",
    "ピーマンの肉詰め", "鮭のムニエル", "ポークソテー", "鶏つくね", "焼きナス",
    "厚揚げの味噌焼き", "サンマの塩焼き", "ブリの照り焼き", "プルコギ", "タンドリーチキン",
    "ホイル焼き", "焼きそば", "ねぎ焼き", "豚ロースの味噌焼き", "ガーリックチキン",

    "豚バラの味噌焼き",
    "鶏もも肉の塩麹焼き",
    "鮭のバター醤油焼き",
    "サバの味噌焼き",
    "鶏むね肉のガーリック焼き",
    "豚ロースの生姜焼き",
    "厚切りベーコンステーキ",
    "牛肉のガーリックペッパー焼き",
    "さわらの西京焼き",
    "アジの開き焼き",
    "イカの姿焼き",
    "ホタテのバター焼き",
    "エビの塩焼き",
    "長芋のバター醤油焼き",
    "しいたけのチーズ焼き",
    "ズッキーニのチーズ焼き",
    "豆腐の照り焼きステーキ",
    "厚揚げのねぎ味噌焼き",
    "鶏手羽先の塩焼き",
    "豚肉のチーズ焼き"
],


   
"炒め物": [
    "野菜炒め", "回鍋肉", "青椒肉絲", "麻婆豆腐", "ニラレバ炒め",
    "豚キムチ", "肉野菜炒め", "鶏肉とピーマンの炒め物", "牛肉と玉ねぎの甘辛炒め", "もやし炒め",
    "チャプチェ", "チンジャオロース", "エビチリ", "エビマヨ", "鶏肉のカシューナッツ炒め",
    "きのこのバター炒め", "ほうれん草とベーコンの炒め物", "豚バラキャベツ炒め", "ナス味噌炒め", "ゴーヤチャンプルー",
    "豆腐チャンプルー", "牛肉とニンニクの芽炒め", "鶏肉の塩炒め", "小松菜と卵の炒め物", "ジャーマンポテト",
    "ビーフン炒め", "キムチチャーハン", "カニカマ卵炒め", "豚肉と白菜の炒め物", "鶏肉とブロッコリーの炒め物",

    "豚肉とピーマンの味噌炒め",
    "鶏肉とナスの甘辛炒め",
    "牛肉とごぼうのきんぴら炒め",
    "豚バラとニラのスタミナ炒め",
    "鶏肉としめじのバター醤油炒め",
    "エビとブロッコリーの塩炒め",
    "豚肉とキャベツのオイスター炒め",
    "厚揚げと小松菜の炒め物",
    "鮭と野菜のバター炒め",
    "豚肉とれんこんの甘辛炒め",
    "鶏むね肉とアスパラの炒め物",
    "牛肉ときのこのオイスター炒め",
    "もやしと卵の中華炒め",
    "ナスとひき肉のピリ辛炒め",
    "豚肉と長ねぎの塩だれ炒め",
    "イカとセロリの中華炒め",
    "じゃがいもとベーコンのカレー炒め",
    "鶏肉とパプリカの彩り炒め",
    "豆腐とキムチの炒め物",
    "豚こまと玉ねぎのポン酢炒め"
],


    
"蒸し物": [
    "茶碗蒸し", "蒸し鶏", "シュウマイ", "蒸し餃子", "豚肉のせいろ蒸し",
    "鮭の酒蒸し", "タラの野菜蒸し", "鶏肉の中華蒸し", "蒸しナス", "キャベツと豚肉の蒸し物",
    "白菜と豚バラの重ね蒸し", "温野菜", "ブロッコリーの温野菜", "じゃがいもの蒸し物", "さつまいもの蒸し物",
    "肉まん", "小籠包", "蒸しパン", "鶏肉ときのこの蒸し物", "豆腐の蒸し物",
    "白身魚の酒蒸し", "エビの中華蒸し", "もやしと豚肉のレンジ蒸し", "ナスと豚肉のレンジ蒸し", "鶏むね肉のレンジ蒸し",
    "白菜のミルフィーユ蒸し", "きのこのホイル蒸し", "かぼちゃの蒸し物", "蒸し卵", "豚肉と豆腐の蒸し物",

    "鶏肉とキャベツの塩蒸し",
    "豚バラとえのきのレンジ蒸し",
    "鮭ときのこのバター蒸し",
    "鶏ささみの梅しそ蒸し",
    "タラと白菜の中華蒸し",
    "アサリの酒蒸し",
    "エビとブロッコリーの蒸し物",
    "豚肉とナスの重ね蒸し",
    "鶏団子と春雨の蒸し物",
    "豆腐とひき肉の中華蒸し",
    "かぼちゃと鶏肉の蒸し煮",
    "豚肉とレタスのレンジ蒸し",
    "鶏むね肉のネギだれ蒸し",
    "キャベツとツナのレンジ蒸し",
    "じゃがいもとベーコンの蒸し物",
    "白身魚の野菜あんかけ蒸し",
    "さつまいもとりんごの蒸し物",
    "厚揚げと野菜のせいろ蒸し",
    "豚肉と豆苗のレンジ蒸し",
    "鶏肉とれんこんの蒸し物"
],


    
"煮物": [
    "肉じゃが", "筑前煮", "豚の角煮", "大根と鶏肉の煮物", "ぶり大根",
    "さばの味噌煮", "カレイの煮付け", "牛すじ煮込み", "ロールキャベツ", "おでん",
    "かぼちゃの煮物", "ひじきの煮物", "切り干し大根", "厚揚げと大根の煮物", "鶏大根",
    "手羽元のさっぱり煮", "麻婆春雨", "白菜と豚肉の煮込み", "トマト煮込みハンバーグ", "ビーフシチュー",
    "クリームシチュー", "ポトフ", "ミートボールのトマト煮", "豆腐とひき肉の煮物", "里芋の煮っころがし",
    "なすの煮浸し", "厚揚げの煮物", "鶏肉とじゃがいもの煮物", "豚バラ大根", "キムチチゲ",

    "鶏手羽元と卵の甘辛煮",
    "豚肉とごぼうのしぐれ煮",
    "鮭と大根の煮物",
    "牛肉と豆腐のすき煮",
    "厚揚げと小松菜の煮浸し",
    "白菜とツナの煮物",
    "鶏肉とれんこんの煮物",
    "さつまいもの甘煮",
    "大根と厚揚げの味噌煮",
    "豚バラとこんにゃくの煮物",
    "タラの生姜煮",
    "手羽先の黒酢煮",
    "ひき肉とかぼちゃのそぼろ煮",
    "高野豆腐の含め煮",
    "なすとひき肉の煮物",
    "鶏肉ときのこのクリーム煮",
    "牛肉と大根の韓国風煮込み",
    "里芋とイカの煮物",
    "厚揚げと豚肉の甘辛煮",
    "キャベツとベーコンのトマト煮"
],


    
"ダイエット料理": [
    "鶏むね肉の蒸し鶏", "鶏むね肉のサラダ", "サラダチキン", "豆腐ハンバーグ", "おからハンバーグ",
    "鶏ひき肉のつくね", "豚しゃぶサラダ", "鶏ささみの梅しそ焼き", "鮭のホイル焼き", "タラの蒸し焼き",
    "白身魚の煮付け", "マグロとアボカドのサラダ", "海鮮サラダ", "豆腐とわかめのサラダ", "ブロッコリーと卵のサラダ",
    "きのこのマリネ", "野菜たっぷりスープ", "ミネストローネ", "具だくさん味噌汁", "鶏団子スープ",
    "豆腐チゲ", "白菜と鶏肉のスープ", "もやしと豚肉の蒸し料理", "キャベツと鶏むね肉の蒸し料理", "豆腐ステーキ",
    "厚揚げと野菜の炒め物", "しらたきチャプチェ", "こんにゃくのピリ辛炒め", "鶏むね肉のネギ塩焼き", "豚ヒレ肉のソテー",

    "鶏むね肉とブロッコリーの蒸し料理",
    "豆腐とツナのヘルシーサラダ",
    "ささみときゅうりの梅和え",
    "豚しゃぶと白菜のポン酢和え",
    "白身魚のレモン蒸し",
    "鮭と野菜のレンジ蒸し",
    "鶏ひき肉と豆腐のつくね",
    "きのことほうれん草のおひたし",
    "キャベツと卵のヘルシー炒め",
    "しらたきのチャプチェ風",
    "鶏むね肉のトマト煮",
    "豆腐とわかめの中華スープ",
    "えびとアボカドのサラダ",
    "蒸し鶏と豆苗のサラダ",
    "豚ヒレ肉と野菜の蒸し料理",
    "厚揚げと白菜のヘルシー煮",
    "タラときのこのホイル蒸し",
    "オクラと納豆のねばねば和え",
    "鶏ささみとブロッコリーの和え物",
    "野菜たっぷり豆腐スープ"
],


    "麺類": [
        "醤油ラーメン", "味噌ラーメン", "塩ラーメン", "焼きそば",
        "ソース焼きそば", "塩焼きそば", "ナポリタン", "カルボナーラ",
        "ペペロンチーノ", "ミートソースパスタ", "和風きのこパスタ",
        "明太子パスタ", "冷やし中華", "ざるそば", "かけそば",
        "焼きうどん", "肉うどん", "カレーうどん", "釜玉うどん",
        "明太クリームうどん", "冷やしうどん", "担々麺",
        "ジャージャー麺", "ビビン麺", "フォー", "ビーフン",
        "ちゃんぽん", "皿うどん", "ペンネアラビアータ", "焼きラーメン"
    ],

    
"丼もの": [
    "親子丼", "牛丼", "豚丼", "カツ丼", "天丼",
    "海鮮丼", "ネギトロ丼", "マグロ丼", "サーモン丼", "ロコモコ丼",
    "タコライス", "ビビンバ", "中華丼", "麻婆丼", "天津飯",
    "チャーシュー丼", "焼き鳥丼", "そぼろ丼", "三色丼", "鶏照り焼き丼",
    "豚キムチ丼", "ガパオライス", "カレー丼", "オムライス", "ハヤシライス",
    "ドライカレー", "ステーキ丼", "豚角煮丼", "唐揚げ丼", "野菜あんかけ丼",

    "ねぎ塩豚丼",
    "温玉牛カルビ丼",
    "鶏そぼろ温玉丼",
    "焼肉ビビンバ丼",
    "サバ味噌煮丼",
    "鮭フレークといくらの親子丼",
    "エビマヨ丼",
    "豚バラおろしポン酢丼",
    "鶏肉の甘酢あんかけ丼",
    "厚揚げの照り焼き丼",
    "牛肉とごぼうのしぐれ丼",
    "豚肉とナスの味噌丼",
    "キーマカレー丼",
    "ネギトロアボカド丼",
    "チキン南蛮丼",
    "ローストビーフ丼",
    "麻婆茄子丼",
    "豚しゃぶおろし丼",
    "海老天とじ丼",
    "鶏肉の塩だれ丼"
],


   
"鍋料理": [
    "寄せ鍋", "キムチ鍋", "豆乳鍋", "水炊き", "すき焼き",
    "しゃぶしゃぶ", "もつ鍋", "ちゃんこ鍋", "味噌鍋", "塩ちゃんこ鍋",
    "鶏白湯鍋", "豚バラ白菜鍋", "トマト鍋", "カレー鍋", "坦々鍋",
    "石狩鍋", "牡蠣鍋", "あんこう鍋", "きりたんぽ鍋", "鴨鍋",
    "おでん鍋", "湯豆腐", "ミルフィーユ鍋", "レモン鍋", "韓国風プデチゲ",
    "チーズタッカルビ鍋", "餃子鍋", "肉団子鍋", "豚しゃぶ鍋", "鶏だんご鍋",

    "塩レモン鶏鍋",
    "豚肉と水菜のはりはり鍋",
    "海鮮豆乳鍋",
    "鶏肉と白菜の柚子鍋",
    "牛すき焼き風鍋",
    "豚バラと大根のみぞれ鍋",
    "鶏つくねとごぼうの鍋",
    "鮭ときのこの味噌バター鍋",
    "エビとホタテの海鮮鍋",
    "白菜と豚肉の塩鍋",
    "トマトチーズ鍋",
    "鶏肉と長ねぎの生姜鍋",
    "豚キムチチーズ鍋",
    "鶏肉と豆腐の白だし鍋",
    "きのこたっぷり鍋",
    "牛肉と春菊のすき煮鍋",
    "タラとあさりの海鮮鍋",
    "鶏手羽元のコラーゲン鍋",
    "豚肉とレタスのしゃぶしゃぶ鍋",
    "カレーうどん鍋"
],

};


/* ========================================
   02. MAIN INGREDIENT DATA
======================================== */

const ingredientOptions = [
    "鶏肉", "豚肉", "牛肉", "ひき肉",
    "魚", "エビ・イカ", "卵", "豆腐", "チーズ",
    "玉ねぎ", "キャベツ", "白菜", "にんじん",
    "じゃがいも", "大根", "もやし", "ピーマン",
    "なす", "きのこ", "ブロッコリー", "ほうれん草"
];

const mainIngredientOverrides = {
    "ハンバーグ": ["牛肉", "ひき肉", "玉ねぎ", "卵"],
    "メンチカツ": ["牛肉", "豚肉", "ひき肉", "玉ねぎ"],
    "コロッケ": ["じゃがいも"],
    "ポテトコロッケ": ["じゃがいも"],
    "春巻き": ["豚肉", "キャベツ", "にんじん"],
    "天ぷら": ["エビ・イカ"],
    "揚げ出し豆腐": ["豆腐"],
    "チーズ春巻き": ["チーズ"],
    "かぼちゃコロッケ": [],
    "れんこんの挟み揚げ": ["ひき肉"],
    "チーズカツ": ["豚肉", "チーズ"],
    "揚げ餃子": ["豚肉", "キャベツ"],
    "餃子": ["豚肉", "キャベツ"],
    "お好み焼き": ["豚肉", "キャベツ", "卵"],
    "チヂミ": ["卵"],
    "たこ焼き": ["魚", "卵"],
    "ピーマンの肉詰め": ["ひき肉", "ピーマン"],
    "鶏つくね": ["鶏肉", "ひき肉"],
    "ホイル焼き": ["魚", "きのこ"],
    "野菜炒め": ["キャベツ", "にんじん", "もやし"],
    "回鍋肉": ["豚肉", "キャベツ"],
    "青椒肉絲": ["牛肉", "ピーマン"],
    "チンジャオロース": ["牛肉", "ピーマン"],
    "麻婆豆腐": ["豆腐", "ひき肉"],
    "ニラレバ炒め": ["豚肉"],
    "肉野菜炒め": ["豚肉", "キャベツ", "にんじん"],
    "チャプチェ": ["牛肉", "にんじん", "ピーマン"],
    "エビマヨ": ["エビ・イカ"],
    "ゴーヤチャンプルー": ["豚肉", "豆腐", "卵"],
    "豆腐チャンプルー": ["豆腐", "卵"],
    "ジャーマンポテト": ["じゃがいも"],
    "キムチチャーハン": ["豚肉", "卵"],
    "カニカマ卵炒め": ["卵"],
    "茶碗蒸し": ["卵"],
    "シュウマイ": ["豚肉", "ひき肉", "玉ねぎ"],
    "蒸し餃子": ["豚肉", "キャベツ"],
    "豚肉のせいろ蒸し": ["豚肉", "キャベツ"],
    "温野菜": ["ブロッコリー", "にんじん", "じゃがいも"],
    "肉まん": ["豚肉", "ひき肉"],
    "小籠包": ["豚肉", "ひき肉"],
    "蒸しパン": ["卵"],
    "豆腐の蒸し物": ["豆腐"],
    "白菜のミルフィーユ蒸し": ["豚肉", "白菜"],
    "蒸し卵": ["卵"],
    "肉じゃが": ["牛肉", "豚肉", "じゃがいも", "玉ねぎ"],
    "筑前煮": ["鶏肉", "にんじん", "大根"],
    "ロールキャベツ": ["ひき肉", "キャベツ"],
    "おでん": ["大根", "卵", "豆腐"],
    "ひじきの煮物": ["にんじん"],
    "切り干し大根": ["大根", "にんじん"],
    "麻婆春雨": ["豚肉", "ひき肉"],
    "トマト煮込みハンバーグ": ["牛肉", "ひき肉", "玉ねぎ"],
    "ビーフシチュー": ["牛肉", "にんじん", "じゃがいも"],
    "クリームシチュー": ["鶏肉", "にんじん", "じゃがいも"],
    "ポトフ": ["豚肉", "キャベツ", "にんじん", "じゃがいも"],
    "ミートボールのトマト煮": ["ひき肉"],
    "里芋の煮っころがし": [],
    "なすの煮浸し": ["なす"],
    "厚揚げの煮物": ["豆腐"],
    "キムチチゲ": ["豚肉", "豆腐"],
    "豆腐ハンバーグ": ["豆腐", "鶏肉", "ひき肉"],
    "おからハンバーグ": ["ひき肉"],
    "豚しゃぶサラダ": ["豚肉"],
    "海鮮サラダ": ["魚", "エビ・イカ"],
    "ブロッコリーと卵のサラダ": ["ブロッコリー", "卵"],
    "ミネストローネ": ["玉ねぎ", "にんじん"],
    "鶏団子スープ": ["鶏肉", "ひき肉"],
    "豆腐チゲ": ["豆腐", "豚肉"],
    "具だくさん味噌汁": ["豆腐"],
    "醤油ラーメン": ["豚肉", "卵"],
    "味噌ラーメン": ["豚肉", "もやし"],
    "塩ラーメン": ["鶏肉", "卵"],
    "焼きそば": ["豚肉", "キャベツ"],
    "ソース焼きそば": ["豚肉", "キャベツ"],
    "塩焼きそば": ["豚肉", "キャベツ"],
    "ナポリタン": ["玉ねぎ", "ピーマン"],
    "カルボナーラ": ["卵", "チーズ"],
    "ペペロンチーノ": [],
    "ミートソースパスタ": ["牛肉", "ひき肉", "玉ねぎ"],
    "和風きのこパスタ": ["きのこ"],
    "明太子パスタ": ["魚"],
    "冷やし中華": ["卵", "豚肉"],
    "ざるそば": [],
    "かけそば": [],
    "焼きうどん": ["豚肉", "キャベツ"],
    "肉うどん": ["牛肉"],
    "カレーうどん": ["豚肉", "牛肉"],
    "釜玉うどん": ["卵"],
    "明太クリームうどん": ["魚", "チーズ"],
    "担々麺": ["豚肉", "ひき肉"],
    "ジャージャー麺": ["豚肉", "ひき肉"],
    "ビビン麺": ["豚肉", "卵"],
    "フォー": ["鶏肉"],
    "ちゃんぽん": ["豚肉", "エビ・イカ", "キャベツ"],
    "皿うどん": ["豚肉", "エビ・イカ", "キャベツ"],
    "親子丼": ["鶏肉", "卵"],
    "牛丼": ["牛肉", "玉ねぎ"],
    "豚丼": ["豚肉", "玉ねぎ"],
    "カツ丼": ["豚肉", "卵"],
    "天丼": ["エビ・イカ"],
    "海鮮丼": ["魚", "エビ・イカ"],
    "ネギトロ丼": ["魚"],
    "マグロ丼": ["魚"],
    "サーモン丼": ["魚"],
    "ロコモコ丼": ["牛肉", "ひき肉", "卵"],
    "タコライス": ["牛肉", "ひき肉", "チーズ"],
    "ビビンバ": ["牛肉", "卵", "にんじん"],
    "中華丼": ["豚肉", "エビ・イカ", "白菜"],
    "麻婆丼": ["豆腐", "ひき肉"],
    "天津飯": ["卵"],
    "チャーシュー丼": ["豚肉"],
    "焼き鳥丼": ["鶏肉"],
    "そぼろ丼": ["鶏肉", "ひき肉", "卵"],
    "三色丼": ["鶏肉", "ひき肉", "卵"],
    "鶏照り焼き丼": ["鶏肉"],
    "豚キムチ丼": ["豚肉"],
    "ガパオライス": ["鶏肉", "ひき肉"],
    "カレー丼": ["豚肉", "牛肉"],
    "オムライス": ["卵", "鶏肉"],
    "ハヤシライス": ["牛肉", "玉ねぎ"],
    "ドライカレー": ["牛肉", "豚肉", "ひき肉"],
    "ステーキ丼": ["牛肉"],
    "豚角煮丼": ["豚肉"],
    "唐揚げ丼": ["鶏肉"],
    "野菜あんかけ丼": ["白菜", "にんじん"],
    "寄せ鍋": ["鶏肉", "魚", "エビ・イカ", "白菜"],
    "キムチ鍋": ["豚肉", "豆腐", "白菜"],
    "豆乳鍋": ["鶏肉", "豚肉", "豆腐"],
    "水炊き": ["鶏肉", "白菜"],
    "すき焼き": ["牛肉", "豆腐", "白菜"],
    "しゃぶしゃぶ": ["豚肉", "牛肉"],
    "もつ鍋": ["豚肉", "キャベツ"],
    "ちゃんこ鍋": ["鶏肉", "豚肉", "白菜"],
    "味噌鍋": ["豚肉", "白菜"],
    "塩ちゃんこ鍋": ["鶏肉", "豚肉"],
    "鶏白湯鍋": ["鶏肉"],
    "豚バラ白菜鍋": ["豚肉", "白菜"],
    "トマト鍋": ["鶏肉", "チーズ"],
    "カレー鍋": ["豚肉", "鶏肉"],
    "坦々鍋": ["豚肉", "ひき肉"],
    "石狩鍋": ["魚", "白菜"],
    "牡蠣鍋": ["エビ・イカ"],
    "あんこう鍋": ["魚"],
    "きりたんぽ鍋": ["鶏肉"],
    "鴨鍋": ["鶏肉"],
    "湯豆腐": ["豆腐"],
    "ミルフィーユ鍋": ["豚肉", "白菜"],
    "レモン鍋": ["鶏肉", "魚"],
    "韓国風プデチゲ": ["豚肉", "チーズ"],
    "チーズタッカルビ鍋": ["鶏肉", "チーズ"],
    "餃子鍋": ["豚肉", "キャベツ"],
    "肉団子鍋": ["豚肉", "ひき肉"],
    "豚しゃぶ鍋": ["豚肉"],
    "鶏だんご鍋": ["鶏肉", "ひき肉"]
};

function getMainIngredients(dish, genre) {
    if (mainIngredientOverrides[dish]) {
        return mainIngredientOverrides[dish];
    }

    const ingredients = [];

    if (/鶏|チキン|ささみ|手羽/.test(dish)) ingredients.push("鶏肉");
    if (/豚|ポーク|とんかつ|ベーコン/.test(dish)) ingredients.push("豚肉");
    if (/牛|ビーフ/.test(dish)) ingredients.push("牛肉");
    if (/ひき肉|メンチ|ハンバーグ|肉団子/.test(dish)) ingredients.push("ひき肉");
    if (/鮭|サバ|さば|ブリ|ぶり|ホッケ|サンマ|さんま|タラ|白身魚|カレイ|魚/.test(dish)) ingredients.push("魚");
    if (/エビ|えび|イカ|いか|牡蠣|カキ|海鮮/.test(dish)) ingredients.push("エビ・イカ");
    if (/卵|玉子|オム/.test(dish)) ingredients.push("卵");
    if (/豆腐/.test(dish)) ingredients.push("豆腐");
    if (/チーズ/.test(dish)) ingredients.push("チーズ");
    if (/玉ねぎ/.test(dish)) ingredients.push("玉ねぎ");
    if (/キャベツ/.test(dish)) ingredients.push("キャベツ");
    if (/白菜/.test(dish)) ingredients.push("白菜");
    if (/にんじん|人参/.test(dish)) ingredients.push("にんじん");
    if (/じゃがいも|ポテト/.test(dish)) ingredients.push("じゃがいも");
    if (/大根/.test(dish)) ingredients.push("大根");
    if (/もやし/.test(dish)) ingredients.push("もやし");
    if (/ピーマン/.test(dish)) ingredients.push("ピーマン");
    if (/なす|ナス/.test(dish)) ingredients.push("なす");
    if (/きのこ/.test(dish)) ingredients.push("きのこ");
    if (/ブロッコリー/.test(dish)) ingredients.push("ブロッコリー");
    if (/ほうれん草/.test(dish)) ingredients.push("ほうれん草");

    return ingredients;
}


/* ========================================
   03. EASY MODE DATA
======================================== */

// 手抜きモードで抽選する料理
const easyDishNames = new Set([
    "生姜焼き",
    "サバの塩焼き",
    "鮭の塩焼き",
    "豚バラのネギ塩焼き",
    "焼きナス",
    "厚揚げの味噌焼き",
    "ガーリックチキン",

    "野菜炒め",
    "麻婆豆腐",
    "豚キムチ",
    "もやし炒め",
    "きのこのバター炒め",
    "ほうれん草とベーコンの炒め物",
    "豚バラキャベツ炒め",
    "鶏肉の塩炒め",
    "小松菜と卵の炒め物",
    "カニカマ卵炒め",

    "蒸しナス",
    "温野菜",
    "ブロッコリーの温野菜",
    "もやしと豚肉のレンジ蒸し",
    "鶏むね肉のレンジ蒸し",
    "蒸し卵",

    "鶏むね肉のサラダ",
    "サラダチキン",
    "豚しゃぶサラダ",
    "豆腐ステーキ",
    "こんにゃくのピリ辛炒め",
    "鶏むね肉のネギ塩焼き",

    "焼きそば",
    "ソース焼きそば",
    "塩焼きそば",
    "ペペロンチーノ",
    "明太子パスタ",
    "ざるそば",
    "かけそば",
    "釜玉うどん",
    "冷やしうどん",

    "親子丼",
    "牛丼",
    "豚丼",
    "麻婆丼",
    "天津飯",
    "そぼろ丼",
    "三色丼"
]);


/* ========================================
   04. DOM ELEMENTS & STATE
======================================== */

const genreList = document.getElementById("genreList");
const pickButton = document.getElementById("pickButton");
const resultCard = document.getElementById("resultCard");

let selectedGenres = [];
let selectedIngredients = [];
let selectedTime = "制限なし";
let selectedBudget = "制限なし";
let selectedMood = "制限なし";
let selectedNutritions = [];
let isEasyMode = false;
let isPicking = false;
let lastDish = null;

const timeOptions = [
    "15分以内", "30分以内", "45分以内",
    "60分以内", "90分以内", "制限なし"
];

const budgetOptions = [
    "300円以内", "500円以内", "800円以内",
    "1000円以内", "制限なし"
];

const moodOptions = [
    "ガッツリ", "あっさり", "辛いもの",
    "温かいもの", "さっぱり", "こってり", "制限なし"
];

const nutritionOptions = [
    "脂質控えめ", "高タンパク",
    "低カロリー", "糖質控えめ", "条件なし"
];


/* ========================================
   05. DISH INFORMATION
======================================== */
function getDishInfo(dish, genre) {
    let time = 30;
    let budget = 500;

    // 調理時間
    if (genre === "蒸し物" || genre === "ダイエット料理") {
        time = 30;
    }

    if (genre === "煮物" || genre === "鍋料理") {
        time = 45;
    }

    if (/ラーメン|うどん|そば|パスタ|焼きそば|ビーフン|フォー/.test(dish)) {
        time = 15;
    }

    if (/角煮|牛すじ|ビーフシチュー|おでん|筑前煮|肉じゃが/.test(dish)) {
        time = 45;
    }

    // 予算
    if (/海鮮|ネギトロ|マグロ|サーモン|牡蠣|あんこう|エビ/.test(dish)) {
        budget = 800;
    } else if (/豆腐|もやし|キャベツ|じゃがいも|卵|野菜|きゅうり|ナス|大根|白菜|小松菜/.test(dish)) {
        budget = 300;
    }

    // 気分タグ
    const moods = [];

    // ガッツリ
    if (
        genre === "揚げ物" ||
        /唐揚げ|とんかつ|カツ|ハンバーグ|ステーキ|肉盛り|焼肉|生姜焼き|豚キムチ|牛丼|カツ丼/.test(dish)
    ) {
        moods.push("ガッツリ");
    }

    // あっさり
    if (
        genre === "ダイエット料理" ||
        /サラダ|冷奴|おひたし|浅漬け|蒸し鶏|温野菜|湯豆腐|白身魚|刺身|茶漬け|雑炊/.test(dish)
    ) {
        moods.push("あっさり");
    }

    // 辛いもの
    if (/キムチ|麻婆|担々|辛|チゲ|プデチゲ|激辛|スンドゥブ/.test(dish)) {
        moods.push("辛いもの");
    }

    // 温かいもの
    if (
        genre === "鍋料理" ||
        genre === "煮物" ||
        /鍋|煮物|シチュー|スープ|蒸し|茶碗蒸し|おでん|雑炊|グラタン/.test(dish)
    ) {
        moods.push("温かいもの");
    }

    // さっぱり
    if (/酢の物|レモン|冷やし|梅|おろし|ポン酢|マリネ|冷製/.test(dish) &&
!/チキン南蛮/.test(dish)) {
        moods.push("さっぱり");
    }

    // こってり
    if (/チーズ|クリーム|マヨ|角煮|カルボナーラ|濃厚|背脂|味噌バター/.test(dish)) {
        moods.push("こってり");
    }

    return { time, budget, moods };
}



/* ========================================
   06. NUTRITION ESTIMATION
======================================== */

function getNutritionInfo(dish, genre) {
    const base = {
        "揚げ物": [480, 25, 23, 38],
        "焼き物": [380, 18, 27, 20],
        "炒め物": [400, 22, 23, 25],
        "蒸し物": [280, 10, 25, 20],
        "煮物": [330, 14, 21, 28],
        "ダイエット料理": [260, 9, 27, 18],
        "麺類": [520, 14, 21, 75],
        "丼もの": [680, 20, 26, 95],
        "鍋料理": [350, 15, 26, 22]
    };

    let [calories, fat, protein, carbs] = base[genre];

    if (/鶏むね|ささみ|蒸し鶏|サラダチキン/.test(dish)) {
        calories -= 65;
        fat -= 7;
        protein += 8;
    } else if (/鶏もも|照り焼きチキン|焼き鳥|鶏つくね|鶏団子/.test(dish)) {
        calories += 15;
        fat += 2;
        protein += 3;
    } else if (/豚バラ|角煮|ベーコン|もつ/.test(dish)) {
        calories += 130;
        fat += 13;
        protein += 2;
    } else if (/豚ヒレ|ヒレ肉/.test(dish)) {
        calories -= 30;
        fat -= 7;
        protein += 6;
    } else if (/牛肉|ステーキ|牛丼|すき焼き|プルコギ/.test(dish)) {
        calories += 65;
        fat += 6;
        protein += 5;
    } else if (/ひき肉|ハンバーグ|肉団子|ミートボール/.test(dish)) {
        calories += 55;
        fat += 5;
        protein += 4;
    }

    if (/鮭|サケ/.test(dish)) {
        calories -= 15;
        fat += 2;
        protein += 6;
    }

    if (/サバ|さば|サンマ|さんま/.test(dish)) {
        calories += 45;
        fat += 8;
        protein += 4;
    }

    if (/ブリ|ぶり|ホッケ/.test(dish)) {
        calories += 20;
        fat += 4;
        protein += 5;
    }

    if (/タラ|白身魚|カレイ/.test(dish)) {
        calories -= 35;
        fat -= 5;
        protein += 5;
    }

    if (/マグロ|まぐろ|ネギトロ/.test(dish)) {
        calories -= 15;
        fat -= 3;
        protein += 9;
    }

    if (/エビ|えび|牡蠣|カキ|イカ|タコ/.test(dish)) {
        calories -= 20;
        fat -= 3;
        protein += 5;
    }

    if (/唐揚げ|フライ|とんかつ|カツ|天ぷら|揚げ|メンチ|串カツ/.test(dish)) {
        calories += 100;
        fat += 9;
        carbs += 8;
    }

    if (/ポテト|コロッケ/.test(dish)) {
        calories += 55;
        carbs += 10;
    }

    if (/チーズ/.test(dish)) {
        calories += 75;
        fat += 6;
        protein += 4;
    }

    if (/クリーム|カルボナーラ|クリームシチュー/.test(dish)) {
        calories += 100;
        fat += 10;
    }

    if (/バター|ムニエル/.test(dish)) {
        calories += 55;
        fat += 6;
    }

    if (/マヨ|エビマヨ|チキン南蛮/.test(dish)) {
        calories += 90;
        fat += 9;
    }

    if (/豆腐|冷奴|湯豆腐/.test(dish)) {
        calories -= 45;
        fat -= 3;
        protein += 4;
        carbs -= 3;
    }

    if (/サラダ|温野菜|野菜たっぷり|ブロッコリー/.test(dish)) {
        calories -= 65;
        fat -= 3;
        carbs -= 5;
    }

    if (/きのこ|もやし|こんにゃく|しらたき/.test(dish)) {
        calories -= 35;
        carbs -= 5;
    }

    if (/アボカド/.test(dish)) {
        calories += 70;
        fat += 7;
    }

    if (/卵|オムライス|天津飯|茶碗蒸し/.test(dish)) {
        calories += 35;
        fat += 2;
        protein += 3;
    }

    if (genre === "麺類") {
        calories = 500;
        fat = 14;
        protein = 20;
        carbs = 75;

        if (/カルボナーラ/.test(dish)) {
            calories = 780; fat = 32; protein = 28; carbs = 88;
        } else if (/ペペロンチーノ/.test(dish)) {
            calories = 620; fat = 24; protein = 17; carbs = 85;
        } else if (/ミートソース/.test(dish)) {
            calories = 700; fat = 22; protein = 27; carbs = 90;
        } else if (/ナポリタン/.test(dish)) {
            calories = 680; fat = 23; protein = 22; carbs = 88;
        } else if (/ラーメン/.test(dish)) {
            calories = 520; fat = 16; protein = 23; carbs = 68;
            if (/味噌/.test(dish)) { calories += 50; fat += 3; }
            if (/担々/.test(dish)) { calories = 750; fat = 32; protein = 28; carbs = 75; }
        } else if (/そば/.test(dish)) {
            calories = 380; fat = 4; protein = 16; carbs = 75;
        } else if (/うどん/.test(dish)) {
            calories = 430; fat = 7; protein = 14; carbs = 80;
            if (/肉/.test(dish)) { calories += 120; fat += 7; protein += 7; }
            if (/カレー/.test(dish)) { calories += 100; fat += 5; }
            if (/クリーム/.test(dish)) { calories += 150; fat += 12; }
        } else if (/焼きそば/.test(dish)) {
            calories = 600; fat = 20; protein = 20; carbs = 82;
        } else if (/フォー/.test(dish)) {
            calories = 420; fat = 8; protein = 22; carbs = 65;
        } else if (/ちゃんぽん/.test(dish)) {
            calories = 650; fat = 20; protein = 28; carbs = 82;
        } else if (/皿うどん/.test(dish)) {
            calories = 680; fat = 25; protein = 22; carbs = 85;
        }
    }

    if (genre === "丼もの") {
        calories = 680;
        fat = 20;
        protein = 25;
        carbs = 95;

        if (/親子丼/.test(dish)) {
            calories = 680; fat = 18; protein = 30; carbs = 95;
        } else if (/牛丼/.test(dish)) {
            calories = 750; fat = 25; protein = 25; carbs = 100;
        } else if (/豚丼/.test(dish)) {
            calories = 730; fat = 24; protein = 25; carbs = 98;
        } else if (/カツ丼/.test(dish)) {
            calories = 900; fat = 35; protein = 32; carbs = 105;
        } else if (/天丼/.test(dish)) {
            calories = 850; fat = 30; protein = 24; carbs = 110;
        } else if (/海鮮丼|マグロ丼/.test(dish)) {
            calories = 620; fat = 10; protein = 30; carbs = 95;
        } else if (/ネギトロ丼/.test(dish)) {
            calories = 680; fat = 18; protein = 27; carbs = 95;
        } else if (/サーモン丼/.test(dish)) {
            calories = 720; fat = 22; protein = 28; carbs = 95;
        } else if (/ロコモコ/.test(dish)) {
            calories = 850; fat = 35; protein = 32; carbs = 100;
        } else if (/タコライス/.test(dish)) {
            calories = 720; fat = 25; protein = 28; carbs = 90;
        } else if (/ビビンバ/.test(dish)) {
            calories = 680; fat = 20; protein = 24; carbs = 95;
        } else if (/中華丼/.test(dish)) {
            calories = 650; fat = 16; protein = 22; carbs = 100;
        } else if (/麻婆丼/.test(dish)) {
            calories = 750; fat = 25; protein = 25; carbs = 100;
        } else if (/天津飯/.test(dish)) {
            calories = 700; fat = 20; protein = 22; carbs = 105;
        } else if (/チャーシュー|角煮/.test(dish)) {
            calories = 800; fat = 30; protein = 28; carbs = 100;
        } else if (/そぼろ|三色/.test(dish)) {
            calories = 650; fat = 17; protein = 28; carbs = 95;
        } else if (/ガパオ/.test(dish)) {
            calories = 720; fat = 24; protein = 28; carbs = 90;
        } else if (/オムライス/.test(dish)) {
            calories = 780; fat = 25; protein = 23; carbs = 105;
        } else if (/ハヤシ/.test(dish)) {
            calories = 780; fat = 24; protein = 20; carbs = 110;
        } else if (/ステーキ丼/.test(dish)) {
            calories = 800; fat = 25; protein = 35; carbs = 95;
        } else if (/唐揚げ丼/.test(dish)) {
            calories = 900; fat = 35; protein = 30; carbs = 105;
        }
    }

    if (genre === "鍋料理") {
        calories = 350;
        fat = 15;
        protein = 26;
        carbs = 22;

        if (/すき焼き/.test(dish)) {
            calories = 550; fat = 28; protein = 30; carbs = 35;
        } else if (/しゃぶしゃぶ/.test(dish)) {
            calories = 400; fat = 18; protein = 32; carbs = 15;
        } else if (/もつ鍋/.test(dish)) {
            calories = 480; fat = 30; protein = 24; carbs = 20;
        } else if (/キムチ|チゲ|プデチゲ/.test(dish)) {
            calories = 420; fat = 19; protein = 27; carbs = 30;
        } else if (/豆乳/.test(dish)) {
            calories = 430; fat = 23; protein = 27; carbs = 20;
        } else if (/湯豆腐/.test(dish)) {
            calories = 180; fat = 8; protein = 18; carbs = 8;
        } else if (/豚バラ|ミルフィーユ/.test(dish)) {
            calories = 480; fat = 30; protein = 25; carbs = 18;
        } else if (/牡蠣|あんこう/.test(dish)) {
            calories = 300; fat = 8; protein = 30; carbs = 18;
        } else if (/チーズタッカルビ/.test(dish)) {
            calories = 600; fat = 32; protein = 35; carbs = 35;
        }
    }

    return {
        calories: Math.max(80, Math.round(calories)),
        fat: Math.max(1, Math.round(fat)),
        protein: Math.max(1, Math.round(protein)),
        carbs: Math.max(1, Math.round(carbs))
    };
}


/* ========================================
   07. CREATE FILTER UI
======================================== */

function createFilterUI() {
    const genreSection = genreList.closest(".genre-section");

    const filterSection = document.createElement("section");
    filterSection.className = "filter-section";

    filterSection.innerHTML = `
        <h3>抽選条件を設定</h3>

        <div class="filter-group">
            <h4>手抜きモード</h4>
            <p style="font-size:12px;color:#8291a9;margin-bottom:10px;">
                簡単に作れる料理だけを抽選します。
            </p>
            <div class="filter-options">
                <button type="button" id="easyModeButton" class="filter-button">
                    手抜きモード OFF
                </button>
            </div>
        </div>

        <div class="filter-group">
            <h4>使いたいメイン食材</h4>
            <p style="font-size:12px;color:#8291a9;margin-bottom:10px;">
                複数選択できます。選んだ食材のどれかを使う料理が候補になります。
            </p>
            <div id="ingredientOptions" class="filter-options"></div>
        </div>

        <div class="filter-group">
            <h4>調理時間</h4>
            <div id="timeOptions" class="filter-options"></div>
        </div>

        <div class="filter-group">
            <h4>予算（1人あたり）</h4>
            <div id="budgetOptions" class="filter-options"></div>
        </div>

        <div class="filter-group">
            <h4>今日の気分</h4>
            <div id="moodOptions" class="filter-options"></div>
        </div>

        <div class="filter-group">
            <h4>健康・栄養条件</h4>
            <p style="font-size:12px;color:#8291a9;margin-bottom:10px;">
                複数の条件を組み合わせて選択できます。
            </p>
            <div id="nutritionOptions" class="filter-options"></div>
        </div>
    `;

    genreSection.insertAdjacentElement("afterend", filterSection);

    // 手抜きモードの切り替え
    const easyModeButton = document.getElementById("easyModeButton");

    easyModeButton.addEventListener("click", () => {
        if (isPicking) return;

        isEasyMode = !isEasyMode;

        easyModeButton.classList.toggle("active", isEasyMode);
        easyModeButton.textContent = isEasyMode
            ? "手抜きモード ON"
            : "手抜きモード OFF";

        resetResult();
    });

    createIngredientButtons();

    createOptionButtons("timeOptions", timeOptions, "time");
    createOptionButtons("budgetOptions", budgetOptions, "budget");
    createOptionButtons("moodOptions", moodOptions, "mood");
    createOptionButtons("nutritionOptions", nutritionOptions, "nutrition");
}


/* ========================================
   08. INGREDIENT BUTTONS
======================================== */

function createIngredientButtons() {
    const container = document.getElementById("ingredientOptions");

    ingredientOptions.forEach(ingredient => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-button";
        button.textContent = ingredient;

        button.addEventListener("click", () => {
            if (isPicking) return;

            if (selectedIngredients.includes(ingredient)) {
                selectedIngredients = selectedIngredients.filter(
                    item => item !== ingredient
                );
            } else {
                selectedIngredients.push(ingredient);
            }

            button.classList.toggle(
                "active",
                selectedIngredients.includes(ingredient)
            );

            resetResult();
        });

        container.appendChild(button);
    });
}


/* ========================================
   09. FILTER BUTTONS
======================================== */

function createOptionButtons(containerId, options, type) {
    const container = document.getElementById(containerId);

    options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-button";
        button.textContent = option;

        if (
            (type === "nutrition" && option === "条件なし") ||
            (type !== "nutrition" && option === "制限なし")
        ) {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {
            if (isPicking) return;

            if (type === "nutrition") {
                if (option === "条件なし") {
                    selectedNutritions = [];
                } else if (selectedNutritions.includes(option)) {
                    selectedNutritions = selectedNutritions.filter(item => item !== option);
                } else {
                    selectedNutritions.push(option);
                }

                container.querySelectorAll(".filter-button").forEach(btn => {
                    const name = btn.textContent;
                    btn.classList.toggle(
                        "active",
                        name === "条件なし"
                            ? selectedNutritions.length === 0
                            : selectedNutritions.includes(name)
                    );
                });

                resetResult();
                return;
            }

            if (type === "time") selectedTime = option;
            if (type === "budget") selectedBudget = option;
            if (type === "mood") selectedMood = option;

            container.querySelectorAll(".filter-button").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            resetResult();
        });

        container.appendChild(button);
    });
}


/* ========================================
   10. DISPLAY GENRES
======================================== */

function displayGenres() {
    genreList.innerHTML = "";

    Object.keys(dishes).forEach(genre => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "genre-button";
        button.textContent = genre;

        button.addEventListener("click", () => {
            if (isPicking) return;

            if (selectedGenres.includes(genre)) {
                selectedGenres = selectedGenres.filter(item => item !== genre);
            } else {
                selectedGenres.push(genre);
            }

            updateGenreButtons();
            resetResult();
        });

        genreList.appendChild(button);
    });
}


/* ========================================
   11. UPDATE GENRE BUTTONS
======================================== */

function updateGenreButtons() {
    genreList.querySelectorAll(".genre-button").forEach(button => {
        button.classList.toggle(
            "active",
            selectedGenres.includes(button.textContent)
        );
    });
}


/* ========================================
   12. RESET RESULT
======================================== */

function resetResult() {
    if (isPicking) return;

    pickButton.disabled = false;
    pickButton.textContent = "料理を選ぶ";
    resultCard.classList.remove("is-shuffling");

    resultCard.innerHTML = `
        <div class="card-placeholder">
            <span>🍽️</span>
            <p>条件を選んで料理を抽選しよう！</p>
        </div>
    `;
}


/* ========================================
   13. FILTER DISHES
======================================== */

function getAvailableDishes() {
    const available = [];

    const genres = selectedGenres.length > 0
        ? selectedGenres
        : Object.keys(dishes);

    genres.forEach(genre => {
        dishes[genre].forEach(dish => {
            const info = getDishInfo(dish, genre);
            const nutrition = getNutritionInfo(dish, genre);
            const mainIngredients = getMainIngredients(dish, genre);

            // 手抜きモード
            if (isEasyMode && !easyDishNames.has(dish)) return;

            // 食材条件
            if (
                selectedIngredients.length > 0 &&
                !selectedIngredients.some(ingredient =>
                    mainIngredients.includes(ingredient)
                )
            ) return;

            // 調理時間
            if (
                selectedTime !== "制限なし" &&
                info.time > Number(selectedTime.replace("分以内", ""))
            ) return;

            // 予算
            if (
                selectedBudget !== "制限なし" &&
                info.budget > Number(selectedBudget.replace("円以内", ""))
            ) return;

            // 気分
            if (
                selectedMood !== "制限なし" &&
                !info.moods.includes(selectedMood)
            ) return;

            // 栄養条件
            if (selectedNutritions.includes("脂質控えめ") && nutrition.fat > 15) return;
            if (selectedNutritions.includes("高タンパク") && nutrition.protein < 25) return;
            if (selectedNutritions.includes("低カロリー") && nutrition.calories > 350) return;
            if (selectedNutritions.includes("糖質控えめ") && nutrition.carbs > 30) return;

            available.push({
                name: dish,
                genre,
                info,
                nutrition
            });
        });
    });

    return available;
}



/* ========================================
   14. PICK DISH
======================================== */

async function pickDish() {
    if (isPicking) return;

    const available = getAvailableDishes();

    if (available.length === 0) {
        resultCard.innerHTML = `
            <div class="card-placeholder">
                <span>🔍</span>
                <p>条件に合う料理が見つかりませんでした。</p>
                <p>条件を変更してもう一度試してね。</p>
            </div>
        `;
        pickButton.disabled = false;
        return;
    }

    isPicking = true;
    pickButton.disabled = true;

    let candidates = available.filter(item => item.name !== lastDish);

    if (candidates.length === 0) candidates = available;

    const result = candidates[Math.floor(Math.random() * candidates.length)];
    lastDish = result.name;

    resultCard.innerHTML = `
        <div class="card-placeholder">
            <span>✦</span>
            <p>今日のメニューを選んでいます...</p>
        </div>
    `;

    resultCard.classList.remove("is-shuffling");
    void resultCard.offsetWidth;
    resultCard.classList.add("is-shuffling");

    await new Promise(resolve => setTimeout(resolve, 700));

    const nutrition = result.nutrition;

    resultCard.innerHTML = `
        <div class="dish-result">
            <span class="result-label">TODAY'S PICK</span>
            <div class="result-decoration">✦</div>
            <h2>${result.name}</h2>
            <div class="result-divider"></div>
            <p>${result.genre}</p>
            <span class="result-message">今夜はこれに決まり。</span>

            <div class="result-details">
                <span>⏱ 約${result.info.time}分</span>
                <span>￥ 約${result.info.budget}円 / 人</span>
            </div>

            ${renderNutritionGraph(nutrition, result.name, result.genre)}

            <button
                type="button"
                class="recipe-open-button"
                id="recipeOpenButton"
            >
                🍳 作り方を見る
            </button>
        </div>
    `;

    document.getElementById("recipeOpenButton").addEventListener("click", () => {
        showRecipe(result.name);
    });

    resultCard.classList.remove("is-shuffling");

    pickButton.disabled = false;
    pickButton.textContent = "もう一度引く";

    isPicking = false;
}



/* ========================================
   15. INITIALIZE
======================================== */

pickButton.addEventListener("click", pickDish);

createFilterUI();
displayGenres();
/* ========================================
   RECIPE DISPLAY
======================================== */

function showRecipe(dishName) {
     console.log("クリックされた料理名:", dishName);
    console.log("レシピデータ:", recipes[dishName]);
    const recipe = recipes[dishName];

    if (!recipe) {
        alert("この料理のレシピは準備中です。");
        return;
    }

    const ingredients = recipe.ingredients
        .map(item => `<li>${item}</li>`)
        .join("");

    const steps = recipe.steps
        .map((step, index) => `
            <li>
                <span class="recipe-step-number">${index + 1}</span>
                <span>${step}</span>
            </li>
        `)
        .join("");

    const recipeHTML = `
        <div class="recipe-overlay" id="recipeOverlay">
            <div class="recipe-modal">
                <button class="recipe-close" id="recipeClose" type="button">×</button>

                <p class="recipe-eyebrow">COOKING RECIPE</p>
                <h2>${dishName}</h2>

                <p class="recipe-time">
                    調理時間：${recipe.time || "目安"}
                    ／ ${recipe.servings || "分量はレシピを参照"}
                </p>

                <h3>材料</h3>
                <ul class="recipe-ingredients">
                    ${ingredients}
                </ul>

                <h3>作り方</h3>
                <ol class="recipe-steps">
                    ${steps}
                </ol>
            </div>
        </div>
    `;

    document.getElementById("recipeOverlay")?.remove();
    document.body.insertAdjacentHTML("beforeend", recipeHTML);

    document.getElementById("recipeClose").addEventListener("click", () => {
        document.getElementById("recipeOverlay")?.remove();
    });

    document.getElementById("recipeOverlay").addEventListener("click", event => {
        if (event.target.id === "recipeOverlay") {
            event.currentTarget.remove();
        }
    });
}
window.addEventListener("load", () => {
    const recipeCheckMissing = [...new Set(
        Object.values(dishes).flat()
    )].filter(name => !recipes[name]);

    const batchSize = 10;

    alert("レシピ未登録：" + recipeCheckMissing.length + "件");

    for (let i = 0; i < recipeCheckMissing.length; i += batchSize) {
        const batch = recipeCheckMissing.slice(i, i + batchSize);

        alert(
            (i + 1) + "〜" + (i + batch.length) + "件目\n\n" +
            batch.join("\n")
        );
    }
});
