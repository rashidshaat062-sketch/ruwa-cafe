(function (global) {
  const ORDERS_KEY = "ruwa_cafe_orders_v1";
  const RESERVATIONS_KEY = "ruwa_cafe_reservations_v1";
  const USERS_KEY = "ruwa_cafe_users_v1";
  const SESSION_KEY = "ruwa_cafe_current_user_v1";
  const UNAVAILABLE_KEY = "ruwa_cafe_unavailable_v1";
  const CHANNEL_NAME = "ruwa_cafe_live_sync";

  const ORDER_STATUS_LABELS = {
    pending: "قيد الانتظار",
    preparing: "جاري التحضير",
    ready: "جاهز",
    completed: "مكتمل",
    cancelled: "ملغي",
  };

  const RESERVATION_STATUS_LABELS = {
    confirmed: "مؤكد",
    seated: "وصل العميل",
    cancelled: "ملغي",
  };

  const canUseHttpApi =
    global.location &&
    (global.location.protocol === "http:" ||
      global.location.protocol === "https:");

  // بعد أي فشل نعيد المحاولة بعد 3 ثواني بدل تعطيل السيرفر نهائياً
  let serverDownUntil = 0;
  let lastApiError = "";
  let channel = null;

  try {
    if ("BroadcastChannel" in global) {
      channel = new BroadcastChannel(CHANNEL_NAME);
    }
  } catch {
    channel = null;
  }

  function readLocal(key, fallback = []) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeLocal(key, data) {
    try {
      global.localStorage.setItem(key, JSON.stringify(data));
    } catch {
      // تجاهل أخطاء التخزين
    }
  }

  function notifyPeers(type) {
    if (channel) {
      try {
        channel.postMessage({ type, timestamp: Date.now() });
      } catch {
        // تجاهل
      }
    }
  }

  // تجزئة آمنة لكلمة المرور تعمل سواء على localhost أو file://
  async function hashSecret(secret) {
    const text = String(secret || "");
    if (global.crypto && global.crypto.subtle && global.TextEncoder) {
      try {
        const encoded = new global.TextEncoder().encode(text);
        const buf = await global.crypto.subtle.digest("SHA-256", encoded);
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      } catch {
        // المتابعة للخيار الاحتياطي
      }
    }
    let h1 = 0x811c9dc5;
    let h2 = 0x9e3779b9;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 0x01000193);
      h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b);
    }
    return `${(h1 >>> 0).toString(16)}_${(h2 >>> 0).toString(16)}`;
  }

  function normalizeIdentifier(val) {
    return String(val || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "");
  }

  function sanitizeUser(user) {
    if (!user) return null;
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }

  async function apiRequest(url, options) {
    if (!canUseHttpApi) return null;
    try {
      const res = await fetch(url, {
        headers: { "Content-Type": "application/json" },
        ...options,
      });
      if (!res.ok) {
        let detail = "";
        try {
          detail = (await res.text()).slice(0, 200);
        } catch {
          // تجاهل
        }
        throw new Error(`HTTP ${res.status} ${url} ${detail}`);
      }
      serverDownUntil = 0;
      lastApiError = "";
      return await res.json();
    } catch (err) {
      lastApiError = String((err && err.message) || err);
      serverDownUntil = Date.now() + 3000;
      if (global.console) console.warn("[RuwaStore] API error:", lastApiError);
      return null;
    }
  }

  async function getState() {
    if (canUseHttpApi && Date.now() >= serverDownUntil) {
      const remote = await apiRequest("/api/state", { method: "GET" });
      if (
        remote &&
        Array.isArray(remote.orders) &&
        Array.isArray(remote.reservations)
      ) {
        writeLocal(ORDERS_KEY, remote.orders);
        writeLocal(RESERVATIONS_KEY, remote.reservations);
        if (Array.isArray(remote.users)) {
          writeLocal(USERS_KEY, remote.users);
        }
        if (Array.isArray(remote.unavailableIds)) {
          writeLocal(UNAVAILABLE_KEY, remote.unavailableIds);
        }
        return {
          orders: remote.orders,
          reservations: remote.reservations,
          users: remote.users || [],
          unavailableIds: remote.unavailableIds || [],
          mode: "server",
        };
      }
    }
    return {
      orders: readLocal(ORDERS_KEY),
      reservations: readLocal(RESERVATIONS_KEY),
      users: readLocal(USERS_KEY),
      unavailableIds: readLocal(UNAVAILABLE_KEY),
      mode: "browser",
    };
  }

  function getCurrentUser() {
    const userId = readLocal(SESSION_KEY, null);
    if (!userId) return null;
    const users = readLocal(USERS_KEY);
    const found = users.find((u) => u.id === userId);
    return sanitizeUser(found);
  }

  function setCurrentSession(userId) {
    writeLocal(SESSION_KEY, userId);
    notifyPeers("session_updated");
  }

  function logoutUser() {
    try {
      global.localStorage.removeItem(SESSION_KEY);
    } catch {
      // تجاهل
    }
    notifyPeers("session_updated");
  }

  async function registerUser({ name, phone, email, password, favoriteDrink }) {
    const cleanName = String(name || "").trim();
    const cleanPhone = normalizeIdentifier(phone);
    const cleanEmail = normalizeIdentifier(email);
    if (!cleanName || !cleanPhone || !password) {
      return { ok: false, error: "يرجى تعبئة الاسم ورقم الجوال وكلمة المرور." };
    }

    const latest = await getState();
    const users = latest.users || readLocal(USERS_KEY);
    const duplicate = users.find(
      (u) =>
        normalizeIdentifier(u.phone) === cleanPhone ||
        (cleanEmail && normalizeIdentifier(u.email) === cleanEmail),
    );
    if (duplicate) {
      return {
        ok: false,
        error:
          "يوجد حساب مسجل مسبقاً بهذا الجوال أو البريد. جرّب تسجيل الدخول أو استعادة الحساب.",
      };
    }

    const passwordHash = await hashSecret(password);
    const recoveryCode = `RW-${Math.floor(1000 + Math.random() * 9000)}`;
    const user = {
      id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: cleanName,
      phone: String(phone || "").trim(),
      email: String(email || "").trim(),
      favoriteDrink: String(favoriteDrink || "فلات وايت كلاسيك").trim(),
      passwordHash,
      recoveryCode,
      points: 20, // نقاط ترحيبية عند التسجيل
      createdAt: new Date().toISOString(),
    };

    const nextUsers = [user, ...readLocal(USERS_KEY)];
    writeLocal(USERS_KEY, nextUsers);
    setCurrentSession(user.id);
    notifyPeers("users_updated");

    if (canUseHttpApi) {
      await apiRequest("/api/users", {
        method: "POST",
        body: JSON.stringify(user),
      });
    }

    return { ok: true, user: sanitizeUser(user) };
  }

  async function loginUser({ identifier, password }) {
    const idNorm = normalizeIdentifier(identifier);
    if (!idNorm || !password) {
      return { ok: false, error: "أدخل رقم الجوال أو البريد وكلمة المرور." };
    }

    const latest = await getState();
    const users = latest.users || readLocal(USERS_KEY);
    const user = users.find(
      (u) =>
        normalizeIdentifier(u.phone) === idNorm ||
        (u.email && normalizeIdentifier(u.email) === idNorm),
    );

    if (!user) {
      return {
        ok: false,
        error: "لم نجد حساباً بهذا الرقم أو البريد الإلكتروني.",
      };
    }

    const enteredHash = await hashSecret(password);
    if (user.passwordHash !== enteredHash) {
      return {
        ok: false,
        error: "كلمة المرور غير صحيحة. يمكنك استخدام استعادة الحساب.",
      };
    }

    setCurrentSession(user.id);
    return { ok: true, user: sanitizeUser(user) };
  }

  async function recoverUser({ identifier, recoveryCode, newPassword }) {
    const idNorm = normalizeIdentifier(identifier);
    const codeNorm = String(recoveryCode || "")
      .trim()
      .toUpperCase();
    if (!idNorm || !codeNorm || !newPassword) {
      return {
        ok: false,
        error: "أدخل الجوال/البريد، كود الاستعادة، وكلمة المرور الجديدة.",
      };
    }

    const latest = await getState();
    const users = latest.users || readLocal(USERS_KEY);
    const user = users.find(
      (u) =>
        normalizeIdentifier(u.phone) === idNorm ||
        (u.email && normalizeIdentifier(u.email) === idNorm),
    );

    if (!user) {
      return { ok: false, error: "لم يتم العثور على حساب مطابق." };
    }

    if (String(user.recoveryCode || "").toUpperCase() !== codeNorm) {
      return { ok: false, error: "كود الاستعادة غير صحيح." };
    }

    const nextHash = await hashSecret(newPassword);
    const updatedUsers = readLocal(USERS_KEY).map((u) =>
      u.id === user.id
        ? { ...u, passwordHash: nextHash, updatedAt: new Date().toISOString() }
        : u,
    );
    writeLocal(USERS_KEY, updatedUsers);
    setCurrentSession(user.id);
    notifyPeers("users_updated");

    if (canUseHttpApi) {
      await apiRequest(`/api/users/${encodeURIComponent(user.id)}`, {
        method: "PATCH",
        body: JSON.stringify({ passwordHash: nextHash }),
      });
    }

    const updated = updatedUsers.find((u) => u.id === user.id);
    return { ok: true, user: sanitizeUser(updated) };
  }

  async function updateUserProfile(userId, patch) {
    const users = readLocal(USERS_KEY).map((u) =>
      u.id === userId
        ? { ...u, ...patch, updatedAt: new Date().toISOString() }
        : u,
    );
    writeLocal(USERS_KEY, users);
    notifyPeers("users_updated");

    if (canUseHttpApi) {
      await apiRequest(`/api/users/${encodeURIComponent(userId)}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      });
    }
    const updated = users.find((u) => u.id === userId);
    return sanitizeUser(updated);
  }

  async function addLoyaltyPoints(userId, delta) {
    if (!userId || !delta) return null;
    const users = readLocal(USERS_KEY);
    const target = users.find((u) => u.id === userId);
    if (!target) return null;
    const nextPoints = Math.max(0, Number(target.points || 0) + Number(delta));
    return updateUserProfile(userId, { points: nextPoints });
  }

  async function createOrder(payload) {
    const order = {
      id: `ord_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      orderNumber: payload.orderNumber,
      userId: payload.userId || null,
      customerName: payload.customerName,
      fulfillment: payload.fulfillment || "pickup",
      items: payload.items || [],
      subtotal: payload.subtotal || 0,
      discount: payload.discount || 0,
      deliveryFee: payload.deliveryFee || 0,
      total: payload.total || 0,
      promoCode: payload.promoCode || "",
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    const orders = readLocal(ORDERS_KEY);
    orders.unshift(order);
    writeLocal(ORDERS_KEY, orders);
    notifyPeers("orders_updated");

    if (canUseHttpApi) {
      await apiRequest("/api/orders", {
        method: "POST",
        body: JSON.stringify(order),
      });
    }

    if (order.userId) {
      const pointsDelta = 10 - Number(payload.pointsUsed || 0);
      await addLoyaltyPoints(order.userId, pointsDelta);
    }

    return order;
  }

  async function updateOrderStatus(orderId, status) {
    const orders = readLocal(ORDERS_KEY).map((o) =>
      o.id === orderId
        ? { ...o, status, updatedAt: new Date().toISOString() }
        : o,
    );
    writeLocal(ORDERS_KEY, orders);
    notifyPeers("orders_updated");

    if (canUseHttpApi) {
      await apiRequest(`/api/orders/${encodeURIComponent(orderId)}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
    }
    return orders;
  }

  async function clearCompletedOrders() {
    const remaining = readLocal(ORDERS_KEY).filter(
      (o) => o.status !== "completed" && o.status !== "cancelled",
    );
    writeLocal(ORDERS_KEY, remaining);
    notifyPeers("orders_updated");

    if (canUseHttpApi) {
      await apiRequest("/api/orders/completed", { method: "DELETE" });
    }
    return remaining;
  }

  async function createReservation(payload) {
    const reservation = {
      id: `res_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      bookingCode: payload.bookingCode,
      userId: payload.userId || null,
      name: payload.name,
      phone: payload.phone,
      date: payload.date,
      time: payload.time,
      guests: payload.guests,
      seating: payload.seating,
      notes: payload.notes || "",
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    const reservations = readLocal(RESERVATIONS_KEY);
    reservations.unshift(reservation);
    writeLocal(RESERVATIONS_KEY, reservations);
    notifyPeers("reservations_updated");

    if (canUseHttpApi) {
      await apiRequest("/api/reservations", {
        method: "POST",
        body: JSON.stringify(reservation),
      });
    }
    return reservation;
  }

  async function updateReservationStatus(resId, status) {
    const reservations = readLocal(RESERVATIONS_KEY).map((r) =>
      r.id === resId
        ? { ...r, status, updatedAt: new Date().toISOString() }
        : r,
    );
    writeLocal(RESERVATIONS_KEY, reservations);
    notifyPeers("reservations_updated");

    if (canUseHttpApi) {
      await apiRequest(`/api/reservations/${encodeURIComponent(resId)}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
    }
    return reservations;
  }

  async function toggleFavorite(userId, itemId) {
    if (!userId || !itemId) return null;
    const users = readLocal(USERS_KEY);
    const target = users.find((u) => u.id === userId);
    if (!target) return null;
    const currentFavs = Array.isArray(target.favorites) ? target.favorites : [];
    const exists = currentFavs.includes(itemId);
    const nextFavs = exists ? currentFavs.filter((id) => id !== itemId) : [...currentFavs, itemId];
    return updateUserProfile(userId, { favorites: nextFavs });
  }

  function getUnavailableIds() {
    return readLocal(UNAVAILABLE_KEY);
  }

  async function toggleItemAvailability(itemId) {
    const current = readLocal(UNAVAILABLE_KEY);
    const exists = current.includes(itemId);
    const next = exists ? current.filter((id) => id !== itemId) : [...current, itemId];
    writeLocal(UNAVAILABLE_KEY, next);
    notifyPeers("availability_updated");

    if (canUseHttpApi) {
      await apiRequest("/api/availability", {
        method: "PATCH",
        body: JSON.stringify({ unavailableIds: next }),
      });
    }
    return next;
  }

  function subscribe(callback, pollMs = 2000) {
    const onStorage = (e) => {
      if (
        e.key === ORDERS_KEY ||
        e.key === RESERVATIONS_KEY ||
        e.key === USERS_KEY ||
        e.key === SESSION_KEY ||
        e.key === UNAVAILABLE_KEY
      ) {
        callback();
      }
    };
    global.addEventListener("storage", onStorage);

    const onChannel = () => callback();
    if (channel) {
      channel.addEventListener("message", onChannel);
    }

    const timer = global.setInterval(callback, pollMs);

    return () => {
      global.removeEventListener("storage", onStorage);
      if (channel) {
        channel.removeEventListener("message", onChannel);
      }
      global.clearInterval(timer);
    };
  }

  global.RuwaStore = {
    ORDER_STATUS_LABELS,
    RESERVATION_STATUS_LABELS,
    getState,
    getLastError: () => lastApiError,
    getCurrentUser,
    registerUser,
    loginUser,
    recoverUser,
    updateUserProfile,
    toggleFavorite,
    getUnavailableIds,
    toggleItemAvailability,
    logoutUser,
    createOrder,
    updateOrderStatus,
    clearCompletedOrders,
    createReservation,
    updateReservationStatus,
    subscribe,
  };
})(window);
