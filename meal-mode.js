
/* ========================================
   DINNER PICK - MEAL MODE
======================================== */

const sideDishPool = [
    { name: "ほうれん草のおひたし", time: 5, budget: 100, calories: 35, fat: 1, protein: 3, carbs: 5, ingredients: ["ほうれん草"] },
    { name: "冷奴", time: 3, budget: 100, calories: 90, fat: 5, protein: 7, carbs: 3, ingredients: ["豆腐"] },
    { name: "きゅうりの浅漬け", time: 5, budget: 100, calories: 25, fat: 0, protein: 1, carbs: 5, ingredients: [] },
    { name: "ブロッコリーのサラダ", time: 10, budget: 150, calories: 90, fat: 4, protein: 6, carbs: 8, ingredients: ["ブロッコリー"] },
    { name: "ポテトサラダ", time: 15, budget: 150, calories: 160, fat: 9, protein: 3, carbs: 18, ingredients: ["じゃがいも"] },
    { name: "もやしのナムル", time: 5, budget: 80, calories: 55, fat: 3, protein: 3, carbs: 5, ingredients: ["もやし"] },
    { name: "きのこのバターソテー", time: 10, budget: 150, calories: 100, fat: 7, protein: 3, carbs: 6, ingredients: ["きのこ"] },
    { name: "だし巻き卵", time: 10, budget: 100, calories: 130, fat: 9, protein: 8, carbs: 3, ingredients: ["卵"] },
    { name: "キャベツの塩昆布和え", time: 5, budget: 80, calories: 40, fat: 1, protein: 2, carbs: 7, ingredients: ["キャベツ"] },
    { name: "なすの煮浸し", time: 15, budget: 120, calories: 80, fat: 4, protein: 2, carbs: 9, ingredients: ["なす"] },
    { name: "にんじんしりしり", time: 10, budget: 100, calories: 100, fat: 6, protein: 5, carbs: 8, ingredients: ["にんじん", "卵"] },
    { name: "大根サラダ", time: 5, budget: 100, calories: 40, fat: 1, protein: 1, carbs: 8, ingredients: ["大根"] },
    { name: "厚揚げ焼き", time: 10, budget: 120, calories: 150, fat: 10, protein: 10, carbs: 4, ingredients: ["豆腐"] },
    { name: "トマトサラダ", time: 5, budget: 120, calories: 45, fat: 1, protein: 2, carbs: 8, ingredients: [] },
    { name: "卵焼き", time: 10, budget: 100, calories: 130, fat: 9, protein: 8, carbs: 3, ingredients: ["卵"] }
];

const soupPool = [
    { name: "豆腐とわかめの味噌汁", time: 10, budget: 80, calories: 55, fat: 2, protein: 4, carbs: 5, ingredients: ["豆腐"] },
    { name: "玉ねぎの味噌汁", time: 10, budget: 70, calories: 45, fat: 2, protein: 2, carbs: 6, ingredients: ["玉ねぎ"] },
    { name: "大根の味噌汁", time: 10, budget: 70, calories: 40, fat: 2, protein: 2, carbs: 5, ingredients: ["大根"] },
    { name: "きのこの味噌汁", time: 10, budget: 90, calories: 45, fat: 2, protein: 3, carbs: 5, ingredients: ["きのこ"] },
    { name: "卵スープ", time: 8, budget: 70, calories: 65, fat: 4, protein: 4, carbs: 3, ingredients: ["卵"] },
    { name: "野菜スープ", time: 15, budget: 120, calories: 70, fat: 2, protein: 3, carbs: 10, ingredients: ["キャベツ", "にんじん"] },
    { name: "わかめスープ", time: 5, budget: 50, calories: 25, fat: 1, protein: 2, carbs: 3, ingredients: [] },
    { name: "豚汁", time: 20, budget: 150, calories: 140, fat: 8, protein: 7, carbs: 10, ingredients: ["豚肉", "大根", "にんじん"] },
    { name: "中華スープ", time: 8, budget: 70, calories: 45, fat: 2, protein: 2, carbs: 5, ingredients: [] },
    { name: "コンソメスープ", time: 10, budget: 80, calories: 50, fat: 2, protein: 2, carbs: 7, ingredients: ["玉ねぎ", "にんじん"] }
];

let mealModeEnabled = false;
let mealCount = 3;
let mealMainType = "おまかせ";
let isMealPicking = false;

// 現在表示している献立
let currentMeal = [];


/* ========================================
   01. MEAL MODE UI
======================================== */

