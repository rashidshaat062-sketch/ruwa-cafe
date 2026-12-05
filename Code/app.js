// بيانات المنيو — يمكنك تعديل الأسماء والأسعار بسهولة من هنا
const MENU_ITEMS = [
  {
    id: "flat-white",
    category: "hot",
    name: "فلات وايت كلاسيك",
    enName: "Classic Flat White",
    desc: "إسبريسو مزدوج غني مع حليب مبخر ناعم برغوة مخملية متوازنة.",
    price: 18,
    calories: "145 سعرة",
    badge: "الأكثر مبيعاً",
    badgeClass: "",
    image: "images/menu-flat-white.jpg",
    hasSizes: true,
    largeDelta: 4,
  },
  {
    id: "cortado",
    category: "hot",
    name: "كورتادو إسبريسو مزدوج",
    enName: "Double Cortado",
    desc: "جرعتان من الإسبريسو المحمّص مع كمية متساوية من الحليب الدافئ.",
    price: 16,
    calories: "95 سعرة",
    badge: "",
    badgeClass: "",
    image: "images/menu-cortado.jpg",
    hasSizes: false,
    largeDelta: 0,
  },
  {
    id: "v60-ethiopia",
    category: "hot",
    name: "قهوة مقطرة V60 — إثيوبيا",
    enName: "Ethiopia Yirgacheffe V60",
    desc: "استخلاص يدوي يبرز إيحاءات الخوخ والياسمين وحلاوة الشاي الأبيض.",
    price: 24,
    calories: "5 سعرات",
    badge: "توصية الباريستا",
    badgeClass: "sage",
    image: "images/story-v60.jpg",
    hasSizes: false,
    largeDelta: 0,
  },
  {
    id: "iced-spanish",
    category: "cold",
    name: "آيس سبانش لاتيه",
    enName: "Iced Spanish Latte",
    desc: "إسبريسو بارد ممزوج بالحليب المكثف المحلى والحليب الطازج فوق الثلج.",
    price: 22,
    calories: "240 سعرة",
    badge: "الأكثر مبيعاً",
    badgeClass: "",
    image: "images/menu-iced-spanish.svg",
    hasSizes: true,
    largeDelta: 5,
  },
  {
    id: "iced-matcha",
    category: "cold",
    name: "آيس ماتشا بالشوفان",
    enName: "Ceremonial Oat Matcha",
    desc: "ماتشا يابانية احتفالية مخفوقة مع حليب الشوفان العضوي ولمسة فانيليا.",
    price: 25,
    calories: "170 سعرة",
    badge: "جديد",
    badgeClass: "sage",
    image: "images/menu-iced-matcha.jpg",
    hasSizes: true,
    largeDelta: 5,
  },
  {
    id: "cold-brew",
    category: "cold",
    name: "كولد برو بالبرتقال",
    enName: "Citrus Cold Brew",
    desc: "قهوة منقوعة على البارد 18 ساعة مع شريحة برتقال مجفف ونعومة الكراميل.",
    price: 23,
    calories: "15 سعرة",
    badge: "",
    badgeClass: "",
    image: "images/menu-cold-brew.svg",
    hasSizes: true,
    largeDelta: 4,
  },
  {
    id: "french-croissant",
    category: "bakery",
    name: "كرواسون الزبدة الفرنسي",
    enName: "French Butter Croissant",
    desc: "طبقات مقرمشة ذهبية مخبوزة بالزبدة الفرنسية الفاخرة كل صباح.",
    price: 17,
    calories: "310 سعرات",
    badge: "طازج صباحاً",
    badgeClass: "",
    image: "images/menu-croissant.jpg",
    hasSizes: false,
    largeDelta: 0,
  },
  {
    id: "san-sebastian",
    category: "bakery",
    name: "سان سيباستيان تشيز كيك",
    enName: "Basque Cheesecake",
    desc: "تشيز كيك إسباني كريمي بقشرة مكرملة يقدم مع صوص الشوكولاتة الداكنة.",
    price: 28,
    calories: "420 سعرة",
    badge: "توصية الباريستا",
    badgeClass: "sage",
    image: "images/menu-cheesecake.svg",
    hasSizes: false,
    largeDelta: 0,
  },
];

