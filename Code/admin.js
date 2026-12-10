const CATALOG_ITEMS = [
  { id: "flat-white", name: "فلات وايت كلاسيك", group: "قهوة ساخنة" },
  { id: "cortado", name: "كورتادو إسبريسو مزدوج", group: "قهوة ساخنة" },
  { id: "v60-ethiopia", name: "قهوة مقطرة V60 — إثيوبيا", group: "قهوة ساخنة" },
  { id: "iced-spanish", name: "آيس سبانش لاتيه", group: "مشروبات باردة" },
  { id: "iced-matcha", name: "آيس ماتشا بالشوفان", group: "مشروبات باردة" },
  { id: "cold-brew", name: "كولد برو بالبرتقال", group: "مشروبات باردة" },
  { id: "french-croissant", name: "كرواسون الزبدة الفرنسي", group: "مخبوزات" },
  { id: "san-sebastian", name: "سان سيباستيان تشيز كيك", group: "مخبوزات" },
  { id: "cake-san-sebastian", name: "تشيز كيك سان سيباستيان", group: "قسم الكيك" },
  { id: "cake-blueberry", name: "تشيز كيك التوت الأزرق", group: "قسم الكيك" },
  { id: "cake-triple-choc", name: "تريبل شوكليت فادج", group: "قسم الكيك" },
  { id: "cake-tiramisu", name: "تيراميسو الإسبريسو", group: "قسم الكيك" },
  { id: "cake-red-velvet", name: "ريد فيلفيت المخملية", group: "قسم الكيك" },
  { id: "cake-medovik", name: "كيكة العسل الروسية (ميدوفيك)", group: "قسم الكيك" },
  { id: "cake-pistachio", name: "كيكة الفستق والزعفران", group: "قسم الكيك" },
  { id: "cake-fruit", name: "كيكة المانجو والفراولة", group: "قسم الكيك" },
  { id: "pack-meeting-coffee", name: "بوكس قهوة الاجتماعات", group: "باقات الجمعات" },
  { id: "pack-morning", name: "بوكس صباح رُواء", group: "باقات الجمعات" },
  { id: "pack-celebration", name: "بوكس الاحتفال الكبير", group: "باقات الجمعات" },
];

const state = {
  view: "orders", // "orders" | "reservations" | "availability"
  statusFilter: "all",
  search: "",
  soundEnabled: true,
  orders: [],
  reservations: [],
  unavailableIds: [],
  knownOrderIds: new Set(),
  knownResIds: new Set(),
  initialized: false,
};

const ordersGrid = document.getElementById("orders-grid");
const emptyOrders = document.getElementById("empty-orders");
const reservationsGrid = document.getElementById("reservations-grid");
const emptyReservations = document.getElementById("empty-reservations");
const availabilityGrid = document.getElementById("availability-grid");
const topSellersBar = document.getElementById("top-sellers-bar");
const ordersView = document.getElementById("orders-view");
const reservationsView = document.getElementById("reservations-view");
const availabilityView = document.getElementById("availability-view");

const liveModeText = document.getElementById("live-mode-text");
const soundToggleBtn = document.getElementById("sound-toggle-btn");
const soundIcon = document.getElementById("sound-icon");
const soundLabel = document.getElementById("sound-label");
const demoOrderBtn = document.getElementById("demo-order-btn");
const clearCompletedBtn = document.getElementById("clear-completed-btn");
const adminSearch = document.getElementById("admin-search");
const adminToast = document.getElementById("admin-toast");

let toastTimer = null;
function showToast(msg) {
  adminToast.textContent = msg;
  adminToast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => adminToast.classList.remove("show"), 2600);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

function formatClock(isoStr) {
  try {
    const date = new Date(isoStr);
    return date.toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "الآن";
  }
}

// نغمة تنبيه خفيفة باستخدام Web Audio API عند وصول طلب جديد
function playChime() {
  if (!state.soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [587.33, 880].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  } catch {
    // المتصفح قد يمنع الصوت قبل أول تفاعل للمستخدم
  }
}

function renderKPIs() {
  const pendingCount = state.orders.filter((o) => o.status === "pending").length;
  const preparingCount = state.orders.filter((o) => o.status === "preparing").length;
  const activeRevenue = state.orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + Number(o.total || 0), 0);
  const activeReservations = state.reservations.filter((r) => r.status !== "cancelled").length;

  document.getElementById("kpi-pending").textContent = String(pendingCount);
  document.getElementById("kpi-preparing").textContent = String(preparingCount);
  document.getElementById("kpi-revenue").textContent = `${activeRevenue} ر.س`;
  document.getElementById("kpi-reservations").textContent = String(activeReservations);

  document.getElementById("tab-orders-count").textContent = String(state.orders.length);
  document.getElementById("tab-res-count").textContent = String(state.reservations.length);
  document.getElementById("tab-unavail-count").textContent = String(state.unavailableIds.length);
}

