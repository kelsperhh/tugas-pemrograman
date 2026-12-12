// Track home page visit
trackVisit("home");

const STORAGE_KEYS = {
  ingredients: "whattocook_ingredients_v1",
  favorites: "whattocook_favorites_v1",
  shopping: "whattocook_shopping_v1"
};

const state = {
  ingredients: loadFromStorage(STORAGE_KEYS.ingredients, []),
  favorites: loadFromStorage(STORAGE_KEYS.favorites, []),
  shoppingList: loadFromStorage(STORAGE_KEYS.shopping, []),
  category: "Semua",
  searchQuery: "",
  maxTime: null,
  matchFilter: "all",
  sortBy: "best",
  sortFast: false
};

// DOM Elements
const ingredientForm = document.getElementById("ingredient-form");
const ingredientInput = document.getElementById("ingredient-input");
const ingredientValidationMsg = document.getElementById("ingredient-validation-msg");
const suggestionsList = document.getElementById("suggestions-list");
const selectedTagsEl = document.getElementById("selected-ingredients");
const quickChipsEl = document.getElementById("quick-chips");
const clearIngredientsBtn = document.getElementById("clear-ingredients-btn");
const wasteBanner = document.getElementById("waste-banner");
const wasteMessage = document.getElementById("waste-message");

const categoryTabs = document.querySelectorAll(".cat-tab");
const categorySelect = document.getElementById("category-select");
const recipeSearchInput = document.getElementById("recipe-search");
const maxTimeInput = document.getElementById("max-time-input");
const filterValidationMsg = document.getElementById("filter-validation-msg");
const matchFilterSelect = document.getElementById("match-filter");
const sortSelect = document.getElementById("sort-select");
const sortFastCheckbox = document.getElementById("sort-fast");
const resultsSummary = document.getElementById("results-summary");
const recipesGrid = document.getElementById("recipes-grid");
const emptyState = document.getElementById("empty-state");
const resetFiltersBtn = document.getElementById("reset-filters-btn");

const pricingGrid = document.getElementById("pricing-grid");
const quickPlanSelect = document.getElementById("quick-plan-select");
const quickPlanPayBtn = document.getElementById("quick-plan-pay-btn");

const recipeModal = document.getElementById("recipe-modal");
const modalContent = document.getElementById("modal-content");
const closeModalBtn = document.getElementById("close-modal-btn");

const drawerModal = document.getElementById("drawer-modal");
const drawerContent = document.getElementById("drawer-content");
const closeDrawerBtn = document.getElementById("close-drawer-btn");

const insightModal = document.getElementById("insight-modal");
const insightContent = document.getElementById("insight-content");
const closeInsightBtn = document.getElementById("close-insight-btn");
const openInsightBtn = document.getElementById("open-insight-btn");

const openFavoritesBtn = document.getElementById("open-favorites-btn");
const openShoppingBtn = document.getElementById("open-shopping-btn");
const favoritesCountEl = document.getElementById("favorites-count");
const shoppingCountEl = document.getElementById("shopping-count");
const presetButtons = document.querySelectorAll(".preset-btn");

// Collect all known ingredient keys for autocomplete
const ALL_KNOWN_INGREDIENTS = Array.from(
  new Set([
    ...POPULAR_INGREDIENTS,
    ...RECIPES.flatMap((recipe) => recipe.ingredients.map((item) => item.key))
  ])
).sort((a, b) => a.localeCompare(b));

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function normalizeIngredient(raw) {
  const cleaned = raw.trim().toLowerCase().replace(/\s+/g, " ");
  if (!cleaned) return "";
  return INGREDIENT_ALIASES[cleaned] || cleaned;
}

function formatIngredientName(name) {
  return name.replace(/\b\w/g, (char) => char.toUpperCase());
}