// بيانات قسم الكيك الفاخر — 8 أنواع متوفرة بالقطعة أو كيكة كاملة (8 قطع)
const CAKE_ITEMS = [
  {
    id: "cake-san-sebastian",
    category: "cheesecake",
    name: "تشيز كيك سان سيباستيان",
    enName: "Burnt Basque Cheesecake",
    desc: "قوام كريمي ذائب من الداخل مع طبقة كراميل محمّصة وصوص شوكولاتة بلجيكية.",
    price: 28,
    wholePrice: 175,
    calories: "420 سعرة",
    badge: "الأكثر طلباً",
    badgeClass: "",
    image: "images/menu-cheesecake.svg",
  },
  {
    id: "cake-blueberry",
    category: "cheesecake",
    name: "تشيز كيك التوت الأزرق",
    enName: "Blueberry Velvet Cheesecake",
    desc: "قاعدة بسكويت مقرمشة مع كريمة جبن باردة وصوص التوت الأزرق الطبيعي.",
    price: 26,
    wholePrice: 165,
    calories: "380 سعرة",
    badge: "منعش",
    badgeClass: "sage",
    image: "images/cake-blueberry.svg",
  },
  {
    id: "cake-triple-choc",
    category: "chocolate",
    name: "تريبل شوكليت فادج",
    enName: "Triple Chocolate Fudge",
    desc: "ثلاث طبقات إسفنج كاكاو فاخر محشوة ومغطاة بغاناش الشوكولاتة الداكنة.",
    price: 27,
    wholePrice: 170,
    calories: "460 سعرة",
    badge: "الأكثر مبيعاً",
    badgeClass: "",
    image: "images/cake-chocolate.svg",
  },
  {
    id: "cake-tiramisu",
    category: "chocolate",
    name: "تيراميسو الإسبريسو",
    enName: "Espresso Mascarpone Tiramisu",
    desc: "طبقات مشبعة بإسبريسو رُواء المختص مع كريمة الماسكاربوني ورشة كاكاو.",
    price: 27,
    wholePrice: 170,
    calories: "365 سعرة",
    badge: "توصية الباريستا",
    badgeClass: "sage",
    image: "images/cake-tiramisu.svg",
  },
  {
    id: "cake-red-velvet",
    category: "classic",
    name: "ريد فيلفيت المخملية",
    enName: "Classic Red Velvet",
    desc: "كيك مخملي أحمر بطبقات كريمة الجبن الغنية ولمسة فانيليا ناعمة.",
    price: 25,
    wholePrice: 155,
    calories: "390 سعرة",
    badge: "",
    badgeClass: "",
    image: "images/cake-red-velvet.svg",
  },
  {
    id: "cake-medovik",
    category: "classic",
    name: "كيكة العسل الروسية (ميدوفيك)",
    enName: "Honey Medovik Layer Cake",
    desc: "طبقات رقيقة محمصة بالعسل الطبيعي مع كريمة مخفوقة خفيفة ومقرمشات ذهبية.",
    price: 26,
    wholePrice: 165,
    calories: "355 سعرة",
    badge: "طازجة يومياً",
    badgeClass: "",
    image: "images/cake-honey.svg",
  },
  {
    id: "cake-pistachio",
    category: "classic",
    name: "كيكة الفستق والزعفران",
    enName: "Pistachio Saffron Cake",
    desc: "إسفنج الفستق الحلبي الفاخر مسقى بحليب الزعفران ومزين بالفستق المجروش.",
    price: 29,
    wholePrice: 185,
    calories: "410 سعرة",
    badge: "جديد",
    badgeClass: "sage",
    image: "images/cake-pistachio.svg",
  },
  {
    id: "cake-fruit",
    category: "fruit",
    name: "كيكة المانجو والفراولة",
    enName: "Mango Strawberry Shortcake",
    desc: "كيك فانيليا هشة مع كريمة خفيفة وقطع المانجو الطازجة والفراولة.",
    price: 25,
    wholePrice: 160,
    calories: "320 سعرة",
    badge: "خفيفة",
    badgeClass: "sage",
    image: "images/cake-fruit.svg",
  },
];

// بيانات محاصيل القهوة المختصة
const ORIGINS = {
  ethiopia: {
    name: "إثيوبيا — يورغاتشيف",
    en: "ETHIOPIA YIRGACHEFFE",
    desc: "محصول زهري ناعم بحمضية فاكهية متوازنة ولمسة حلوة تشبه الشاي الأبيض، مثالي للترشيح اليدوي.",
    notes: "خوخ، ياسمين، برغموت",
    process: "مغسولة (Washed)",
    altitude: "2,050 متر",
  },
  colombia: {
    name: "كولومبيا — ويلا بينك بوربون",
    en: "COLOMBIA HUILA PINK BOURBON",
    desc: "قوام متوسط غني بحلاوة التوت الأحمر والكراميل، رائع لمشروبات الإسبريسو والقهوة المقطرة.",
    notes: "توت أحمر، كراميل، شوكولاتة",
    process: "عسلية (Honey)",
    altitude: "1,850 متر",
  },
  yemen: {
    name: "اليمن — حراز",
    en: "YEMEN HARAZ HERITAGE",
    desc: "محصول عربي أصيل بعمق عطري فريد وقوام مخملي ولمسات توابل دافئة وفاكهة مجففة.",
    notes: "تين مجفف، كاكاو، هيل ناعم",
    process: "مجففة (Natural)",
    altitude: "2,300 متر",
  },
};

const STORAGE_CART_KEY = "ruwa_cafe_cart_v1";

const state = {
  category: "all",
  search: "",
  selectedSizes: {}, // { itemId: "regular" | "large" }
  cakeCategory: "all",
  selectedCakeFormats: {}, // { cakeId: "slice" | "whole" }
  cart: loadCart(),
  fulfillment: "pickup", // "pickup" | "delivery"
  promoApplied: false,
  activeOrderId: null,
};

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(state.cart));
  } catch {
    // تجاهل أخطاء التخزين في الوضع الخاص
  }
}