function renderTopSellers() {
  if (!topSellersBar) return;
  const counts = {};
  state.orders
    .filter((o) => o.status !== "cancelled")
    .forEach((o) => {
      (o.items || []).forEach((item) => {
        counts[item.name] = (counts[item.name] || 0) + Number(item.qty || 1);
      });
    });

  const sorted = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  if (sorted.length === 0) {
    topSellersBar.classList.add("hidden");
    return;
  }

  topSellersBar.classList.remove("hidden");
  topSellersBar.innerHTML = `
    <strong>الأكثر طلباً اليوم:</strong>
    ${sorted.map(([name, qty]) => `<span class="top-seller-pill">${escapeHtml(name)} (${qty})</span>`).join("")}
  `;
}

function renderAvailability() {
  if (!availabilityGrid) return;
  const q = state.search.trim().toLowerCase();
  const filtered = CATALOG_ITEMS.filter(
    (item) => !q || item.name.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
  );

  availabilityGrid.innerHTML = filtered
    .map((item) => {
      const soldOut = state.unavailableIds.includes(item.id);
      return `
        <div class="avail-card ${soldOut ? "sold-out" : ""}">
          <div>
            <strong>${escapeHtml(item.name)}</strong>
            <small>${escapeHtml(item.group)}</small>
          </div>
          <button type="button" class="act-btn ${soldOut ? "cancel" : "ready"}" data-toggle-avail="${escapeHtml(item.id)}">
            ${soldOut ? "نفذت الكمية ✕" : "متوفر ✓"}
          </button>
        </div>
      `;
    })
    .join("");
}

function printOrderReceipt(orderId) {
  const order = state.orders.find((o) => o.id === orderId);
  if (!order) return;
  const win = window.open("", "_blank", "width=380,height=600");
  if (!win) return;
  const itemsRows = (order.items || [])
    .map(
      (i) =>
        `<tr><td>${Number(i.qty)}× ${escapeHtml(i.name)} (${escapeHtml(i.sizeLabel)})</td><td style="text-align:left">${Number(i.unitPrice) * Number(i.qty)} ر.س</td></tr>`
    )
    .join("");
  win.document.write(`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"><title>فاتورة ${escapeHtml(order.orderNumber)}</title>
  <style>body{font-family:Tahoma,sans-serif;padding:18px;color:#231712}h2{margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:12px 0}td{padding:6px 0;border-bottom:1px dashed #ccc;font-size:13px}.tot{font-weight:bold;font-size:16px}</style></head>
  <body><h2>رُواء للقهوة المختصة</h2><small>فاتورة طلب ${escapeHtml(order.orderNumber)}</small><p>العميل: ${escapeHtml(order.customerName)}</p>
  <table>${itemsRows}</table><p class="tot">الإجمالي: ${Number(order.total || 0)} ر.س</p></body></html>`);
  win.document.close();
  win.focus();
  win.print();
}

