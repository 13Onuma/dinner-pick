
/* ========================================
   DINNER PICK - MOOD DIAGNOSIS
   7つの質問で今夜の料理を診断
   精度改善版
======================================== */

(() => {
    "use strict";

    const TOTAL_QUESTIONS = 7;

    const diagnosisArea = document.getElementById("diagnosisArea");
    const diagnosisResult = document.getElementById("diagnosisResult");
    const questionContainer = document.getElementById("questionContainer");
    const questionProgress = document.getElementById("questionProgress");
    const progressPercent = document.getElementById("progressPercent");
    const progressBar = document.getElementById("progressBar");
    const backButton = document.getElementById("backQuestion");
    const nextButton = document.getElementById("nextQuestion");
    const resultContainer = document.getElementById("resultContainer");
    const retryButton = document.getElementById("retryDiagnosis");

    if (
        !diagnosisArea ||
        !diagnosisResult ||
        !questionContainer ||
        !questionProgress ||
        !progressPercent ||
        !progressBar ||
        !backButton ||
        !nextButton ||
        !resultContainer ||
        !retryButton
    ) {
        console.error("気分診断のHTML要素が見つかりません。");
        return;
    }

    /* ========================================
       01. 質問データ
    ======================================== */

    const questions = [
        {
            title: "今夜はどんな気分？",
            description: "まずは今日の食欲や気分を選ぼう。",
            answers: [
                { label: "ガッツリ食べたい", icon: "🍖", value: "hearty" },
                { label: "あっさり食べたい", icon: "🥗", value: "light" },
                { label: "さっぱりしたい", icon: "🍋", value: "refreshing" },
                { label: "こってり濃厚がいい", icon: "🧀", value: "rich" }
            ]
        },
        {
            title: "好きな味はどれ？",
            description: "今、食べたい味付けを選んでね。",
            answers: [
                { label: "甘辛・醤油系", icon: "🍯", value: "sweet" },
                { label: "塩・だし系", icon: "🧂", value: "salt" },
                { label: "辛い・スパイシー", icon: "🌶️", value: "spicy" },
                { label: "酸味・さっぱり系", icon: "🍋", value: "sour" },
                { label: "クリーミー・濃厚", icon: "🥛", value: "creamy" },
                { label: "特にこだわらない", icon: "🍽️", value: "any" }
            ]
        },
        {
            title: "料理の温度は？",
            description: "今夜食べたい温度を選ぼう。",
            answers: [
                { label: "熱々・温かい料理", icon: "🍲", value: "hot" },
                { label: "冷たい料理", icon: "🧊", value: "cold" },
                { label: "どちらでもいい", icon: "👌", value: "any" }
            ]
        },
        {
            title: "メインの食材は？",
            description: "食べたい食材を選んでね。",
            answers: [
                { label: "肉料理", icon: "🥩", value: "meat" },
                { label: "魚介料理", icon: "🐟", value: "fish" },
                { label: "野菜・豆腐料理", icon: "🥬", value: "vegetable" },
                { label: "麺料理", icon: "🍜", value: "noodle" },
                { label: "何でもOK", icon: "🎲", value: "any" }
            ]
        },
        {
            title: "どれくらい食べたい？",
            description: "今夜のボリュームを選ぼう。",
            answers: [
                { label: "軽めに済ませたい", icon: "🥣", value: "small" },
                { label: "普通くらい", icon: "🍚", value: "normal" },
                { label: "お腹いっぱい食べたい", icon: "🍖", value: "large" }
            ]
        },
        {
            title: "調理時間はどれくらい？",
            description: "作る時間の上限を選んでね。",
            answers: [
                { label: "15分以内", icon: "⚡", value: "15" },
                { label: "30分以内", icon: "⏱️", value: "30" },
                { label: "45分以内", icon: "🕒", value: "45" },
                { label: "時間は気にしない", icon: "🧑‍🍳", value: "any" }
            ]
        },
        {
            title: "今夜の予算は？",
            description: "1人あたりのおおよその予算を選ぼう。",
            answers: [
                { label: "節約したい・500円以内", icon: "💰", value: "cheap" },
                { label: "普通・500〜800円", icon: "🪙", value: "normal" },
                { label: "少し贅沢・800円以上", icon: "✨", value: "luxury" },
                { label: "特に気にしない", icon: "👌", value: "any" }
            ]
        }
    ];

    /* ========================================
       02. 状態管理
    ======================================== */

    let currentQuestion = 0;
    let answers = Array(TOTAL_QUESTIONS).fill(null);

    /* ========================================
       03. 共通判定
    ======================================== */

    function hasAny(text, patterns) {
        return patterns.some(pattern => pattern.test(text));
    }

    function getIngredients(item) {
        return Array.isArray(item.recipe?.ingredients)
            ? item.recipe.ingredients
            : [];
    }

    function getIngredientsText(item) {
        return getIngredients(item).join(" ");
    }

    function getDishText(item) {
        return `${item.name} ${item.genre} ${getIngredientsText(item)}`;
    }

    function getDishName(item) {
        return String(item.name || "");
    }

    /* ========================================
       04. 調理時間の判定
    ======================================== */

    function getRecipeTime(item) {
        const recipeTime = String(item.recipe?.time || "");

        if (recipeTime) {
            const hourMatch = recipeTime.match(/(\d+)\s*時間/);
            const minuteMatch = recipeTime.match(/(\d+)\s*分/);

            let minutes = 0;

            if (hourMatch) {
                minutes += Number(hourMatch[1]) * 60;
            }

            if (minuteMatch) {
                minutes += Number(minuteMatch[1]);
            }

            if (minutes > 0) {
                return {
                    minutes,
                    source: "recipe"
                };
            }

            const numberMatch = recipeTime.match(/(\d+)/);

            if (numberMatch) {
                return {
                    minutes: Number(numberMatch[1]),
                    source: "recipe"
                };
            }
        }

        const infoTime = Number(item.info?.time);

        if (Number.isFinite(infoTime) && infoTime > 0) {
            return {
                minutes: infoTime,
                source: "estimate"
            };
        }

        return {
            minutes: 30,
            source: "estimate"
        };
    }

    /* ========================================
       05. メイン食材の判定
    ======================================== */

    function getMainIngredients(item) {
        const name = getDishName(item);
        const genre = String(item.genre || "");
        const ingredients = getIngredients(item);

        const features = {
            meat: false,
            fish: false,
            vegetable: false,
            noodle: false
        };

        // 麺料理はジャンルと料理名を優先
        features.noodle =
            genre === "麺類" ||
            hasAny(name, [
                /ラーメン|うどん|そば|パスタ|スパゲティ/,
                /焼きそば|そうめん|ビーフン|フォー|冷やし中華/
            ]);

        // 料理名に含まれる主役食材
        const nameMeat = hasAny(name, [
            /鶏肉|鶏もも|鶏むね|鶏ひき肉|チキン/,
            /豚肉|豚バラ|豚ロース|豚こま|豚ひき肉|豚肩/,
            /牛肉|牛バラ|牛ロース|牛すじ|牛ひき肉|ビーフ/,
            /ひき肉|挽き肉|合いびき|ベーコン|ソーセージ|ハム/,
            /焼肉|生姜焼き|角煮|唐揚げ|とんかつ|ハンバーグ/
        ]);

        const nameFish = hasAny(name, [
            /鮭|サケ|サバ|さば|アジ|あじ|ブリ|ぶり/,
            /マグロ|まぐろ|サーモン|カツオ|かつお/,
            /イワシ|いわし|サンマ|さんま|タラ|たら/,
            /エビ|えび|イカ|いか|タコ|たこ/,
            /牡蠣|かき|ホタテ|あさり|しじみ|ツナ/,
            /刺身|海鮮|魚介|白身魚|魚の/
        ]);

        const nameVegetable = hasAny(name, [
            /豆腐|厚揚げ|油揚げ|納豆/,
            /白菜|キャベツ|大根|にんじん|人参/,
            /なす|ナス|きのこ|もやし|小松菜/,
            /ほうれん草|ブロッコリー|かぼちゃ/,
            /野菜炒め|野菜煮|野菜サラダ|温野菜/
        ]);

        // 料理名の主役を優先
        if (nameMeat) features.meat = true;
        if (nameFish) features.fish = true;
        if (nameVegetable) features.vegetable = true;

        // 料理名で判定できない場合は材料を確認
        const ingredientNames = ingredients.filter(value => {
            const text = String(value);

            // だし・スープ・調味料などは主役食材から除外
            return !hasAny(text, [
                /だし|出汁|スープ|鶏ガラ|コンソメ/,
                /醤油|しょうゆ|味噌|みそ|砂糖|みりん/,
                /塩|こしょう|胡椒|片栗粉|小麦粉/,
                /酒|酢|油|ごま油|オリーブオイル/,
                /マヨネーズ|ケチャップ|ソース|豆板醤/,
                /にんにく|しょうが|生姜|唐辛子/
            ]);
        });

        const ingredientText = ingredientNames.join(" ");

        if (!features.meat) {
            features.meat = hasAny(ingredientText, [
                /鶏肉|鶏もも|鶏むね|鶏ひき肉|チキン/,
                /豚肉|豚バラ|豚ロース|豚こま|豚ひき肉/,
                /牛肉|牛バラ|牛ロース|牛すじ|牛ひき肉/,
                /ひき肉|挽き肉|合いびき|ベーコン|ソーセージ|ハム/
            ]);
        }

        if (!features.fish) {
            features.fish = hasAny(ingredientText, [
                /鮭|サケ|サバ|さば|アジ|あじ|ブリ|ぶり/,
                /マグロ|まぐろ|サーモン|カツオ|かつお/,
                /イワシ|いわし|サンマ|さんま|タラ|たら/,
                /エビ|えび|イカ|いか|タコ|たこ/,
                /牡蠣|かき|ホタテ|あさり|しじみ|ツナ/
            ]);
        }

        if (!features.vegetable) {
            features.vegetable = hasAny(ingredientText, [
                /豆腐|厚揚げ|油揚げ|納豆/,
                /白菜|キャベツ|大根|にんじん|人参/,
                /なす|ナス|きのこ|もやし|小松菜/,
                /ほうれん草|ブロッコリー|かぼちゃ/,
                /じゃがいも|玉ねぎ|ピーマン|トマト/
            ]);
        }

        return features;
    }

    /* ========================================
       06. 料理の特徴判定
    ======================================== */

    function getFeatures(item) {
        const name = getDishName(item);
        const text = getDishText(item);
        const genre = String(item.genre || "");
        const infoMoods = item.info?.moods || [];

        const mainIngredients = getMainIngredients(item);
        const timeInfo = getRecipeTime(item);

        const features = {
            hearty: false,
            light: false,
            refreshing: false,
            rich: false,

            sweet: false,
            salt: false,
            spicy: false,
            sour: false,
            creamy: false,

            hot: false,
            cold: false,

            meat: mainIngredients.meat,
            fish: mainIngredients.fish,
            vegetable: mainIngredients.vegetable,
            noodle: mainIngredients.noodle,

            small: false,
            large: false,

            budget: "normal",
            time: timeInfo.minutes,
            timeSource: timeInfo.source
        };

        // ====================================
        // ガッツリ
        // ====================================

        features.hearty =
            infoMoods.includes("ガッツリ") ||
            hasAny(name, [
                /唐揚げ|とんかつ|カツ|ステーキ|焼肉/,
                /ハンバーグ|生姜焼き|豚キムチ|牛丼|カツ丼/,
                /角煮|肉盛り|肉巻き|油淋鶏|チキン南蛮/,
                /ベーコンステーキ|ガーリックペッパー/
            ]) ||
            genre === "揚げ物";

        // ====================================
        // あっさり
        // ====================================

        features.light =
            infoMoods.includes("あっさり") ||
            genre === "ダイエット料理" ||
            hasAny(name, [
                /蒸し鶏|冷奴|湯豆腐|おひたし|温野菜/,
                /白身魚|刺身|サラダ|茶漬け|雑炊/,
                /野菜スープ|春雨スープ|冷しゃぶ/,
                /水炊き|湯引き|蒸し野菜/
            ]);

        // こってり系や揚げ物は「あっさり」から除外
        if (
            features.hearty &&
            !hasAny(name, [/水炊き|蒸し鶏|冷しゃぶ/])
        ) {
            features.light = false;
        }

        // ====================================
        // さっぱり
        // ====================================

        features.refreshing =
            infoMoods.includes("さっぱり") ||
            hasAny(name, [
                /酢の物|レモン|梅|おろし|ポン酢|マリネ/,
                /冷やし|冷製|南蛮漬け|大根おろし/,
                /みぞれ|梅しそ|梅肉|柚子おろし/
            ]);

        // チキン南蛮など、味はさっぱりでも料理自体が重いものを調整
        if (hasAny(name, [
            /チキン南蛮|唐揚げ|とんかつ|カツ/,
            /チーズ|クリーム|カルボナーラ|角煮/
        ])) {
            features.refreshing = false;
        }

        // ====================================
        // こってり
        // ====================================

        features.rich =
            infoMoods.includes("こってり") ||
            hasAny(name, [
                /チーズ|クリーム|バター|マヨネーズ|マヨ/,
                /カルボナーラ|濃厚|背脂|味噌バター/,
                /角煮|デミグラス|グラタン|チーズ焼き/,
                /クリーム煮|チーズフォンデュ/
            ]);

        // ====================================
        // 甘辛・醤油系
        // ====================================

        features.sweet = hasAny(name, [
            /照り焼き|すき焼き|甘辛|生姜焼き/,
            /甘酢|甘辛煮|蒲焼き|かば焼き/,
            /肉じゃが|牛丼|親子丼|みたらし/
        ]) || hasAny(text, [
            /醤油だれ|しょうゆだれ|焼肉のたれ|照り焼きのたれ/
        ]);

        // ====================================
        // 塩・だし系
        // ====================================

        features.salt = hasAny(name, [
            /塩焼き|塩炒め|塩麹|塩だれ|白だし/,
            /塩ラーメン|塩鍋|塩煮|塩蒸し/,
            /だし巻き|だし煮|あっさり塩/
        ]) || hasAny(text, [
            /白だし|鶏ガラスープ|コンソメ/
        ]);

        // ====================================
        // 辛い
        // ====================================

        features.spicy =
            infoMoods.includes("辛いもの") ||
            hasAny(name, [
                /キムチ|麻婆|担々|辛口|激辛|チゲ/,
                /唐辛子|豆板醤|ラー油|スンドゥブ/,
                /プデチゲ|辛味噌|旨辛|ピリ辛|カレー/
            ]);

        // ====================================
        // 酸味
        // ====================================

        features.sour = hasAny(name, [
            /酢の物|甘酢|南蛮漬け|マリネ/,
            /レモン|梅肉|梅しそ|ポン酢/,
            /柚子|ライム|トマトのマリネ/
        ]);

        // ====================================
        // クリーミー
        // ====================================

        features.creamy = hasAny(name, [
            /チーズ|クリーム|カルボナーラ/,
            /ホワイトソース|グラタン|クリーム煮/,
            /ミルク|クリームパスタ/
        ]);

        // ====================================
        // 温かい料理
        // ====================================

        features.hot =
            infoMoods.includes("温かいもの") ||
            ["鍋料理", "煮物"].includes(genre) ||
            hasAny(name, [
                /鍋|煮物|シチュー|スープ|蒸し/,
                /茶碗蒸し|おでん|雑炊|グラタン/,
                /温うどん|かけそば|焼き物|炒め/
            ]);

        // ====================================
        // 冷たい料理
        // ====================================

        features.cold = hasAny(name, [
            /冷やし|冷製|冷奴|サラダ|刺身/,
            /そうめん|冷やし中華|ざるそば|冷しゃぶ/,
            /冷製パスタ|冷やしうどん|浅漬け/
        ]);

        // 温冷が判断しにくい料理は両方を無理に付けない
        if (features.hot && features.cold) {
            if (/冷やし|冷製|冷奴|刺身|サラダ/.test(name)) {
                features.hot = false;
            } else {
                features.cold = false;
            }
        }

        // ====================================
        // ボリューム
        // ====================================

        features.large =
            features.hearty ||
            genre === "丼もの" ||
            genre === "揚げ物" ||
            hasAny(name, [
                /大盛り|肉たっぷり|ボリューム/,
                /ステーキ|カツ丼|牛丼|焼肉丼/
            ]);

        features.small =
            features.light ||
            hasAny(name, [
                /サラダ|冷奴|おひたし|浅漬け|酢の物/,
                /茶碗蒸し|小鉢|和え物/
            ]);

        // ====================================
        // 予算の目安
        // ====================================

        const expensive = hasAny(name, [
            /牡蠣|あんこう|カニ|蟹|ウニ|イクラ/,
            /ホタテ|マグロ|まぐろ|サーモン/,
            /牛ステーキ|和牛|海鮮丼|うなぎ/
        ]);

        const inexpensive = hasAny(name, [
            /豆腐|もやし|キャベツ|じゃがいも|卵/,
            /大根|白菜|小松菜|鶏むね|鶏ひき肉/,
            /厚揚げ|納豆|野菜炒め/
        ]);

        const infoBudget = Number(item.info?.budget);

        if (expensive || infoBudget >= 800) {
            features.budget = "luxury";
        } else if (inexpensive || (infoBudget > 0 && infoBudget <= 300)) {
            features.budget = "cheap";
        } else {
            features.budget = "normal";
        }

        return features;
    }

    /* ========================================
       07. 料理データ取得
    ======================================== */

    function getAllDishes() {
        if (typeof dishes === "undefined" || !dishes) {
            console.error("script.js の料理データを読み込めません。");
            return [];
        }

        const all = [];

        Object.entries(dishes).forEach(([genre, names]) => {
            if (!Array.isArray(names)) return;

            names.forEach(name => {
                const recipe =
                    typeof recipes !== "undefined" && recipes
                        ? recipes[name]
                        : null;

                const info =
                    typeof getDishInfo === "function"
                        ? getDishInfo(name, genre)
                        : null;

                all.push({
                    name,
                    genre,
                    recipe,
                    info
                });
            });
        });

        return all;
    }

    /* ========================================
       08. 質問画面表示
    ======================================== */

    function renderQuestion() {
        const question = questions[currentQuestion];
        const selected = answers[currentQuestion];

        questionProgress.textContent =
            `質問 ${currentQuestion + 1} / ${TOTAL_QUESTIONS}`;

        const percent = Math.round(
            ((currentQuestion + 1) / TOTAL_QUESTIONS) * 100
        );

        progressPercent.textContent = `${percent}%`;
        progressBar.style.width = `${percent}%`;

        questionContainer.innerHTML = `
            <div class="question-number">
                QUESTION ${String(currentQuestion + 1).padStart(2, "0")}
            </div>

            <h3 class="question-title">
                ${question.title}
            </h3>

            <p class="question-description">
                ${question.description}
            </p>

            <div class="answer-options">
                ${question.answers.map(answer => `
                    <button
                        type="button"
                        class="answer-option ${selected === answer.value ? "selected" : ""}"
                        data-answer="${answer.value}"
                        aria-pressed="${selected === answer.value}"
                    >
                        <span class="answer-icon">${answer.icon}</span>
                        <span class="answer-text">${answer.label}</span>
                    </button>
                `).join("")}
            </div>
        `;

        questionContainer
            .querySelectorAll(".answer-option")
            .forEach(button => {
                button.addEventListener("click", () => {
                    answers[currentQuestion] = button.dataset.answer;
                    renderQuestion();
                });
            });

        backButton.disabled = currentQuestion === 0;

        nextButton.disabled = selected === null;

        nextButton.textContent =
            currentQuestion === TOTAL_QUESTIONS - 1
                ? "診断する"
                : "次へ";
    }

    /* ========================================
       09. 必須条件による絞り込み
    ======================================== */

    function passesMandatoryFilters(item, features) {
        const ingredient = answers[3];
        const timeLimit = answers[5];

        // 食材条件は必ず守る
        if (ingredient !== "any" && !features[ingredient]) {
            return false;
        }

        // 調理時間条件
        if (timeLimit !== "any") {
            if (features.time > Number(timeLimit)) {
                return false;
            }
        }

        return true;
    }

    /* ========================================
       10. 相性スコア計算
    ======================================== */

    function calculateScore(item, features) {
        let score = 0;
        const reasons = [];

        const mood = answers[0];
        const taste = answers[1];
        const temperature = answers[2];
        const volume = answers[4];
        const budget = answers[6];

        // 気分：最重要
        if (features[mood]) {
            score += 35;
            reasons.push("今日の気分にぴったり");
        } else {
            score -= 5;
        }

        // 味の好み
        if (taste !== "any") {
            if (features[taste]) {
                score += 20;
                reasons.push("好みの味付け");
            } else {
                score -= 5;
            }
        }

        // 温度
        if (temperature !== "any") {
            const matched =
                temperature === "hot"
                    ? features.hot
                    : features.cold;

            if (matched) {
                score += 15;
                reasons.push(
                    temperature === "hot"
                        ? "温かく食べられる"
                        : "冷たい料理"
                );
            } else {
                score -= 8;
            }
        }

        // ボリューム
        if (volume === "small") {
            if (features.small) {
                score += 15;
                reasons.push("軽めのボリューム");
            } else if (features.large) {
                score -= 12;
            } else {
                score += 4;
            }
        }

        if (volume === "large") {
            if (features.large) {
                score += 15;
                reasons.push("満足感のあるボリューム");
            } else if (features.small) {
                score -= 12;
            } else {
                score += 4;
            }
        }

        if (volume === "normal") {
            score += 8;
            reasons.push("ちょうどよいボリューム");
        }

        // 予算
        if (budget === "cheap") {
            if (features.budget === "cheap") {
                score += 12;
                reasons.push("節約向きの食材");
            } else if (features.budget === "luxury") {
                score -= 10;
            } else {
                score += 3;
            }
        }

        if (budget === "normal") {
            if (features.budget === "normal") {
                score += 10;
                reasons.push("標準的な予算の目安");
            } else {
                score += 3;
            }
        }

        if (budget === "luxury") {
            if (features.budget === "luxury") {
                score += 12;
                reasons.push("少し贅沢な食材");
            } else {
                score += 2;
            }
        }

        // レシピ登録済みを少し優先
        if (item.recipe) {
            score += 5;
        }

        return {
            score,
            reasons
        };
    }

    /* ========================================
       11. おすすめ候補のバランス調整
    ======================================== */

    function selectTopResults(candidates) {
        const selected = [];
        const usedGenres = new Set();

        // まずジャンルが重ならない料理を優先
        for (const item of candidates) {
            if (selected.length >= 3) break;

            if (!usedGenres.has(item.genre)) {
                selected.push(item);
                usedGenres.add(item.genre);
            }
        }

        // 3品に足りない場合は残りの高得点料理から補う
        for (const item of candidates) {
            if (selected.length >= 3) break;

            if (!selected.includes(item)) {
                selected.push(item);
            }
        }

        return selected;
    }

    /* ========================================
       12. HTMLエスケープ
    ======================================== */

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]);
    }

    /* ========================================
       13. レシピ表示
    ======================================== */

    function renderRecipe(item, index) {
        const recipe = item.recipe;

        if (!recipe) {
            return `
                <div class="no-recommendations">
                    <strong>レシピ情報がありません</strong>
                    <p>この料理のレシピはまだ登録されていません。</p>
                </div>
            `;
        }

        const ingredients = Array.isArray(recipe.ingredients)
            ? recipe.ingredients
            : [];

        const steps = Array.isArray(recipe.steps)
            ? recipe.steps
            : [];

        return `
            <div class="recipe-detail" id="recipe-detail-${index}">
                <div class="recipe-detail-inner">

                    <div class="recipe-meta">
                        <span>⏱ ${escapeHTML(recipe.time || "時間不明")}</span>
                        <span>👥 ${escapeHTML(recipe.servings || "2人分")}</span>
                    </div>

                    <h4>材料</h4>

                    <ul class="recipe-ingredients">
                        ${ingredients.map(ingredient => `
                            <li>${escapeHTML(ingredient)}</li>
                        `).join("")}
                    </ul>

                    <h4>作り方</h4>

                    <ol class="recipe-steps">
                        ${steps.map(step => `
                            <li>${escapeHTML(step)}</li>
                        `).join("")}
                    </ol>

                </div>
            </div>
        `;
    }

    /* ========================================
       14. 診断結果表示
    ======================================== */

    function renderResults() {
        const allDishes = getAllDishes();

        if (allDishes.length === 0) {
            resultContainer.innerHTML = `
                <div class="no-recommendations">
                    <strong>料理データを読み込めませんでした。</strong>
                    <p>recipes.js と script.js の読み込みを確認してください。</p>
                </div>
            `;

            diagnosisArea.hidden = true;
            diagnosisResult.hidden = false;
            return;
        }

        const candidates = allDishes
            .map(item => {
                const features = getFeatures(item);

                if (!passesMandatoryFilters(item, features)) {
                    return null;
                }

                const result = calculateScore(item, features);

                return {
                    ...item,
                    features,
                    score: result.score,
                    reasons: result.reasons
                };
            })
            .filter(Boolean)
            .sort((a, b) => b.score - a.score);

        const topResults = selectTopResults(candidates);

        diagnosisArea.hidden = true;
        diagnosisResult.hidden = false;

        if (topResults.length === 0) {
            resultContainer.innerHTML = `
                <div class="result-heading">
                    <span class="result-label">YOUR RESULTS</span>
                    <h3>条件に合う料理が見つからなかったよ。</h3>
                    <p>調理時間や食材の条件を変えて、もう一度試してみてね。</p>
                </div>

                <div class="no-recommendations">
                    <strong>条件を少し広げてみよう。</strong>
                    <p>調理時間を長めにするか、食材を「何でもOK」にすると候補が増えるよ。</p>
                </div>
            `;

            return;
        }

        resultContainer.innerHTML = `
            <div class="result-heading">
                <span class="result-label">YOUR DINNER RESULTS</span>
                <h3>今夜のおすすめはこちら！</h3>
                <p>7つの回答から相性の高い料理を選んだよ。</p>
            </div>

            <div class="recommend-list">
                ${topResults.map((item, index) => {
                    const reasons = item.reasons.length
                        ? item.reasons.slice(0, 3)
                        : ["今回の条件に合った料理"];

                    const timeLabel = item.recipe?.time
                        ? `調理時間 ${item.recipe.time}`
                        : `調理時間 約${item.features.time}分`;

                    const budgetLabels = {
                        cheap: "節約向き",
                        normal: "標準的な予算",
                        luxury: "少し贅沢"
                    };

                    const tags = [
                        item.genre,
                        timeLabel,
                        budgetLabels[item.features.budget]
                    ].filter(Boolean);

                    return `
                        <article class="recommend-card">

                            <span class="recommend-rank">
                                ${index === 0 ? "BEST MATCH" : `NO. ${index + 1}`}
                            </span>

                            <h4 class="recommend-name">
                                ${escapeHTML(item.name)}
                            </h4>

                            <p class="recommend-reason">
                                ${reasons.map(escapeHTML).join("・")}
                            </p>

                            <div class="recommend-tags">
                                ${tags.map(tag => `
                                    <span class="recommend-tag">
                                        ${escapeHTML(tag)}
                                    </span>
                                `).join("")}
                            </div>

                            <button
                                type="button"
                                class="recipe-open-button"
                                data-recipe="${index}"
                                ${item.recipe ? "" : "disabled"}
                            >
                                ${item.recipe ? "レシピを見る ↓" : "レシピ未登録"}
                            </button>

                            ${item.recipe
                                ? renderRecipe(item, index)
                                : ""
                            }

                        </article>
                    `;
                }).join("")}
            </div>
        `;

        // レシピの開閉
        resultContainer
            .querySelectorAll(".recipe-open-button")
            .forEach(button => {
                button.addEventListener("click", () => {
                    const index = button.dataset.recipe;

                    const detail = document.getElementById(
                        `recipe-detail-${index}`
                    );

                    if (!detail) return;

                    const isOpen = detail.classList.toggle("is-open");

                    button.textContent = isOpen
                        ? "レシピを閉じる ↑"
                        : "レシピを見る ↓";
                });
            });
    }

    /* ========================================
       15. ボタン操作
    ======================================== */

    backButton.addEventListener("click", () => {
        if (currentQuestion === 0) return;

        currentQuestion--;
        renderQuestion();
    });

    nextButton.addEventListener("click", () => {
        if (answers[currentQuestion] === null) return;

        if (currentQuestion < TOTAL_QUESTIONS - 1) {
            currentQuestion++;
            renderQuestion();
            return;
        }

        renderResults();
    });

    retryButton.addEventListener("click", () => {
        currentQuestion = 0;
        answers = Array(TOTAL_QUESTIONS).fill(null);

        diagnosisResult.hidden = true;
        diagnosisArea.hidden = false;

        renderQuestion();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    /* ========================================
       16. 初期化
    ======================================== */

    renderQuestion();

})();