// عناصر DOM
const menuGrid = document.getElementById("menu-grid");
const emptyMenuState = document.getElementById("empty-menu-state");
const menuSearch = document.getElementById("menu-search");
const categoryTabs = document.getElementById("category-tabs");
const resetMenuFilterBtn = document.getElementById("reset-menu-filter");
const cakesGrid = document.getElementById("cakes-grid");
const cakeCategoryTabs = document.getElementById("cake-category-tabs");

const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const browseFromCartBtn = document.getElementById("browse-from-cart");
const cartCountEl = document.getElementById("cart-count");
const cartSubtitleEl = document.getElementById("cart-subtitle");
const cartItemsEl = document.getElementById("cart-items");
const cartEmptyEl = document.getElementById("cart-empty");
const cartFooterEl = document.getElementById("cart-footer");
const orderSuccessEl = document.getElementById("order-success");
const liveOrderStatusEl = document.getElementById("live-order-status");
const newOrderBtn = document.getElementById("new-order-btn");

const promoInput = document.getElementById("promo-input");
const applyPromoBtn = document.getElementById("apply-promo-btn");
const promoMsg = document.getElementById("promo-msg");
const subtotalVal = document.getElementById("subtotal-val");
const discountLine = document.getElementById("discount-line");
const discountVal = document.getElementById("discount-val");
const deliveryVal = document.getElementById("delivery-val");
const totalVal = document.getElementById("total-val");
const checkoutForm = document.getElementById("checkout-form");
const toastEl = document.getElementById("toast");

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

// التنقل للجوال
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mainNav = document.getElementById("main-nav");
if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// محول محاصيل القهوة في قسم القصة
document.querySelectorAll(".origin-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.origin;
    const origin = ORIGINS[key];
    if (!origin) return;

    document.querySelectorAll(".origin-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    document.getElementById("origin-name").textContent = origin.name;
    document.getElementById("origin-en").textContent = origin.en;
    document.getElementById("origin-desc").textContent = origin.desc;
    document.getElementById("origin-notes").textContent = origin.notes;
    document.getElementById("origin-process").textContent = origin.process;
    document.getElementById("origin-altitude").textContent = origin.altitude;
  });
});

// عرض المنيو
function getItemPrice(item, size) {
  return size === "large" && item.hasSizes ? item.price + item.largeDelta : item.price;
}

function renderMenu() {
  const query = state.search.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCategory = state.category === "all" || item.category === state.category;
    const matchQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.enName.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = "";
    emptyMenuState.classList.remove("hidden");
    return;
  }

  emptyMenuState.classList.add("hidden");
  menuGrid.innerHTML = filtered
    .map((item) => {
      const selectedSize = state.selectedSizes[item.id] || "regular";
      const currentPrice = getItemPrice(item, selectedSize);

      return `
        <article class="menu-card">
          <div class="menu-card-media">
            <img src="${item.image}" alt="${item.name}" loading="lazy" />
            ${item.badge ? `<span class="item-badge ${item.badgeClass}">${item.badge}</span>` : ""}
          </div>
          <div class="menu-card-body">
            <div class="menu-card-top">
              <h3 class="menu-card-title">${item.name}</h3>
              <span class="menu-card-cal">${item.calories}</span>
            </div>
            <div class="menu-card-sub">${item.enName}</div>
            <p class="menu-card-desc">${item.desc}</p>
            ${
              item.hasSizes
                ? `
              <div class="size-picker" role="group" aria-label="اختر الحجم">
                <button type="button" class="size-pill ${selectedSize === "regular" ? "active" : ""}" data-id="${item.id}" data-size="regular">وسط</button>
                <button type="button" class="size-pill ${selectedSize === "large" ? "active" : ""}" data-id="${item.id}" data-size="large">كبير (+${item.largeDelta} ر.س)</button>
              </div>
            `
                : ""
            }
            <div class="menu-card-footer">
              <span class="price-tag">${currentPrice} ر.س</span>
              <button type="button" class="add-to-cart-btn" data-add-id="${item.id}">+ أضف للسلة</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// أحداث تصنيفات المنيو والبحث
categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;
  state.category = btn.dataset.category;
  categoryTabs.querySelectorAll(".cat-btn").forEach((b) => {
    b.classList.remove("active");
    b.setAttribute("aria-selected", "false");
  });
  btn.classList.add("active");
  btn.setAttribute("aria-selected", "true");
  renderMenu();
});

menuSearch.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderMenu();
});

resetMenuFilterBtn.addEventListener("click", () => {
  state.category = "all";
  state.search = "";
  menuSearch.value = "";
  categoryTabs.querySelectorAll(".cat-btn").forEach((b) => {
    const active = b.dataset.category === "all";
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
  });
  renderMenu();
});

menuGrid.addEventListener("click", (e) => {
  const sizeBtn = e.target.closest(".size-pill");
  if (sizeBtn) {
    state.selectedSizes[sizeBtn.dataset.id] = sizeBtn.dataset.size;
    renderMenu();
    return;
  }

  const addBtn = e.target.closest(".add-to-cart-btn");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
  }
});

// عرض وتفاعل قسم الكيك
function getCakePrice(cake, format) {
  return format === "whole" ? cake.wholePrice : cake.price;
}

function renderCakes() {
  if (!cakesGrid) return;
  const filtered = CAKE_ITEMS.filter(
    (cake) => state.cakeCategory === "all" || cake.category === state.cakeCategory
  );

  cakesGrid.innerHTML = filtered
    .map((cake) => {
      const format = state.selectedCakeFormats[cake.id] || "slice";
      const currentPrice = getCakePrice(cake, format);
      return `
        <article class="menu-card">
          <div class="menu-card-media">
            <img src="${cake.image}" alt="${cake.name}" loading="lazy" />
            ${cake.badge ? `<span class="item-badge ${cake.badgeClass}">${cake.badge}</span>` : ""}
          </div>
          <div class="menu-card-body">
            <div class="menu-card-top">
              <h3 class="menu-card-title">${cake.name}</h3>
              <span class="menu-card-cal">${cake.calories}</span>
            </div>
            <div class="menu-card-sub">${cake.enName}</div>
            <p class="menu-card-desc">${cake.desc}</p>
            <div class="size-picker" role="group" aria-label="اختر الكمية">
              <button type="button" class="size-pill ${format === "slice" ? "active" : ""}" data-cake-id="${cake.id}" data-cake-format="slice">قطعة</button>
              <button type="button" class="size-pill ${format === "whole" ? "active" : ""}" data-cake-id="${cake.id}" data-cake-format="whole">كاملة (8 قطع)</button>
            </div>
            <div class="menu-card-footer">
              <span class="price-tag">${currentPrice} ر.س</span>
              <button type="button" class="add-to-cart-btn" data-add-cake-id="${cake.id}">+ أضف للسلة</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

if (cakeCategoryTabs) {
  cakeCategoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cake-cat]");
    if (!btn) return;
    state.cakeCategory = btn.dataset.cakeCat;
    cakeCategoryTabs.querySelectorAll("[data-cake-cat]").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderCakes();
  });
}