function addIngredientsFromInput(rawText) {
  const parts = rawText
    .split(",")
    .map(normalizeIngredient)
    .filter(Boolean);

  let changed = false;
  for (const ing of parts) {
    if (!state.ingredients.includes(ing)) {
      state.ingredients.push(ing);
      changed = true;
    }
  }

  if (changed) {
    saveToStorage(STORAGE_KEYS.ingredients, state.ingredients);
    renderAll();
  }
}

function toggleIngredient(name) {
  const normalized = normalizeIngredient(name);
  if (!normalized) return;

  if (state.ingredients.includes(normalized)) {
    state.ingredients = state.ingredients.filter((item) => item !== normalized);
  } else {
    state.ingredients.push(normalized);
  }

  saveToStorage(STORAGE_KEYS.ingredients, state.ingredients);
  renderAll();
}

function evaluateRecipe(recipe) {
  const userSet = new Set(state.ingredients);
  const matched = [];
  const missing = [];

  for (const ing of recipe.ingredients) {
    const hasExact = userSet.has(ing.key);
    const hasPartial =
      hasExact ||
      state.ingredients.some(
        (userIng) => ing.key.includes(userIng) || userIng.includes(ing.key)
      );

    if (hasPartial) {
      matched.push(ing);
    } else {
      missing.push(ing);
    }
  }

  const total = recipe.ingredients.length;
  const percent = total > 0 ? Math.round((matched.length / total) * 100) : 0;

  return {
    ...recipe,
    matched,
    missing,
    matchCount: matched.length,
    missingCount: missing.length,
    percent
  };
}

function getFilteredRecipes() {
  const evaluated = RECIPES.map(evaluateRecipe);

  const filtered = evaluated.filter((recipe) => {
    if (state.category !== "Semua" && recipe.category !== state.category) {
      return false;
    }

    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const inName = recipe.name.toLowerCase().includes(q);
      const inDesc = recipe.description.toLowerCase().includes(q);
      const inIng = recipe.ingredients.some((i) => i.label.toLowerCase().includes(q));
      if (!inName && !inDesc && !inIng) return false;
    }

    if (state.maxTime !== null && recipe.time > state.maxTime) {
      return false;
    }

    if (state.ingredients.length > 0) {
      if (state.matchFilter === "ready" && recipe.missingCount > 0) return false;
      if (state.matchFilter === "almost" && recipe.missingCount > 2) return false;
    } else if (state.matchFilter === "ready") {
      return false;
    }

    return true;
  });

  filtered.sort((a, b) => {
    if (state.sortFast) {
      const aFast = a.time <= 15 ? 1 : 0;
      const bFast = b.time <= 15 ? 1 : 0;
      if (aFast !== bFast) return bFast - aFast;
    }

    if (state.sortBy === "fastest") {
      return a.time - b.time;
    }

    if (state.sortBy === "az") {
      return a.name.localeCompare(b.name);
    }

    if (state.ingredients.length > 0) {
      if (b.percent !== a.percent) return b.percent - a.percent;
      if (a.missingCount !== b.missingCount) return a.missingCount - b.missingCount;
      if (b.matchCount !== a.matchCount) return b.matchCount - a.matchCount;
    }

    return a.time - b.time;
  });

  return { evaluated, filtered };
}

function renderSelectedTags() {
  clearIngredientsBtn.hidden = state.ingredients.length === 0;

  if (state.ingredients.length === 0) {
    selectedTagsEl.innerHTML =
      '<p class="empty-tags">Belum ada bahan dipilih. Klik bahan populer di bawah atau ketik sendiri.</p>';
    return;
  }

  selectedTagsEl.innerHTML = state.ingredients
    .map(
      (ing) => `
      <span class="ing-tag">
        <span>${escapeHtml(formatIngredientName(ing))}</span>
        <button type="button" data-remove-ing="${escapeHtml(ing)}" aria-label="Hapus ${escapeHtml(ing)}">&times;</button>
      </span>
    `
    )
    .join("");
}