function createMealModeUI() {
    const genreSection = genreList.closest(".genre-section");

    const section = document.createElement("section");
    section.className = "filter-section";
    section.id = "mealModeSection";

    section.innerHTML = `
        <h3>献立作成モード</h3>

        <p style="font-size:13px;color:#8291a9;margin-bottom:14px;">
            メイン料理と副菜を組み合わせて、今日の献立を自動で作ります。
        </p>

        <div class="filter-group">
            <h4>献立作成モード</h4>
            <button type="button" id="mealModeToggle" class="filter-button">
                献立作成 OFF
            </button>
        </div>

        <div id="mealSettings" style="display:none;">
            <div class="filter-group">
                <h4>品数</h4>
                <div class="filter-options">
                    ${[2, 3, 4, 5].map(n =>
                        `<button type="button" class="filter-button meal-count-button ${n === 3 ? "active" : ""}" data-count="${n}">${n}品</button>`
                    ).join("")}
                </div>
            </div>

            <div class="filter-group">
                <h4>メイン料理</h4>
                <div class="filter-options">
                    ${["肉", "魚", "おまかせ"].map(type =>
                        `<button type="button" class="filter-button meal-main-button ${type === "おまかせ" ? "active" : ""}" data-type="${type}">${type}</button>`
                    ).join("")}
                </div>
            </div>

            <p style="font-size:12px;color:#8291a9;margin-top:8px;">
                品数に応じて副菜・汁物を自動で組み合わせます。
            </p>
        </div>
    `;

    genreSection.insertAdjacentElement("afterend", section);

    const toggle = document.getElementById("mealModeToggle");

    toggle.addEventListener("click", () => {
        if (isPicking || isMealPicking) return;

        mealModeEnabled = !mealModeEnabled;

        toggle.classList.toggle("active", mealModeEnabled);
        toggle.textContent = mealModeEnabled
            ? "献立作成 ON"
            : "献立作成 OFF";

        document.getElementById("mealSettings").style.display =
            mealModeEnabled ? "block" : "none";

        pickButton.textContent = mealModeEnabled
            ? "献立を作る"
            : "料理を選ぶ";

        currentMeal = [];
        resetResult();
    });

    document.querySelectorAll(".meal-count-button").forEach(button => {
        button.addEventListener("click", () => {
            if (isPicking || isMealPicking) return;

            mealCount = Number(button.dataset.count);

            document.querySelectorAll(".meal-count-button").forEach(btn =>
                btn.classList.toggle("active", btn === button)
            );

            currentMeal = [];
            resetResult();
        });
    });

    document.querySelectorAll(".meal-main-button").forEach(button => {
        button.addEventListener("click", () => {
            if (isPicking || isMealPicking) return;

            mealMainType = button.dataset.type;

            document.querySelectorAll(".meal-main-button").forEach(btn =>
                btn.classList.toggle("active", btn === button)
            );

            currentMeal = [];
            resetResult();
        });
    });

    // 献立モードのときだけ抽選処理を切り替える
    pickButton.addEventListener("click", event => {
        if (!mealModeEnabled) return;

        event.stopImmediatePropagation();
        createMeal();
    }, true);
}


/* ========================================
   02. MAIN DISH CANDIDATES
======================================== */

function getMealMainCandidates() {
    let candidates = getAvailableDishes();

    if (mealMainType === "肉") {
        candidates = candidates.filter(item =>
            getMainIngredients(item.name, item.genre).some(ingredient =>
                ["鶏肉", "豚肉", "牛肉", "ひき肉"].includes(ingredient)
            )
        );
    }

    if (mealMainType === "魚") {
        candidates = candidates.filter(item =>
            getMainIngredients(item.name, item.genre).some(ingredient =>
                ["魚", "エビ・イカ"].includes(ingredient)
            )
        );
    }

    return candidates;
}


/* ========================================
   03. SIDE DISH SELECTION
======================================== */

function chooseMealSide(pool, usedNames) {
    let candidates = pool.filter(item => !usedNames.has(item.name));

    if (selectedIngredients.length > 0) {
        const matched = candidates.filter(item =>
            item.ingredients.some(ingredient =>
                selectedIngredients.includes(ingredient)
            )
        );

        if (matched.length > 0) candidates = matched;
    }

    if (selectedTime !== "制限なし") {
        const limit = Number(selectedTime.replace("分以内", ""));
        const matched = candidates.filter(item => item.time <= limit);

        if (matched.length > 0) candidates = matched;
    }

    if (selectedBudget !== "制限なし") {
        const limit = Number(selectedBudget.replace("円以内", ""));
        const matched = candidates.filter(item => item.budget <= limit);

        if (matched.length > 0) candidates = matched;
    }

    if (candidates.length === 0) {
        candidates = pool.filter(item => !usedNames.has(item.name));
    }

    if (candidates.length === 0) return null;

    return candidates[Math.floor(Math.random() * candidates.length)];
}