if (cakesGrid) {
  cakesGrid.addEventListener("click", (e) => {
    const formatBtn = e.target.closest("[data-cake-format]");
    if (formatBtn) {
      state.selectedCakeFormats[formatBtn.dataset.cakeId] = formatBtn.dataset.cakeFormat;
      renderCakes();
      return;
    }
    const addBtn = e.target.closest("[data-add-cake-id]");
    if (addBtn) {
      addCakeToCart(addBtn.dataset.addCakeId);
    }
  });
}

// منطق السلة
function pushCartEntry({ id, name, image, optionKey, optionLabel, unitPrice }) {
  const cartKey = `${id}__${optionKey}`;
  const existing = state.cart.find((c) => c.key === cartKey);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key: cartKey,
      id,
      name,
      image,
      sizeLabel: optionLabel,
      unitPrice,
      qty: 1,
    });
  }

  orderSuccessEl.classList.add("hidden");
  saveCart();
  renderCart();
  showToast(`تمت إضافة "${name} (${optionLabel})" إلى السلة`);
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;

  const size = item.hasSizes ? state.selectedSizes[item.id] || "regular" : "standard";
  pushCartEntry({
    id: item.id,
    name: item.name,
    image: item.image,
    optionKey: size,
    optionLabel: size === "large" ? "كبير" : size === "regular" ? "وسط" : "حجم موحد",
    unitPrice: getItemPrice(item, size),
  });
}

function addCakeToCart(cakeId) {
  const cake = CAKE_ITEMS.find((c) => c.id === cakeId);
  if (!cake) return;

  const format = state.selectedCakeFormats[cake.id] || "slice";
  pushCartEntry({
    id: cake.id,
    name: cake.name,
    image: cake.image,
    optionKey: format,
    optionLabel: format === "whole" ? "كيكة كاملة" : "قطعة",
    unitPrice: getCakePrice(cake, format),
  });
}

function updateCartQty(key, delta) {
  const item = state.cart.find((c) => c.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((c) => c.key !== key);
  }
  saveCart();
  renderCart();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((c) => c.key !== key);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = String(totalCount);
  cartSubtitleEl.textContent =
    totalCount === 0 ? "سلتك فارغة" : `اخترت ${totalCount} ${totalCount === 1 ? "صنف" : "أصناف"}`;

  const hasItems = state.cart.length > 0;
  cartEmptyEl.classList.toggle("hidden", hasItems || !orderSuccessEl.classList.contains("hidden"));
  cartFooterEl.classList.toggle("hidden", !hasItems);

  if (!hasItems) {
    cartItemsEl.innerHTML = "";
    return;
  }

  cartItemsEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-meta">${item.sizeLabel} • ${item.unitPrice} ر.س</div>
          <div class="cart-item-controls">
            <div class="qty-box">
              <button type="button" data-qty-delta="1" data-key="${item.key}" aria-label="زيادة الكمية">+</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-delta="-1" data-key="${item.key}" aria-label="إنقاص الكمية">−</button>
            </div>
            <button type="button" class="remove-item-btn" data-remove-key="${item.key}">حذف</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = state.fulfillment === "delivery" ? (subtotal >= 80 ? 0 : 12) : 0;
  const finalTotal = Math.max(0, subtotal - discount + deliveryFee);

  subtotalVal.textContent = `${subtotal} ر.س`;
  discountLine.classList.toggle("hidden", !state.promoApplied);
  discountVal.textContent = `-${discount} ر.س`;
  deliveryVal.textContent =
    state.fulfillment === "pickup" ? "مجاناً" : deliveryFee === 0 ? "مجاناً (فوق 80 ر.س)" : `${deliveryFee} ر.س`;
  totalVal.textContent = `${finalTotal} ر.س`;
}