function renderOrders() {
  const q = state.search.trim().toLowerCase();
  const filtered = state.orders.filter((order) => {
    const matchStatus = state.statusFilter === "all" || order.status === state.statusFilter;
    const matchSearch =
      !q ||
      (order.orderNumber || "").toLowerCase().includes(q) ||
      (order.customerName || "").toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  if (filtered.length === 0) {
    ordersGrid.innerHTML = "";
    emptyOrders.classList.remove("hidden");
    return;
  }

  emptyOrders.classList.add("hidden");
  ordersGrid.innerHTML = filtered
    .map((order) => {
      const statusLabel = window.RuwaStore.ORDER_STATUS_LABELS[order.status] || order.status;
      const modeLabel = order.fulfillment === "delivery" ? "توصيل" : "استلام من الفرع";
      const itemsHtml = (order.items || [])
        .map(
          (item) => `
          <li>
            <span>${Number(item.qty)} × ${escapeHtml(item.name)} <small>(${escapeHtml(item.sizeLabel)})</small></span>
            <strong>${Number(item.unitPrice) * Number(item.qty)} ر.س</strong>
          </li>
        `
        )
        .join("");

      const actionsHtml = getOrderActionButtons(order);

      return `
        <article class="ticket-card status-${escapeHtml(order.status)}">
          <div class="ticket-head">
            <div>
              <span class="ticket-code">${escapeHtml(order.orderNumber)}</span>
              <span class="ticket-time">وصل الساعة ${escapeHtml(formatClock(order.createdAt))}</span>
            </div>
            <span class="status-badge ${escapeHtml(order.status)}">${escapeHtml(statusLabel)}</span>
          </div>

          <div class="customer-meta">
            <strong>العميل: ${escapeHtml(order.customerName)} ${order.userId ? '<span class="mode-tag">عضو</span>' : ""}</strong>
            <span class="mode-tag">${modeLabel}</span>
          </div>

          <ul class="ticket-items">${itemsHtml}</ul>

          <div class="ticket-total-row">
            <span>الإجمالي</span>
            <span>${Number(order.total || 0)} ر.س</span>
          </div>

          <div class="ticket-actions">${actionsHtml}</div>
        </article>
      `;
    })
    .join("");
}

function getOrderActionButtons(order) {
  const printBtn = `<button type="button" class="act-btn print" data-print-order="${escapeHtml(order.id)}">طباعة</button>`;
  if (order.status === "pending") {
    return `
      <button type="button" class="act-btn prepare" data-order-id="${escapeHtml(order.id)}" data-next="preparing">بدء التحضير ☕</button>
      ${printBtn}
      <button type="button" class="act-btn cancel" data-order-id="${escapeHtml(order.id)}" data-next="cancelled">إلغاء</button>
    `;
  }
  if (order.status === "preparing") {
    return `
      <button type="button" class="act-btn ready" data-order-id="${escapeHtml(order.id)}" data-next="ready">تحديد كجاهز ✓</button>
      ${printBtn}
      <button type="button" class="act-btn cancel" data-order-id="${escapeHtml(order.id)}" data-next="cancelled">إلغاء</button>
    `;
  }
  if (order.status === "ready") {
    return `
      <button type="button" class="act-btn" data-order-id="${escapeHtml(order.id)}" data-next="completed">تم التسليم للعميل</button>
      ${printBtn}
    `;
  }
  return printBtn;
}

function renderReservations() {
  const q = state.search.trim().toLowerCase();
  const filtered = state.reservations.filter(
    (r) =>
      !q ||
      (r.bookingCode || "").toLowerCase().includes(q) ||
      (r.name || "").toLowerCase().includes(q) ||
      (r.phone || "").toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    reservationsGrid.innerHTML = "";
    emptyReservations.classList.remove("hidden");
    return;
  }

  emptyReservations.classList.add("hidden");
  reservationsGrid.innerHTML = filtered
    .map((res) => {
      const statusLabel = window.RuwaStore.RESERVATION_STATUS_LABELS[res.status] || res.status;
      return `
        <article class="ticket-card">
          <div class="ticket-head">
            <div>
              <span class="ticket-code">${escapeHtml(res.bookingCode)}</span>
              <span class="ticket-time">سُجّل الساعة ${escapeHtml(formatClock(res.createdAt))}</span>
            </div>
            <span class="status-badge ${escapeHtml(res.status)}">${escapeHtml(statusLabel)}</span>
          </div>

          <div class="customer-meta">
            <strong>${escapeHtml(res.name)}</strong>
            <span class="mode-tag" dir="ltr">${escapeHtml(res.phone)}</span>
          </div>

          <div class="res-meta-grid">
            <div><small>التاريخ والوقت</small><strong>${escapeHtml(res.date)} • ${escapeHtml(res.time)}</strong></div>
            <div><small>عدد الأشخاص</small><strong>${escapeHtml(res.guests)}</strong></div>
            <div><small>نوع الجلسة</small><strong>${escapeHtml(res.seating)}</strong></div>
            <div><small>ملاحظات</small><strong>${escapeHtml(res.notes || "لا توجد")}</strong></div>
          </div>

          <div class="ticket-actions">
            ${
              res.status === "confirmed"
                ? `<button type="button" class="act-btn ready" data-res-id="${escapeHtml(res.id)}" data-next="seated">وصل العميل للطاولة</button>
                   <button type="button" class="act-btn cancel" data-res-id="${escapeHtml(res.id)}" data-next="cancelled">إلغاء</button>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");
}

async function syncAndRender() {
  const snapshot = await window.RuwaStore.getState();
  liveModeText.textContent =
    snapshot.mode === "server" ? "متصل مباشر (السيرفر المحلي)" : "متصل مباشر (المتصفح)";

  // كشف الطلبات أو الحجوزات الجديدة لتشغيل التنبيه الصوتي
  if (state.initialized) {
    const newOrders = snapshot.orders.filter((o) => !state.knownOrderIds.has(o.id));
    const newReservations = snapshot.reservations.filter((r) => !state.knownResIds.has(r.id));

    if (newOrders.length > 0) {
      playChime();
      showToast(`وصل طلب جديد: ${newOrders[0].orderNumber} (${newOrders[0].customerName})`);
    } else if (newReservations.length > 0) {
      playChime();
      showToast(`حجز طاولة جديد: ${newReservations[0].bookingCode} (${newReservations[0].name})`);
    }
  }

  state.orders = snapshot.orders;
  state.reservations = snapshot.reservations;
  state.unavailableIds = snapshot.unavailableIds || [];
  state.knownOrderIds = new Set(snapshot.orders.map((o) => o.id));
  state.knownResIds = new Set(snapshot.reservations.map((r) => r.id));
  state.initialized = true;

  renderKPIs();
  renderTopSellers();
  renderOrders();
  renderReservations();
  renderAvailability();
}

// الأحداث
document.querySelectorAll(".view-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.view = tab.dataset.view;
    document.querySelectorAll(".view-tab").forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    ordersView.classList.toggle("hidden", state.view !== "orders");
    reservationsView.classList.toggle("hidden", state.view !== "reservations");
    if (availabilityView) {
      availabilityView.classList.toggle("hidden", state.view !== "availability");
    }
  });
});

document.getElementById("order-status-filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-chip");
  if (!btn) return;
  state.statusFilter = btn.dataset.status;
  document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  renderOrders();
});

