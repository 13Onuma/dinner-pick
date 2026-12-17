
// ========================================
// NUTRITION GRAPH
// 栄養グラフ表示
// ========================================

// 食物繊維の目安を推定
function estimateDietaryFiber(dish, genre = "") {
    const name = String(dish || "");

    if (/サラダ|ほうれん草|小松菜|キャベツ|ブロッコリー|ごぼう|きのこ|わかめ|ひじき|海藻|豆腐|納豆|こんにゃく|根菜/.test(name)) {
        return 5;
    }

    if (/野菜|白菜|大根|なす|ピーマン|玉ねぎ|もやし|きのこ/.test(name)) {
        return 4;
    }

    if (/鍋|蒸し|煮物/.test(genre)) {
        return 4;
    }

    if (/麺|うどん|ラーメン|パスタ|そば/.test(name)) {
        return 3;
    }

    if (/丼|ご飯|チャーハン|カレー/.test(name)) {
        return 3;
    }

    return 2;
}


// グラフのバーを生成
function createNutritionBar(label, value, unit, max, color) {
    const safeValue = Math.max(0, Number(value) || 0);
    const percentage = Math.min((safeValue / max) * 100, 100);

    return `
        <div style="margin-bottom: 17px;">
            <div style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 7px;
                font-size: 13px;
            ">
                <span style="font-weight: 600; color: #374151;">
                    ${label}
                </span>
                <span style="font-weight: 700; color: #111827;">
                    ${safeValue.toFixed(1)}${unit}
                </span>
            </div>

            <div style="
                width: 100%;
                height: 9px;
                background: #edf0f2;
                border-radius: 20px;
                overflow: hidden;
            ">
                <div style="
                    width: ${percentage}%;
                    height: 100%;
                    background: ${color};
                    border-radius: 20px;
                    transition: width 0.5s ease;
                "></div>
            </div>
        </div>
    `;
}


// 栄養バランスのコメント
function getNutritionAdvice(nutrition) {
    const protein = Number(nutrition.protein) || 0;
    const fat = Number(nutrition.fat) || 0;
    const fiber = Number(nutrition.fiber) || 0;

    if (protein < 15) {
        return "タンパク質が少なめ。肉・魚・卵・豆腐などを追加するとよさそう！";
    }

    if (fiber < 4) {
        return "食物繊維が少なめ。野菜・きのこ・海藻を加えるのがおすすめ！";
    }

    if (fat > 30) {
        return "脂質がやや多め。副菜は野菜中心にするとバランスを整えやすいよ！";
    }

    return "いい感じ！主菜と副菜を組み合わせて、バランスのよい食事にしよう！";
}


// 栄養グラフ本体
function renderNutritionGraph(nutrition, dishName = "", genre = "") {
    const data = {
        calories: Number(nutrition.calories) || 0,
        protein: Number(nutrition.protein) || 0,
        fat: Number(nutrition.fat) || 0,
        carbs: Number(nutrition.carbs) || 0,
        fiber: nutrition.fiber !== undefined
            ? Number(nutrition.fiber) || 0
            : estimateDietaryFiber(dishName, genre)
    };

    return `
        <div class="nutrition-graph" style="
            margin-top: 20px;
            padding: 20px;
            background: #ffffff;
            border: 1px solid #e8ebef;
            border-radius: 16px;
            text-align: left;
        ">
            <div style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 18px;
            ">
                <div>
                    <div style="
                        font-size: 11px;
                        font-weight: 700;
                        letter-spacing: 1px;
                        color: #8b95a1;
                    ">NUTRITION DATA</div>
                    <div style="
                        font-size: 16px;
                        font-weight: 700;
                        color: #202936;
                        margin-top: 3px;
                    ">栄養バランス</div>
                </div>
                <span style="
                    padding: 5px 10px;
                    background: #f0f7f2;
                    color: #43845c;
                    border-radius: 20px;
                    font-size: 11px;
                    font-weight: 600;
                ">推定値</span>
            </div>

            <div style="
                padding: 16px;
                margin-bottom: 22px;
                background: #f7faf8;
                border-radius: 12px;
                text-align: center;
            ">
                <div style="
                    font-size: 12px;
                    color: #7b8790;
                    font-weight: 600;
                ">TOTAL CALORIES</div>
                <div style="
                    margin-top: 4px;
                    font-size: 32px;
                    font-weight: 800;
                    color: #263b31;
                ">
                    ${Math.round(data.calories)}
                    <span style="font-size: 14px;">kcal</span>
                </div>
            </div>

            ${createNutritionBar("タンパク質", data.protein, "g", 60, "#279B70")}
            ${createNutritionBar("脂質", data.fat, "g", 60, "#E5A13A")}
            ${createNutritionBar("炭水化物", data.carbs, "g", 250, "#5796D2")}
            ${createNutritionBar("食物繊維", data.fiber, "g", 20, "#8B78C7")}

            <div style="
                margin-top: 18px;
                padding: 13px;
                background: #f7f8fa;
                border-radius: 10px;
                color: #56616c;
                font-size: 12px;
                line-height: 1.7;
            ">
                <strong style="color: #35414c;">ひとことアドバイス</strong>
                <p style="margin: 5px 0 0;">
                    ${getNutritionAdvice(data)}
                </p>
            </div>

            <p style="
                margin: 12px 0 0;
                color: #9aa2aa;
                font-size: 10px;
                line-height: 1.6;
            ">
                ※栄養価は一般的な食材・調理方法をもとにした目安です。
                実際の分量や調理方法によって変動します。
            </p>
        </div>
    `;
}