function renderQuickChips() {
  quickChipsEl.innerHTML = POPULAR_INGREDIENTS.map((ing) => {
    const isSelected = state.ingredients.includes(ing);
    return `
      <button
        type="button"
        class="quick-chip ${isSelected ? "selected" : ""}"
        data-quick-ing="${escapeHtml(ing)}"
      >
        ${isSelected ? "✓ " : "+ "}${escapeHtml(formatIngredientName(ing))}
      </button>
    `;
  }).join("");
}

function renderWasteBanner(evaluated) {
  if (state.ingredients.length === 0) {
    wasteBanner.hidden = true;
    return;
  }

  const readyCount = evaluated.filter((r) => r.missingCount === 0).length;
  const almostCount = evaluated.filter((r) => r.missingCount > 0 && r.missingCount <= 2).length;

  wasteBanner.hidden = false;
  if (readyCount > 0) {
    wasteMessage.textContent = `Hebat! Ada ${readyCount} menu yang 100% siap dimasak sekarang dari ${state.ingredients.length} bahanmu (plus ${almostCount} menu hampir lengkap).`;
  } else if (almostCount > 0) {
    wasteMessage.textContent = `Dari ${state.ingredients.length} bahan di dapurmu, ada ${almostCount} menu yang hanya kurang 1-2 bahan tambahan.`;
  } else {
    wasteMessage.textContent = `Menampilkan menu terdekat yang memanfaatkan ${state.ingredients.length} bahanmu untuk mengurangi bahan terbuang.`;
  }
}