/* ========================================
   04. MEAL SLOT
======================================== */

function getMealRole(index) {
    if (index === 0) return "メイン";
    if (mealCount >= 3 && index === mealCount - 1) return "汁物";
    return "副菜";
}

function getMealPool(role) {
    return role === "汁物" ? soupPool : sideDishPool;
}

function createMealItem(item, role, kept = false) {
    return {
        ...item,
        role,
        nutrition: role === "メイン" ? item.nutrition : item,
        genre: item.genre || role,
        kept
    };
}


/* ========================================
   05. PICK NEW DISH
======================================== */

function pickNewMealItem(role, usedNames) {
    if (role === "メイン") {
        let candidates = getMealMainCandidates().filter(item =>
            !usedNames.has(item.name)
        );

        if (candidates.length === 0) {
            candidates = getMealMainCandidates();
        }

        if (candidates.length === 0) return null;

        const item = candidates[Math.floor(Math.random() * candidates.length)];
        return createMealItem(item, role);
    }

    const item = chooseMealSide(getMealPool(role), usedNames);

    if (!item) return null;

    return createMealItem(item, role);
}


/* ========================================
   06. CALCULATE TOTALS
======================================== */

function calculateMealTotals() {
    return currentMeal.reduce((sum, item) => {
        const n = item.nutrition || {};

        sum.calories += Number(n.calories) || 0;
        sum.fat += Number(n.fat) || 0;
        sum.protein += Number(n.protein) || 0;
        sum.carbs += Number(n.carbs) || 0;

        const fiber = n.fiber !== undefined
            ? Number(n.fiber) || 0
            : estimateDietaryFiber(item.name, item.genre || "");

        sum.fiber += fiber;
        sum.budget += Number(item.budget) || 0;
        sum.time = Math.max(sum.time, Number(item.time) || 0);

        return sum;
    }, {
        calories: 0,
        fat: 0,
        protein: 0,
        carbs: 0,
        fiber: 0,
        budget: 0,
        time: 0
    });
}


/* ========================================
   07. RENDER MEAL
======================================== */

function renderMealResult() {
    const totals = calculateMealTotals();

    const mealHTML = currentMeal.map((item, index) => `
        <div style="
            background:#edf4ef;
            border-radius:14px;
            padding:15px;
            margin-bottom:12px;
            text-align:left;
            border:1px solid ${item.kept ? "#75a98a" : "#dce8df"};
            transition:0.2s;
        ">
            <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                gap:8px;
            ">
                <span style="
                    font-size:11px;
                    color:#64816f;
                    font-weight:bold;
                ">
                    ${item.role}
                </span>

                <span style="
                    font-size:11px;
                    color:${item.kept ? "#43845c" : "#89958c"};
                    font-weight:700;
                ">
                    ${item.kept ? "✓ キープ中" : "未キープ"}
                </span>
            </div>

            <h3 style="
                font-size:18px;
                color:#20394b;
                margin-top:7px;
            ">
                ${item.name}
            </h3>

            <p style="
                font-size:12px;
                color:#687b70;
                margin-top:6px;
            ">
                ⏱ 約${item.time}分　￥ 約${item.budget}円 / 人
            </p>

            <div style="
                display:flex;
                gap:8px;
                margin-top:13px;
            ">
                <button
                    type="button"
                    data-meal-action="keep"
                    data-meal-index="${index}"
                    style="
                        flex:1;
                        padding:9px 6px;
                        border-radius:9px;
                        border:1px solid ${item.kept ? "#43845c" : "#cbd8ce"};
                        background:${item.kept ? "#43845c" : "#ffffff"};
                        color:${item.kept ? "#ffffff" : "#45614f"};
                        font-size:12px;
                        font-weight:700;
                        cursor:pointer;
                    "
                >
                    ${item.kept ? "✓ キープ解除" : "☆ キープ"}
                </button>

                <button
                    type="button"
                    data-meal-action="redraw"
                    data-meal-index="${index}"
                    style="
                        flex:1;
                        padding:9px 6px;
                        border-radius:9px;
                        border:1px solid #cbd8ce;
                        background:#ffffff;
                        color:#45614f;
                        font-size:12px;
                        font-weight:700;
                        cursor:pointer;
                    "
                    ${item.kept ? "disabled" : ""}
                >
                    ↻ 引き直す
                </button>
            </div>
        </div>
    `).join("");

    resultCard.innerHTML = `
        <div class="dish-result">
            <span class="result-label">TODAY'S MENU</span>

            <div class="result-decoration">✦</div>

            <h2>今日の献立</h2>

            <p class="result-message">
                ${currentMeal.length}品の献立が完成！
            </p>

            <p style="
                font-size:12px;
                color:#8291a9;
                margin-top:8px;
            ">
                気に入った料理はキープ、変更したい料理だけ引き直せます。
            </p>

            <div style="margin-top:20px;">
                ${mealHTML}
            </div>

            ${renderNutritionGraph(totals)}

            <div style="
                margin-top:16px;
                padding:16px;
                background:#edf4ef;
                border-radius:14px;
                text-align:left;
            ">
                <h3 style="
                    font-size:15px;
                    color:#294b40;
                    margin-bottom:12px;
                ">
                    献立全体の目安
                </h3>

                <p style="font-size:13px;color:#294b40;">
                    ⏱ 調理時間の目安：約${totals.time}分
                </p>

                <p style="
                    font-size:13px;
                    color:#294b40;
                    margin-top:6px;
                ">
                    ￥ 合計予算の目安：約${totals.budget}円 / 人
                </p>
            </div>

            <p style="
                font-size:11px;
                color:#8291a9;
                margin-top:12px;
                text-align:left;
            ">
                ※栄養・予算は一般的な材料と分量を想定した概算です。
                調理時間は各料理のうち最も長い時間を目安にしています。
                同時調理の有無によって実際の時間は変わります。
            </p>
        </div>
    `;

    resultCard.classList.remove("is-shuffling");

    pickButton.textContent = "もう一度献立を作る";

    // キープ・引き直しボタン
    resultCard.querySelectorAll("[data-meal-action]").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.mealIndex);
            const action = button.dataset.mealAction;

            if (action === "keep") {
                currentMeal[index].kept = !currentMeal[index].kept;
                renderMealResult();
            }

            if (action === "redraw") {
                redrawMealItem(index);
            }
        });
    });
}