cartItemsEl.addEventListener("click", (e) => {
  const qtyBtn = e.target.closest("[data-qty-delta]");
  if (qtyBtn) {
    updateCartQty(qtyBtn.dataset.key, Number(qtyBtn.dataset.qtyDelta));
    return;
  }
  const removeBtn = e.target.closest("[data-remove-key]");
  if (removeBtn) {
    removeCartItem(removeBtn.dataset.removeKey);
  }
});

document.querySelectorAll(".fulfill-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.fulfillment = btn.dataset.mode;
    document.querySelectorAll(".fulfill-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCart();
  });
});

applyPromoBtn.addEventListener("click", () => {
  const code = promoInput.value.trim().toUpperCase();
  promoMsg.classList.remove("hidden", "error");
  if (code === "RUWA10") {
    state.promoApplied = true;
    promoMsg.textContent = "تم تفعيل كود الخصم 10% بنجاح!";
    renderCart();
  } else {
    state.promoApplied = false;
    promoMsg.classList.add("error");
    promoMsg.textContent = "كود الخصم غير صحيح — جرّب RUWA10";
    renderCart();
  }
});

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.remove("hidden");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.add("hidden");
  cartDrawer.setAttribute("aria-hidden", "true");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

browseFromCartBtn.addEventListener("click", () => {
  closeCart();
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

checkoutForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const customerName = document.getElementById("checkout-name").value.trim();
  if (!customerName || state.cart.length === 0) return;

  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const discount = state.promoApplied ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = state.fulfillment === "delivery" ? (subtotal >= 80 ? 0 : 12) : 0;
  const total = Math.max(0, subtotal - discount + deliveryFee);
  const orderNum = `#RW-${Math.floor(1000 + Math.random() * 9000)}`;

  if (window.RuwaStore) {
    const currentUser = window.RuwaStore.getCurrentUser();
    const created = await window.RuwaStore.createOrder({
      orderNumber: orderNum,
      userId: currentUser ? currentUser.id : null,
      customerName,
      fulfillment: state.fulfillment,
      items: state.cart.map((c) => ({
        name: c.name,
        sizeLabel: c.sizeLabel,
        unitPrice: c.unitPrice,
        qty: c.qty,
      })),
      subtotal,
      discount,
      deliveryFee,
      total,
      promoCode: state.promoApplied ? "RUWA10" : "",
    });
    state.activeOrderId = created.id;
    syncAccountUI();
  }

  document.getElementById("order-number").textContent = orderNum;
  updateLiveOrderBadge("pending", state.fulfillment);
  document.getElementById("order-eta").textContent =
    state.fulfillment === "pickup"
      ? `شكراً يا ${customerName}، قهوتك تجهز للاستلام خلال 10 دقائق.`
      : `شكراً يا ${customerName}، الطلب في طريقه إليك خلال 25-35 دقيقة.`;

  state.cart = [];
  state.promoApplied = false;
  promoInput.value = "";
  promoMsg.classList.add("hidden");
  checkoutForm.reset();
  saveCart();
  orderSuccessEl.classList.remove("hidden");
  renderCart();
});

function updateLiveOrderBadge(status, fulfillment) {
  if (!liveOrderStatusEl || !window.RuwaStore) return;
  let label = window.RuwaStore.ORDER_STATUS_LABELS[status] || "قيد الانتظار";
  if (status === "ready") {
    label = fulfillment === "delivery" ? "جاهز للتوصيل" : "جاهز للاستلام";
  }
  liveOrderStatusEl.textContent = `الحالة الآن: ${label}`;
  liveOrderStatusEl.className = `live-order-status ${status}`;
}

newOrderBtn.addEventListener("click", () => {
  state.activeOrderId = null;
  orderSuccessEl.classList.add("hidden");
  renderCart();
  closeCart();
});

// حجز الطاولة
const reservationForm = document.getElementById("reservation-form");
const bookingConfirmation = document.getElementById("booking-confirmation");
const resDateInput = document.getElementById("res-date");

if (resDateInput) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const todayStr = `${yyyy}-${mm}-${dd}`;
  resDateInput.min = todayStr;
  resDateInput.value = todayStr;
}

reservationForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("res-name").value.trim();
  const phone = document.getElementById("res-phone").value.trim();
  const date = document.getElementById("res-date").value;
  const time = document.getElementById("res-time").value;
  const guests = document.getElementById("res-guests").value;
  const seating = reservationForm.querySelector('input[name="seating"]:checked').value;
  const notes = document.getElementById("res-notes").value.trim();

  if (!name || !phone || !date) {
    showToast("يرجى تعبئة الاسم ورقم الجوال والتاريخ");
    return;
  }

  const bookingCode = `#RW-${Math.floor(2000 + Math.random() * 7999)}`;
  if (window.RuwaStore) {
    const currentUser = window.RuwaStore.getCurrentUser();
    await window.RuwaStore.createReservation({
      bookingCode,
      userId: currentUser ? currentUser.id : null,
      name,
      phone,
      date,
      time,
      guests,
      seating,
      notes,
    });
  }

  document.getElementById("pass-code").textContent = bookingCode;
  const passDetails = document.getElementById("pass-details");
  passDetails.replaceChildren();
  const entries = [
    ["الاسم", name],
    ["الجوال", phone],
    ["الموعد", `${date} • ${time}`],
    ["الأشخاص والجلسة", `${guests} — ${seating}`],
  ];
  entries.forEach(([label, value]) => {
    const cell = document.createElement("div");
    const small = document.createElement("small");
    small.textContent = label;
    const strong = document.createElement("strong");
    strong.textContent = value;
    cell.append(small, strong);
    passDetails.appendChild(cell);
  });

  reservationForm.classList.add("hidden");
  bookingConfirmation.classList.remove("hidden");
  showToast("تم تأكيد حجز طاولتك بنجاح!");
});

document.getElementById("new-booking-btn").addEventListener("click", () => {
  reservationForm.reset();
  if (resDateInput) {
    resDateInput.value = resDateInput.min;
  }
  bookingConfirmation.classList.add("hidden");
  reservationForm.classList.remove("hidden");
});

// النشرة البريدية
document.getElementById("newsletter-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const emailInput = document.getElementById("newsletter-email");
  if (!emailInput.value.trim()) return;
  emailInput.value = "";
  showToast("تم اشتراكك! استخدم كود RUWA10 لخصم 10%");
});

// إغلاق السلة أو نافذة الحساب بزر Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (cartDrawer.classList.contains("open")) {
      closeCart();
    }
    if (accountModal && !accountModal.classList.contains("hidden")) {
      closeAccountModal();
    }
  }
});

// ==================================================
// نظام الحساب الشخصي (التسجيل، الدخول، الاستعادة، الطلبات)
// ==================================================
const accountBtn = document.getElementById("account-btn");
const accountAvatar = document.getElementById("account-avatar");
const accountBtnLabel = document.getElementById("account-btn-label");
const headerPointsPill = document.getElementById("header-points-pill");
const accountModal = document.getElementById("account-modal");
const accountBackdrop = document.getElementById("account-backdrop");
const closeAccountBtn = document.getElementById("close-account-btn");
const accountModalTitle = document.getElementById("account-modal-title");
const accountModalSubtitle = document.getElementById("account-modal-subtitle");

const authView = document.getElementById("auth-view");
const profileView = document.getElementById("profile-view");
const authAlert = document.getElementById("auth-alert");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const recoverForm = document.getElementById("recover-form");
const gotoRecoverBtn = document.getElementById("goto-recover-btn");

const myOrdersList = document.getElementById("my-orders-list");
const myReservationsList = document.getElementById("my-reservations-list");
const profileEditForm = document.getElementById("profile-edit-form");
const copyRecoveryBtn = document.getElementById("copy-recovery-btn");
const logoutBtn = document.getElementById("logout-btn");

const GUEST_AVATAR_SVG = `
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
  </svg>
`;

function escapeText(value) {
  const div = document.createElement("div");
  div.textContent = value == null ? "" : String(value);
  return div.innerHTML;
}

function showAuthAlert(msg, isSuccess = false) {
  if (!authAlert) return;
  if (!msg) {
    authAlert.classList.add("hidden");
    authAlert.textContent = "";
    return;
  }
  authAlert.textContent = msg;
  authAlert.classList.toggle("success", isSuccess);
  authAlert.classList.remove("hidden");
}

function switchAuthTab(tabName) {
  showAuthAlert("");
  document.querySelectorAll(".auth-tab").forEach((t) => {
    const active = t.dataset.authTab === tabName;
    t.classList.toggle("active", active);
    t.setAttribute("aria-selected", String(active));
  });
  loginForm.classList.toggle("hidden", tabName !== "login");
  registerForm.classList.toggle("hidden", tabName !== "register");
  recoverForm.classList.toggle("hidden", tabName !== "recover");
}

function switchProfileTab(tabName) {
  document.querySelectorAll(".profile-tab").forEach((t) => {
    const active = t.dataset.profileTab === tabName;
    t.classList.toggle("active", active);
  });
  document.getElementById("profile-orders-panel").classList.toggle("hidden", tabName !== "orders");
  document.getElementById("profile-reservations-panel").classList.toggle("hidden", tabName !== "reservations");
  document.getElementById("profile-settings-panel").classList.toggle("hidden", tabName !== "settings");
}

function openAccountModal(defaultTab = "login") {
  if (!accountModal) return;
  const user = window.RuwaStore ? window.RuwaStore.getCurrentUser() : null;
  if (!user) {
    switchAuthTab(defaultTab);
  }
  syncAccountUI();
  accountModal.classList.remove("hidden");
  accountBackdrop.classList.remove("hidden");
}