function renderRecipes(filtered) {
  const hasUserIngredients = state.ingredients.length > 0;

  if (hasUserIngredients) {
    const matchingCount = filtered.filter((r) => r.matchCount > 0).length;
    resultsSummary.textContent = `Menampilkan ${filtered.length} menu (${matchingCount} cocok dengan bahanmu)`;
  } else {
    resultsSummary.textContent = `Menampilkan ${filtered.length} dari ${RECIPES.length} resep pilihan`;
  }

  if (filtered.length === 0) {
    recipesGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  recipesGrid.innerHTML = filtered
    .map((recipe) => {
      const isFav = state.favorites.includes(recipe.id);
      let badgeHtml = "";

      if (hasUserIngredients) {
        if (recipe.missingCount === 0) {
          badgeHtml = '<span class="match-badge match-ready">Siap Masak! 100%</span>';
        } else if (recipe.missingCount <= 2) {
          badgeHtml = `<span class="match-badge match-almost">Kurang ${recipe.missingCount} bahan</span>`;
        } else {
          badgeHtml = `<span class="match-badge match-partial">Cocok ${recipe.percent}%</span>`;
        }
      } else {
        badgeHtml = `<span class="match-badge match-partial">${recipe.ingredients.length} bahan</span>`;
      }

      const previewPills = recipe.ingredients
        .slice(0, 5)
        .map((ing) => {
          const isMatched = recipe.matched.some((m) => m.key === ing.key);
          return `<span class="mini-ing ${isMatched ? "have" : "need"}">${isMatched ? "✓ " : ""}${escapeHtml(formatIngredientName(ing.key))}</span>`;
        })
        .join("");

      const extraCount =
        recipe.ingredients.length > 5
          ? `<span class="mini-ing need">+${recipe.ingredients.length - 5} lagi</span>`
          : "";

      return `
        <article class="recipe-card">
          <div class="card-banner" style="background: ${recipe.bannerBg}">
            <div class="card-emoji-wrap" aria-hidden="true">${recipe.emoji}</div>
            <div class="card-banner-right">
              <button
                type="button"
                class="fav-icon-btn"
                data-fav-id="${recipe.id}"
                aria-label="${isFav ? "Hapus dari favorit" : "Simpan ke favorit"}"
                title="${isFav ? "Hapus dari favorit" : "Simpan ke favorit"}"
              >
                ${isFav ? "❤️" : "🤍"}
              </button>
              ${badgeHtml}
            </div>
          </div>

          <div class="card-body">
            <span class="card-category">${escapeHtml(recipe.category)}</span>
            <h3 class="card-title">${escapeHtml(recipe.name)}</h3>
            <p class="card-desc">${escapeHtml(recipe.description)}</p>

            <div class="card-meta">
              <span>⏱ ${recipe.time} mnt</span>
              <span>🍽 ${escapeHtml(recipe.servings)}</span>
              <span>📊 ${escapeHtml(recipe.difficulty)}</span>
            </div>

            <div class="card-ingredients-preview">
              ${previewPills}
              ${extraCount}
            </div>

            <div class="card-footer">
              <button type="button" class="btn btn-primary" data-open-recipe="${recipe.id}">
                Lihat Resep &amp; Bahan
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateTopbarCounts() {
  favoritesCountEl.textContent = String(state.favorites.length);
  const uncheckedShopping = state.shoppingList.filter((item) => !item.checked).length;
  shoppingCountEl.textContent = String(uncheckedShopping);
}

function renderAll() {
  renderSelectedTags();
  renderQuickChips();
  const { evaluated, filtered } = getFilteredRecipes();
  renderWasteBanner(evaluated);
  renderRecipes(filtered);
  updateTopbarCounts();
}

function openRecipeModal(recipeId) {
  const baseRecipe = RECIPES.find((r) => r.id === recipeId);
  if (!baseRecipe) return;

  const recipe = evaluateRecipe(baseRecipe);
  const isFav = state.favorites.includes(recipe.id);

  const ingredientItems = recipe.ingredients
    .map((ing) => {
      const hasIt = recipe.matched.some((m) => m.key === ing.key);
      return `
        <li class="ingredient-item ${hasIt ? "has-item" : "missing-item"}">
          <div>
            <strong>${escapeHtml(ing.label)}</strong>
            <div style="font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(ing.amount)}</div>
          </div>
          <span class="status-tag">${hasIt ? "✓ Ada" : "Perlu siapkan"}</span>
        </li>
      `;
    })
    .join("");

  const addMissingBtnHtml =
    recipe.missingCount > 0
      ? `<button type="button" class="btn btn-secondary" id="add-missing-shopping-btn" data-recipe-id="${recipe.id}">
           🛒 Tambah ${recipe.missingCount} bahan kurang ke Daftar Belanja
         </button>`
      : `<span class="status-tag" style="color: var(--green);">✓ Semua bahan sudah tersedia!</span>`;

  modalContent.innerHTML = `
    <div class="modal-hero" style="background: ${recipe.bannerBg}">
      <div class="modal-hero-emoji" aria-hidden="true">${recipe.emoji}</div>
      <div>
        <span class="card-category">${escapeHtml(recipe.category)}</span>
        <h2 id="modal-title">${escapeHtml(recipe.name)}</h2>
        <p style="font-size: 0.9rem; color: var(--text-muted);">${escapeHtml(recipe.description)}</p>
      </div>
    </div>

    <div class="modal-stats">
      <span class="stat-chip">⏱ ${recipe.time} menit</span>
      <span class="stat-chip">🍽 ${escapeHtml(recipe.servings)}</span>
      <span class="stat-chip">📊 ${escapeHtml(recipe.difficulty)}</span>
      <span class="stat-chip">✅ Cocok ${recipe.percent}%</span>
      <button type="button" class="stat-chip" id="modal-fav-btn" data-fav-id="${recipe.id}" style="cursor:pointer;">
        ${isFav ? "❤️ Tersimpan di Favorit" : "🤍 Simpan ke Favorit"}
      </button>
    </div>

    <div class="modal-section">
      <div class="modal-section-header">
        <h3>Daftar Bahan yang Dibutuhkan</h3>
        ${addMissingBtnHtml}
      </div>
      <ul class="ingredient-checklist">
        ${ingredientItems}
      </ul>
    </div>

    <div class="modal-section">
      <h3>Langkah Memasak Sederhana</h3>
      <ol class="steps-list">
        ${recipe.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
      </ol>
    </div>

    <div class="tip-box">
      <strong>🌱 Tips Zero-Waste:</strong> ${escapeHtml(recipe.zeroWasteTip)}
    </div>
  `;

  recipeModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeRecipeModal() {
  recipeModal.hidden = true;
  if (drawerModal.hidden) {
    document.body.style.overflow = "";
  }
}

function openShoppingDrawer() {
  const itemsHtml =
    state.shoppingList.length === 0
      ? '<p class="empty-tags" style="margin: 1rem 0;">Daftar belanja masih kosong. Buka salah satu resep lalu klik tombol tambah bahan yang kurang.</p>'
      : `<ul class="drawer-list">
          ${state.shoppingList
            .map(
              (item, index) => `
              <li class="drawer-item">
                <label>
                  <input type="checkbox" data-toggle-shop="${index}" ${item.checked ? "checked" : ""} />
                  <span><strong>${escapeHtml(item.label)}</strong> (${escapeHtml(item.amount)})</span>
                </label>
                <button type="button" class="text-btn" data-remove-shop="${index}">Hapus</button>
              </li>
            `
            )
            .join("")}
         </ul>`;

  drawerContent.innerHTML = `
    <h2 id="drawer-title">🛒 Daftar Belanja</h2>
    <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.3rem;">
      Catat bahan tambahan yang masih kurang agar belanja lebih terencana dan tidak boros.
    </p>
    ${itemsHtml}
    ${
      state.shoppingList.length > 0
        ? `<div style="display:flex; gap:0.6rem; flex-wrap:wrap; margin-top:1rem;">
             <button type="button" class="btn btn-primary" id="copy-shopping-btn">📋 Salin Daftar</button>
             <button type="button" class="btn btn-secondary" id="clear-shopping-btn">🗑️ Kosongkan</button>
           </div>`
        : ""
    }
  `;

  drawerModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function openFavoritesDrawer() {
  const favRecipes = RECIPES.filter((r) => state.favorites.includes(r.id)).map(evaluateRecipe);

  const favHtml =
    favRecipes.length === 0
      ? '<p class="empty-tags" style="margin: 1rem 0;">Belum ada resep favorit. Klik ikon ❤️ pada kartu menu untuk menyimpannya.</p>'
      : `<ul class="drawer-list">
          ${favRecipes
            .map(
              (r) => `
              <li class="drawer-item">
                <div>
                  <strong>${r.emoji} ${escapeHtml(r.name)}</strong>
                  <div style="font-size:0.8rem; color:var(--text-muted);">${escapeHtml(r.category)} • ⏱ ${r.time} mnt</div>
                </div>
                <div style="display:flex; gap:0.4rem;">
                  <button type="button" class="btn btn-primary" style="padding:0.35rem 0.75rem; font-size:0.8rem;" data-drawer-open-recipe="${r.id}">Buka</button>
                  <button type="button" class="text-btn" data-fav-id="${r.id}">Hapus</button>
                </div>
              </li>
            `
            )
            .join("")}
         </ul>`;

  drawerContent.innerHTML = `
    <h2 id="drawer-title">❤️ Menu Favorit Kamu</h2>
    <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.3rem;">
      Resep pilihan yang tersimpan di browser kamu.
    </p>
    ${favHtml}
  `;

  drawerModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDrawerModal() {
  drawerModal.hidden = true;
  if (recipeModal.hidden) {
    document.body.style.overflow = "";
  }
}

function toggleFavorite(recipeId) {
  if (state.favorites.includes(recipeId)) {
    state.favorites = state.favorites.filter((id) => id !== recipeId);
  } else {
    state.favorites.push(recipeId);
  }
  saveToStorage(STORAGE_KEYS.favorites, state.favorites);
  renderAll();
}

function addMissingToShopping(recipeId) {
  const baseRecipe = RECIPES.find((r) => r.id === recipeId);
  if (!baseRecipe) return;

  const evaluated = evaluateRecipe(baseRecipe);
  let added = 0;

  for (const ing of evaluated.missing) {
    const exists = state.shoppingList.some((item) => item.key === ing.key);
    if (!exists) {
      state.shoppingList.push({
        key: ing.key,
        label: ing.label,
        amount: ing.amount,
        checked: false
      });
      added++;
    }
  }

  saveToStorage(STORAGE_KEYS.shopping, state.shoppingList);
  updateTopbarCounts();

  const btn = document.getElementById("add-missing-shopping-btn");
  if (btn) {
    btn.textContent = added > 0 ? `✓ ${added} bahan ditambahkan!` : "✓ Sudah ada di Daftar Belanja";
  }
}

function renderSuggestions(query) {
  const cleaned = query.trim().toLowerCase();
  if (!cleaned) {
    suggestionsList.hidden = true;
    return;
  }

  const lastSegment = cleaned.split(",").pop().trim();
  if (!lastSegment) {
    suggestionsList.hidden = true;
    return;
  }

  const matches = ALL_KNOWN_INGREDIENTS.filter(
    (ing) => ing.includes(lastSegment) && !state.ingredients.includes(ing)
  ).slice(0, 6);

  if (matches.length === 0) {
    suggestionsList.hidden = true;
    return;
  }

  suggestionsList.innerHTML = matches
    .map(
      (ing) => `
      <li>
        <button type="button" data-suggest="${escapeHtml(ing)}">
          <span>${escapeHtml(formatIngredientName(ing))}</span>
          <span style="font-size:0.78rem; color:var(--text-muted);">+ Tambah</span>
        </button>
      </li>
    `
    )
    .join("");
  suggestionsList.hidden = false;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Event Listeners
let validationTimer = null;
function showInlineWarning(el, message) {
  el.textContent = message;
  el.hidden = false;
  clearTimeout(validationTimer);
  validationTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

ingredientForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addIngredientsFromInput(ingredientInput.value);
  ingredientInput.value = "";
  suggestionsList.hidden = true;
  ingredientValidationMsg.hidden = true;
});

ingredientInput.addEventListener("input", (event) => {
  const raw = event.target.value;
  const cleaned = raw.replace(/[^a-zA-Z\s,]/g, "");
  if (cleaned !== raw) {
    event.target.value = cleaned;
    showInlineWarning(
      ingredientValidationMsg,
      "Input bahan hanya menerima huruf, spasi, dan koma (angka/simbol otomatis ditolak)."
    );
  }
  renderSuggestions(cleaned);
});

suggestionsList.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-suggest]");
  if (!btn) return;
  addIngredientsFromInput(btn.dataset.suggest);
  ingredientInput.value = "";
  suggestionsList.hidden = true;
  ingredientInput.focus();
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".input-wrapper")) {
    suggestionsList.hidden = true;
  }
});

selectedTagsEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-remove-ing]");
  if (!btn) return;
  toggleIngredient(btn.dataset.removeIng);
});

quickChipsEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-quick-ing]");
  if (!btn) return;
  toggleIngredient(btn.dataset.quickIng);
});

clearIngredientsBtn.addEventListener("click", () => {
  state.ingredients = [];
  saveToStorage(STORAGE_KEYS.ingredients, state.ingredients);
  renderAll();
});

presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const presetList = PRESETS[btn.dataset.preset];
    if (!presetList) return;
    state.ingredients = [...presetList];
    saveToStorage(STORAGE_KEYS.ingredients, state.ingredients);
    renderAll();
  });
});

function setCategory(cat) {
  state.category = cat;
  categoryTabs.forEach((t) => t.classList.toggle("active", t.dataset.category === cat));
  categorySelect.value = cat;
  renderAll();
}

categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setCategory(tab.dataset.category);
  });
});

categorySelect.addEventListener("change", (event) => {
  setCategory(event.target.value);
});

recipeSearchInput.addEventListener("input", (event) => {
  const raw = event.target.value;
  const cleaned = raw.replace(/[^a-zA-Z\s]/g, "");
  if (cleaned !== raw) {
    event.target.value = cleaned;
    showInlineWarning(
      filterValidationMsg,
      "Pencarian menu hanya menerima huruf (angka/simbol otomatis ditolak)."
    );
  }
  state.searchQuery = cleaned.trim();
  renderAll();
});

maxTimeInput.addEventListener("input", (event) => {
  const raw = event.target.value;
  const cleaned = raw.replace(/\D/g, "");
  if (cleaned !== raw) {
    event.target.value = cleaned;
    showInlineWarning(
      filterValidationMsg,
      "Filter maksimal waktu masak hanya menerima angka (menit)."
    );
  }
  state.maxTime = cleaned ? Number(cleaned) : null;
  renderAll();
});

matchFilterSelect.addEventListener("change", (event) => {
  state.matchFilter = event.target.value;
  renderAll();
});

sortSelect.addEventListener("change", (event) => {
  state.sortBy = event.target.value;
  renderAll();
});

sortFastCheckbox.addEventListener("change", (event) => {
  state.sortFast = event.target.checked;
  renderAll();
});

resetFiltersBtn.addEventListener("click", () => {
  state.category = "Semua";
  state.searchQuery = "";
  state.maxTime = null;
  state.matchFilter = "all";
  state.sortBy = "best";
  state.sortFast = false;

  categoryTabs.forEach((t) => t.classList.toggle("active", t.dataset.category === "Semua"));
  categorySelect.value = "Semua";
  recipeSearchInput.value = "";
  maxTimeInput.value = "";
  matchFilterSelect.value = "all";
  sortSelect.value = "best";
  sortFastCheckbox.checked = false;
  filterValidationMsg.hidden = true;
  renderAll();
});

recipesGrid.addEventListener("click", (event) => {
  const openBtn = event.target.closest("[data-open-recipe]");
  if (openBtn) {
    openRecipeModal(openBtn.dataset.openRecipe);
    return;
  }

  const favBtn = event.target.closest("[data-fav-id]");
  if (favBtn) {
    toggleFavorite(favBtn.dataset.favId);
  }
});

modalContent.addEventListener("click", (event) => {
  const favBtn = event.target.closest("#modal-fav-btn");
  if (favBtn) {
    toggleFavorite(favBtn.dataset.favId);
    openRecipeModal(favBtn.dataset.favId);
    return;
  }

  const addShopBtn = event.target.closest("#add-missing-shopping-btn");
  if (addShopBtn) {
    addMissingToShopping(addShopBtn.dataset.recipeId);
  }
});

drawerContent.addEventListener("click", (event) => {
  const openBtn = event.target.closest("[data-drawer-open-recipe]");
  if (openBtn) {
    closeDrawerModal();
    openRecipeModal(openBtn.dataset.drawerOpenRecipe);
    return;
  }

  const favBtn = event.target.closest("[data-fav-id]");
  if (favBtn) {
    toggleFavorite(favBtn.dataset.favId);
    openFavoritesDrawer();
    return;
  }

  const removeShopBtn = event.target.closest("[data-remove-shop]");
  if (removeShopBtn) {
    const idx = Number(removeShopBtn.dataset.removeShop);
    state.shoppingList.splice(idx, 1);
    saveToStorage(STORAGE_KEYS.shopping, state.shoppingList);
    updateTopbarCounts();
    openShoppingDrawer();
    return;
  }

  if (event.target.id === "clear-shopping-btn") {
    state.shoppingList = [];
    saveToStorage(STORAGE_KEYS.shopping, state.shoppingList);
    updateTopbarCounts();
    openShoppingDrawer();
    return;
  }

  if (event.target.id === "copy-shopping-btn") {
    const lines = state.shoppingList.map(
      (item) => `${item.checked ? "[x]" : "[ ]"} ${item.label} (${item.amount})`
    );
    if (navigator.clipboard) {
      navigator.clipboard.writeText(lines.join("\n"));
      event.target.textContent = "✓ Tersalin!";
    }
  }
});

drawerContent.addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-toggle-shop]");
  if (!checkbox) return;
  const idx = Number(checkbox.dataset.toggleShop);
  if (state.shoppingList[idx]) {
    state.shoppingList[idx].checked = checkbox.checked;
    saveToStorage(STORAGE_KEYS.shopping, state.shoppingList);
    updateTopbarCounts();
  }
});

openShoppingBtn.addEventListener("click", openShoppingDrawer);
openFavoritesBtn.addEventListener("click", openFavoritesDrawer);

closeModalBtn.addEventListener("click", closeRecipeModal);
recipeModal.addEventListener("click", (event) => {
  if (event.target === recipeModal) closeRecipeModal();
});

closeDrawerBtn.addEventListener("click", closeDrawerModal);
drawerModal.addEventListener("click", (event) => {
  if (event.target === drawerModal) closeDrawerModal();
});

function startCheckout(planId) {
  const plan = SAAS_PLANS.find((p) => p.id === planId) || SAAS_PLANS[0];
  trackPayClick(plan.id, plan.name, plan.price);
  const currentParams = new URLSearchParams(window.location.search);
  const targetParams = new URLSearchParams();
  targetParams.set("plan", plan.id);
  const utm = currentParams.get("utm_source") || currentParams.get("src");
  if (utm) targetParams.set("utm_source", utm);
  window.location.href = `checkout.html?${targetParams.toString()}`;
}

function renderPricingSection() {
  const freeCard = `
    <article class="pricing-card">
      <div class="pricing-badge">Paket Dasar</div>
      <h3>WhatToCook Free</h3>
      <div class="pricing-price">Rp 0 <span>/ selamanya</span></div>
      <p class="pricing-desc">Pencari menu resep harian dari bahan sisa di kulkas.</p>
      <ul class="pricing-features">
        <li>✓ Pencarian 18 resep berdasarkan bahan</li>
        <li>✓ Filter kategori &amp; waktu masak</li>
        <li>✓ Daftar belanja dasar</li>
      </ul>
      <a href="#ingredient-form" class="btn btn-secondary" style="width:100%;">Pakai Gratis</a>
    </article>
  `;

  const paidCards = SAAS_PLANS.map(
    (plan, index) => `
      <article class="pricing-card ${index === 0 ? "featured" : ""}">
        <div class="pricing-badge ${index === 0 ? "accent" : ""}">${escapeHtml(plan.badge)}</div>
        <h3>${escapeHtml(plan.name)}</h3>
        <div class="pricing-price">${formatRupiah(plan.price)} <span>${escapeHtml(plan.period)}</span></div>
        <p class="pricing-desc">${escapeHtml(plan.description)}</p>
        <ul class="pricing-features">
          ${plan.features.map((f) => `<li>✓ ${escapeHtml(f)}</li>`).join("")}
        </ul>
        <button type="button" class="btn btn-primary" style="width:100%;" data-buy-plan="${escapeHtml(plan.id)}">
          Pesan &amp; Bayar →
        </button>
      </article>
    `
  ).join("");

  pricingGrid.innerHTML = freeCard + paidCards;
}

pricingGrid.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-buy-plan]");
  if (!btn) return;
  startCheckout(btn.dataset.buyPlan);
});

quickPlanPayBtn.addEventListener("click", () => {
  startCheckout(quickPlanSelect.value);
});

openInsightBtn.addEventListener("click", () => {
  renderInsightModal(insightContent);
  insightModal.hidden = false;
  document.body.style.overflow = "hidden";
});

function closeInsightModal() {
  insightModal.hidden = true;
  if (recipeModal.hidden && drawerModal.hidden) {
    document.body.style.overflow = "";
  }
}

closeInsightBtn.addEventListener("click", closeInsightModal);
insightModal.addEventListener("click", (event) => {
  if (event.target === insightModal) closeInsightModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeRecipeModal();
    closeDrawerModal();
    closeInsightModal();
  }
});

// Initial Render
renderPricingSection();
renderAll();