/* ========================================
   08. REDRAW ONE DISH
======================================== */

function redrawMealItem(index) {
    const oldItem = currentMeal[index];

    if (!oldItem || oldItem.kept) return;

    const usedNames = new Set(
        currentMeal
            .filter((item, i) => i !== index)
            .map(item => item.name)
    );

    const newItem = pickNewMealItem(oldItem.role, usedNames);

    if (!newItem) {
        alert("別の料理が見つかりませんでした。");
        return;
    }

    currentMeal[index] = newItem;

    resultCard.classList.remove("is-shuffling");
    void resultCard.offsetWidth;
    resultCard.classList.add("is-shuffling");

    renderMealResult();
}


/* ========================================
   09. CREATE MEAL
======================================== */

async function createMeal() {
    if (isMealPicking || isPicking) return;

    const mains = getMealMainCandidates();

    if (mains.length === 0) {
        resultCard.innerHTML = `
            <div class="card-placeholder">
                <span>🔍</span>
                <p>条件に合うメイン料理がありません。</p>
                <p>食材や予算などの条件を変更してみてね。</p>
            </div>
        `;
        return;
    }

    isMealPicking = true;
    pickButton.disabled = true;

    try {
        const previousMeal = [...currentMeal];

        const nextMeal = [];
        const usedNames = new Set();

        // キープした料理を先に引き継ぐ
        previousMeal.forEach((item, index) => {
            if (item.kept && index < mealCount) {
                nextMeal[index] = item;
                usedNames.add(item.name);
            }
        });

        // 空いている枠だけ新しく抽選
        for (let i = 0; i < mealCount; i++) {
            if (nextMeal[i]) continue;

            const role = getMealRole(i);
            const item = pickNewMealItem(role, usedNames);

            if (item) {
                nextMeal[i] = item;
                usedNames.add(item.name);
            }
        }

        currentMeal = nextMeal.filter(Boolean);

        if (currentMeal.length === 0) {
            resultCard.innerHTML = `
                <div class="card-placeholder">
                    <span>🔍</span>
                    <p>献立を作成できませんでした。</p>
                </div>
            `;
            return;
        }

        resultCard.innerHTML = `
            <div class="card-placeholder">
                <span>✦</span>
                <p>今日の献立を組み合わせています...</p>
            </div>
        `;

        resultCard.classList.remove("is-shuffling");
        void resultCard.offsetWidth;
        resultCard.classList.add("is-shuffling");

        await new Promise(resolve => setTimeout(resolve, 700));

        renderMealResult();

    } catch (error) {
        console.error("献立作成エラー:", error);

        resultCard.innerHTML = `
            <div class="card-placeholder">
                <span>⚠️</span>
                <p>献立の作成中にエラーが発生しました。</p>
                <p>ページを再読み込みしてみてね。</p>
            </div>
        `;

    } finally {
        pickButton.disabled = false;
        isMealPicking = false;
    }
}


/* ========================================
   10. INITIALIZE
======================================== */

createMealModeUI();