adminSearch.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderOrders();
  renderReservations();
  renderAvailability();
});

ordersGrid.addEventListener("click", async (e) => {
  const printBtn = e.target.closest("[data-print-order]");
  if (printBtn) {
    printOrderReceipt(printBtn.dataset.printOrder);
    return;
  }
  const btn = e.target.closest("[data-order-id]");
  if (!btn) return;
  await window.RuwaStore.updateOrderStatus(btn.dataset.orderId, btn.dataset.next);
  await syncAndRender();
  showToast("تم تحديث حالة الطلب");
});

if (availabilityGrid) {
  availabilityGrid.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-toggle-avail]");
    if (!btn) return;
    await window.RuwaStore.toggleItemAvailability(btn.dataset.toggleAvail);
    await syncAndRender();
    showToast("تم تحديث حالة توفر الصنف");
  });
}

reservationsGrid.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-res-id]");
  if (!btn) return;
  await window.RuwaStore.updateReservationStatus(btn.dataset.resId, btn.dataset.next);
  await syncAndRender();
  showToast("تم تحديث حالة الحجز");
});

clearCompletedBtn.addEventListener("click", async () => {
  await window.RuwaStore.clearCompletedOrders();
  await syncAndRender();
  showToast("تم تنظيف الطلبات المكتملة والملغاة");
});

soundToggleBtn.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  soundToggleBtn.setAttribute("aria-pressed", String(state.soundEnabled));
  soundToggleBtn.classList.toggle("muted", !state.soundEnabled);
  soundIcon.textContent = state.soundEnabled ? "🔔" : "🔕";
  soundLabel.textContent = state.soundEnabled ? "التنبيه الصوتي: مفعّل" : "التنبيه الصوتي: صامت";
  if (state.soundEnabled) playChime();
});

demoOrderBtn.addEventListener("click", async () => {
  const sampleNum = `#RW-${Math.floor(1000 + Math.random() * 9000)}`;
  await window.RuwaStore.createOrder({
    orderNumber: sampleNum,
    customerName: "طلب تجريبي (فهد)",
    fulfillment: "pickup",
    items: [
      { name: "آيس سبانش لاتيه", sizeLabel: "كبير", unitPrice: 27, qty: 1 },
      { name: "كرواسون الزبدة الفرنسي", sizeLabel: "حجم موحد", unitPrice: 17, qty: 1 },
    ],
    subtotal: 44,
    discount: 0,
    deliveryFee: 0,
    total: 44,
  });
  await syncAndRender();
});

// بدء التشغيل والاشتراك في التحديث المباشر
syncAndRender();
window.RuwaStore.subscribe(syncAndRender, 1500);