function closeAccountModal() {
  if (!accountModal) return;
  accountModal.classList.add("hidden");
  accountBackdrop.classList.add("hidden");
}

function autofillCustomerForms(user) {
  if (!user) return;
  const checkoutName = document.getElementById("checkout-name");
  const resName = document.getElementById("res-name");
  const resPhone = document.getElementById("res-phone");
  if (checkoutName && !checkoutName.value.trim()) checkoutName.value = user.name;
  if (resName && !resName.value.trim()) resName.value = user.name;
  if (resPhone && !resPhone.value.trim()) resPhone.value = user.phone;
}

async function renderMemberHistory(user) {
  if (!window.RuwaStore || !user) return;
  const snapshot = await window.RuwaStore.getState();

  const myOrders = (snapshot.orders || []).filter((o) => o.userId === user.id);
  if (myOrders.length === 0) {
    myOrdersList.innerHTML = `<div class="empty-history">لا توجد طلبات مسجلة في حسابك بعد. اطلب أول قهوة واكسب +10 نقاط!</div>`;
  } else {
    myOrdersList.innerHTML = myOrders
      .map((order) => {
        const statusLabel = window.RuwaStore.ORDER_STATUS_LABELS[order.status] || order.status;
        const summary = (order.items || [])
          .map((i) => `${Number(i.qty)}× ${escapeText(i.name)}`)
          .join("، ");
        return `
          <div class="history-card">
            <div class="history-card-top">
              <strong>${escapeText(order.orderNumber)}</strong>
              <span class="live-order-status ${escapeText(order.status)}">${escapeText(statusLabel)}</span>
            </div>
            <div class="history-meta">${summary || "طلب قهوة"}</div>
            <div class="history-actions">
              <strong>${Number(order.total || 0)} ر.س</strong>
              <button type="button" class="btn btn-outline btn-sm" data-reorder-id="${escapeText(order.id)}">إعادة الطلب</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  const myReservations = (snapshot.reservations || []).filter((r) => r.userId === user.id);
  if (myReservations.length === 0) {
    myReservationsList.innerHTML = `<div class="empty-history">لا توجد حجوزات طاولات مرتبطة بحسابك حالياً.</div>`;
  } else {
    myReservationsList.innerHTML = myReservations
      .map((res) => {
        const statusLabel = window.RuwaStore.RESERVATION_STATUS_LABELS[res.status] || res.status;
        return `
          <div class="history-card">
            <div class="history-card-top">
              <strong>${escapeText(res.bookingCode)}</strong>
              <span class="live-order-status ${escapeText(res.status)}">${escapeText(statusLabel)}</span>
            </div>
            <div class="history-meta">${escapeText(res.date)} • ${escapeText(res.time)} — ${escapeText(res.guests)} (${escapeText(res.seating)})</div>
          </div>
        `;
      })
      .join("");
  }
}

function syncAccountUI() {
  if (!window.RuwaStore) return;
  const user = window.RuwaStore.getCurrentUser();

  if (!user) {
    accountBtn.classList.remove("logged-in");
    accountAvatar.innerHTML = GUEST_AVATAR_SVG;
    accountBtnLabel.textContent = "حسابي";
    headerPointsPill.classList.add("hidden");

    accountModalTitle.textContent = "حسابك الشخصي في رُواء";
    accountModalSubtitle.textContent = "سجّل حسابك أو ارجع إليه لمتابعة طلباتك ونقاطك";
    authView.classList.remove("hidden");
    profileView.classList.add("hidden");
    return;
  }

  const firstName = user.name.split(/\s+/)[0] || user.name;
  accountBtn.classList.add("logged-in");
  accountAvatar.textContent = firstName.charAt(0);
  accountBtnLabel.textContent = `أهلاً، ${firstName}`;
  headerPointsPill.textContent = `${Number(user.points || 0)} نقطة`;
  headerPointsPill.classList.remove("hidden");

  accountModalTitle.textContent = `مرحباً، ${firstName}`;
  accountModalSubtitle.textContent = `مشروبك المفضل: ${user.favoriteDrink || "فلات وايت كلاسيك"}`;
  authView.classList.add("hidden");
  profileView.classList.remove("hidden");

  document.getElementById("profile-name").textContent = user.name;
  document.getElementById("profile-contact").textContent = user.email ? `${user.phone} • ${user.email}` : user.phone;
  document.getElementById("profile-points").textContent = String(Number(user.points || 0));
  document.getElementById("profile-recovery-code").textContent = user.recoveryCode || "RW-0000";

  document.getElementById("edit-name").value = user.name;
  document.getElementById("edit-drink").value = user.favoriteDrink || "";
  document.getElementById("edit-email").value = user.email || "";

  autofillCustomerForms(user);
  renderMemberHistory(user);
}

if (accountBtn) {
  accountBtn.addEventListener("click", () => openAccountModal("login"));
  closeAccountBtn.addEventListener("click", closeAccountModal);
  accountBackdrop.addEventListener("click", closeAccountModal);

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchAuthTab(tab.dataset.authTab));
  });

  document.querySelectorAll(".profile-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchProfileTab(tab.dataset.profileTab));
  });

  gotoRecoverBtn.addEventListener("click", () => switchAuthTab("recover"));

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const identifier = document.getElementById("login-identifier").value;
    const password = document.getElementById("login-password").value;
    const res = await window.RuwaStore.loginUser({ identifier, password });
    if (!res.ok) {
      showAuthAlert(res.error);
      return;
    }
    loginForm.reset();
    showAuthAlert("");
    syncAccountUI();
    showToast(`أهلاً بعودتك يا ${res.user.name}!`);
  });

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value;
    const phone = document.getElementById("reg-phone").value;
    const email = document.getElementById("reg-email").value;
    const favoriteDrink = document.getElementById("reg-drink").value;
    const password = document.getElementById("reg-password").value;
    const confirm = document.getElementById("reg-password-confirm").value;

    if (password !== confirm) {
      showAuthAlert("كلمتا المرور غير متطابقتين.");
      return;
    }

    const res = await window.RuwaStore.registerUser({
      name,
      phone,
      email,
      password,
      favoriteDrink,
    });
    if (!res.ok) {
      showAuthAlert(res.error);
      return;
    }
    registerForm.reset();
    showAuthAlert("");
    syncAccountUI();
    showToast(`تم إنشاء حسابك! كود الاستعادة: ${res.user.recoveryCode}`);
  });

  recoverForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const identifier = document.getElementById("rec-identifier").value;
    const recoveryCode = document.getElementById("rec-code").value;
    const newPassword = document.getElementById("rec-new-password").value;

    const res = await window.RuwaStore.recoverUser({
      identifier,
      recoveryCode,
      newPassword,
    });
    if (!res.ok) {
      showAuthAlert(res.error);
      return;
    }
    recoverForm.reset();
    showAuthAlert("");
    syncAccountUI();
    showToast(`تمت استعادة حسابك بنجاح، أهلاً يا ${res.user.name}!`);
  });

  profileEditForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = window.RuwaStore.getCurrentUser();
    if (!user) return;
    await window.RuwaStore.updateUserProfile(user.id, {
      name: document.getElementById("edit-name").value.trim(),
      favoriteDrink: document.getElementById("edit-drink").value.trim(),
      email: document.getElementById("edit-email").value.trim(),
    });
    syncAccountUI();
    showToast("تم تحديث بيانات حسابك بنجاح");
  });

  copyRecoveryBtn.addEventListener("click", async () => {
    const code = document.getElementById("profile-recovery-code").textContent;
    try {
      await navigator.clipboard.writeText(code);
      showToast(`تم نسخ كود الاستعادة: ${code}`);
    } catch {
      showToast(`كود الاستعادة الخاص بك هو: ${code}`);
    }
  });

  logoutBtn.addEventListener("click", () => {
    window.RuwaStore.logoutUser();
    switchAuthTab("login");
    syncAccountUI();
    showToast("تم تسجيل الخروج من حسابك");
  });

  myOrdersList.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-reorder-id]");
    if (!btn) return;
    const snapshot = await window.RuwaStore.getState();
    const targetOrder = (snapshot.orders || []).find((o) => o.id === btn.dataset.reorderId);
    if (!targetOrder || !Array.isArray(targetOrder.items)) return;

    targetOrder.items.forEach((pastItem) => {
      const allCatalog = [...MENU_ITEMS, ...CAKE_ITEMS];
      const matched = allCatalog.find((m) => m.name === pastItem.name);
      if (matched) {
        let sizeKey = "standard";
        if (pastItem.sizeLabel === "كبير") sizeKey = "large";
        else if (pastItem.sizeLabel === "وسط") sizeKey = "regular";
        else if (pastItem.sizeLabel === "كيكة كاملة") sizeKey = "whole";
        else if (pastItem.sizeLabel === "قطعة") sizeKey = "slice";
        const cartKey = `${matched.id}__${sizeKey}`;
        const existing = state.cart.find((c) => c.key === cartKey);
        if (existing) {
          existing.qty += Number(pastItem.qty || 1);
        } else {
          state.cart.push({
            key: cartKey,
            id: matched.id,
            name: matched.name,
            image: matched.image,
            sizeLabel: pastItem.sizeLabel,
            unitPrice: pastItem.unitPrice,
            qty: Number(pastItem.qty || 1),
          });
        }
      }
    });

    saveCart();
    renderCart();
    closeAccountModal();
    openCart();
    showToast("تمت إعادة إضافة طلبك السابق إلى السلة");
  });
}

// تشغيل أولي
renderMenu();
renderCakes();
renderCart();
syncAccountUI();

// متابعة حالة الطلب النشط وسجل الحساب مباشرة
if (window.RuwaStore) {
  window.RuwaStore.subscribe(async () => {
    const user = window.RuwaStore.getCurrentUser();
    if (user && accountModal && !accountModal.classList.contains("hidden")) {
      renderMemberHistory(user);
    }
    if (!state.activeOrderId || orderSuccessEl.classList.contains("hidden")) return;
    const latest = await window.RuwaStore.getState();
    const found = latest.orders.find((o) => o.id === state.activeOrderId);
    if (found) {
      updateLiveOrderBadge(found.status, found.fulfillment);
    }
  }, 2500);
}
