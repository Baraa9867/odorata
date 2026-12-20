```javascript
const DEFAULT_RATE = 158.75;

const SP_TODAY_API_URL =
  "https://yellow-firefly-75ea.salimoroyal.workers.dev";

// أبقِ كائن PERFUME_DATA الأصلي هنا كما هو تماماً دون أي تعديل.
// أبقِ CAT_LABELS الأصلي كما هو.

const CAT_LABELS = {
  men: "رجالي",
  women: "نسائي",
  oriental: "شرقي"
};

let state = {
  rate: DEFAULT_RATE,
  date: "2026-12-16",
  cat: "all",
  search: "",
  newOnly: false,
  curr: "new",
  cart: []
};

try {
  const savedRate = localStorage.getItem("odorata_rate");
  if (savedRate && !isNaN(parseFloat(savedRate))) {
    state.rate = parseFloat(savedRate);
  }
} catch (e) {}

const searchInput = document.getElementById("searchInput");
const newOnlyCheck = document.getElementById("newOnlyCheck");
const tableBody = document.getElementById("tableBody");
const emptyState = document.getElementById("emptyState");
const pkgNoteSyp = document.getElementById("pkgNoteSyp");
const rateDateEl = document.getElementById("rateDate");
const syncBadge = document.getElementById("syncBadge");
const quoteSummary = document.getElementById("quoteSummary");
const copyQuoteBtn = document.getElementById("copyQuoteBtn");
const clearQuoteBtn = document.getElementById("clearQuoteBtn");
const toastEl = document.getElementById("toast");

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("opacity-0");
  setTimeout(() => toastEl.classList.add("opacity-0"), 2400);
}

function formatPriceCell(usd) {
  const newSyp = Math.round(usd * state.rate);
  const oldSyp = newSyp * 100;

  if (state.curr === "old") {
    return `<div class="font-bold text-amber-200">${oldSyp.toLocaleString("en-US")} ل.س قديمة</div>`;
  }

  return `<div class="font-bold text-amber-200">${newSyp.toLocaleString("en-US")} ل.س جديدة</div>`;
}

function getRows() {
  const cats = state.cat === "all"
    ? ["men", "women", "oriental"]
    : [state.cat];

  const q = state.search.trim().toLowerCase();
  let list = [];

  cats.forEach(c => {
    PERFUME_DATA[c].forEach(item => {
      const [no, status, name, p100, p250, p500, p1000] = item;

      if (state.newOnly && status !== "جديد") return;
      if (q && !name.toLowerCase().includes(q) && !no.includes(q)) return;

      list.push({ cat: c, no, status, name, p100, p250, p500, p1000 });
    });
  });

  return list;
}

function renderTable() {
  const minPkg = Math.round(1.5 * state.rate);
  const maxPkg = Math.round(3.0 * state.rate);

  const minValue = state.curr === "old" ? minPkg * 100 : minPkg;
  const maxValue = state.curr === "old" ? maxPkg * 100 : maxPkg;
  const currencyLabel = state.curr === "old" ? "قديمة" : "جديدة";

  pkgNoteSyp.textContent =
    `${minValue.toLocaleString("en-US")} إلى ${maxValue.toLocaleString("en-US")} ل.س ${currencyLabel}`;

  const rows = getRows();

  if (!rows.length) {
    tableBody.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  tableBody.innerHTML = rows.map(r => {
    const newBadge = r.status === "جديد"
      ? `<span class="inline-block px-1.5 py-0.5 rounded bg-amber-700/80 text-white text-[10px] font-bold mr-1">جديد</span>`
      : "";

    return `
      <tr class="hover:bg-stone-800/40 transition ${r.status === "جديد" ? "bg-amber-950/15" : ""}">
        <td class="py-2.5 px-3 text-center text-stone-400 font-semibold" dir="ltr">${r.no}</td>
        <td class="py-2.5 px-3 text-xs text-stone-400 whitespace-nowrap">${CAT_LABELS[r.cat]}${newBadge}</td>
        <td class="py-2.5 px-3 font-medium text-stone-100">${r.name}</td>
        <td class="py-2 px-2 text-center cursor-pointer hover:bg-stone-700/40 rounded" data-add='${JSON.stringify({name: r.name, grams: 100, usd: r.p100})}'>${formatPriceCell(r.p100)}</td>
        <td class="py-2 px-2 text-center cursor-pointer hover:bg-stone-700/40 rounded" data-add='${JSON.stringify({name: r.name, grams: 250, usd: r.p250})}'>${formatPriceCell(r.p250)}</td>
        <td class="py-2 px-2 text-center cursor-pointer hover:bg-stone-700/40 rounded" data-add='${JSON.stringify({name: r.name, grams: 500, usd: r.p500})}'>${formatPriceCell(r.p500)}</td>
        <td class="py-2 px-2 text-center cursor-pointer hover:bg-stone-700/40 rounded" data-add='${JSON.stringify({name: r.name, grams: 1000, usd: r.p1000})}'>${formatPriceCell(r.p1000)}</td>
      </tr>
    `;
  }).join("");
}

function calculateDiscount(totalGrams) {
  if (totalGrams >= 5000) return 0.13;
  if (totalGrams >= 2000) return 0.10;
  if (totalGrams >= 1000) return 0.05;
  return 0;
}

function getCartTotals() {
  const totalGrams = state.cart.reduce((s, x) => s + x.grams, 0);
  const rawTotal = state.cart.reduce((s, x) => s + x.usd, 0);
  const discount = calculateDiscount(totalGrams);
  const finalTotal = rawTotal * (1 - discount);

  const multiplier = state.curr === "old" ? 100 : 1;
  const totalSyp = Math.round(finalTotal * state.rate * multiplier);

  return { totalGrams, discount, totalSyp };
}

function renderQuote() {
  if (!state.cart.length) {
    quoteSummary.textContent = "اختر أي وزن من الجدول لإضافته";
    copyQuoteBtn.disabled = true;
    clearQuoteBtn.disabled = true;
    return;
  }

  const { totalGrams, discount, totalSyp } = getCartTotals();

  const discText = discount > 0
    ? ` (حسم ${Math.round(discount * 100)}%)`
    : "";

  const currencyLabel = state.curr === "old" ? "قديمة" : "جديدة";

  quoteSummary.innerHTML =
    `${state.cart.length} صنف &bull; الوزن: <strong>${(totalGrams / 1000).toFixed(2)} كغ</strong>${discText} &bull; الصافي: <strong class="text-amber-200">${totalSyp.toLocaleString("en-US")} ل.س ${currencyLabel}</strong>`;

  copyQuoteBtn.disabled = false;
  clearQuoteBtn.disabled = false;
}

function extractSpTodayRate(payload) {
  if (payload?.ok !== true) {
    const apiMessage = payload?.error?.message;
    throw new Error(apiMessage || "رفض API الطلب أو أعاد استجابة غير صحيحة");
  }

  const rawRate = Number(
    payload?.data?.currency?.cities?.damascus?.sell
  );

  if (!Number.isFinite(rawRate) || rawRate <= 0) {
    throw new Error(
      "لم يتم العثور على سعر بيع الدولار في استجابة API"
    );
  }

  return rawRate > 1000 ? rawRate / 100 : rawRate;
}

async function syncFromSheet() {
  syncBadge.textContent = "جاري تحديث الأسعار...";

  const syncBtn = document.getElementById("syncBtn");
  syncBtn.disabled = true;
  syncBtn.classList.add("opacity-50", "cursor-not-allowed");

  try {
    const res = await fetch(SP_TODAY_API_URL, {
      method: "GET",
      headers: {
        "Accept": "application/json"
      }
    });

    let data;

    try {
      data = await res.json();
    } catch (_) {
      throw new Error(`استجابة غير صالحة من API (HTTP ${res.status})`);
    }

    if (!res.ok) {
      const apiMessage = data?.error?.message || `HTTP ${res.status}`;
      throw new Error(apiMessage);
    }

    const apiRate = extractSpTodayRate(data);

    state.rate = apiRate;

    try {
      localStorage.setItem("odorata_rate", String(apiRate));
    } catch (e) {
      console.warn("تعذر حفظ سعر الصرف محلياً:", e);
    }

    const updatedAt =
      data?.data?.currency?.updated_at ||
      data?.data?.updated_at;

    state.date = updatedAt
      ? String(updatedAt).slice(0, 10)
      : new Date().toISOString().slice(0, 10);

    rateDateEl.textContent = state.date;

    renderTable();
    renderQuote();

    syncBadge.textContent = `آخر تحديث: ${state.date}`;

    showToast("تم تحديث الأسعار بنجاح");

  } catch (apiErr) {
    console.error("SP-Today API error:", apiErr);

    syncBadge.textContent = `تعذر التحديث — آخر تحديث: ${state.date}`;

    showToast(
      `فشل تحديث الأسعار: ${apiErr.message || "خطأ غير معروف"}`
    );

  } finally {
    syncBtn.disabled = false;
    syncBtn.classList.remove("opacity-50", "cursor-not-allowed");
  }
}

searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  renderTable();
});

newOnlyCheck.addEventListener("change", () => {
  state.newOnly = newOnlyCheck.checked;
  renderTable();
});

document.querySelectorAll(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.cat = btn.dataset.cat;

    document.querySelectorAll(".cat-btn").forEach(b => {
      b.className = b === btn
        ? "cat-btn px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold gold-bg text-white"
        : "cat-btn px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-stone-800 text-stone-300";
    });

    renderTable();
  });
});

document.querySelectorAll(".curr-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.curr = btn.dataset.curr;

    document.querySelectorAll(".curr-btn").forEach(b => {
      b.className = b === btn
        ? "curr-btn px-3 py-2 rounded-lg text-xs font-semibold gold-bg text-white"
        : "curr-btn px-3 py-2 rounded-lg text-xs font-semibold bg-stone-800 text-stone-300";
    });

    renderTable();
    renderQuote();
  });
});

tableBody.addEventListener("click", (e) => {
  const cell = e.target.closest("td[data-add]");

  if (!cell) return;

  const item = JSON.parse(cell.dataset.add);

  state.cart.push(item);

  renderQuote();
  showToast(`تمت إضافة ${item.name} (${item.grams}g)`);
});

clearQuoteBtn.addEventListener("click", () => {
  state.cart = [];
  renderQuote();
});

copyQuoteBtn.addEventListener("click", () => {
  if (!state.cart.length) return;

  const { totalGrams, discount, totalSyp } = getCartTotals();
  const multiplier = state.curr === "old" ? 100 : 1;
  const currencyLabel = state.curr === "old" ? "قديمة" : "جديدة";

  const lines = state.cart.map(x => {
    const price = Math.round(x.usd * state.rate * multiplier);

    return `- ${x.name} (${x.grams}g): ${price.toLocaleString("en-US")} ل.س ${currencyLabel}`;
  });

  const msg = [
    "عرض سعر عطور أودوراتا (ODORATA)",
    ...lines,
    `الوزن الإجمالي: ${(totalGrams / 1000).toFixed(2)} كغ`,
    discount > 0 ? `حسم الكميات: ${Math.round(discount * 100)}%` : null,
    `الإجمالي الصافي: ${totalSyp.toLocaleString("en-US")} ل.س ${currencyLabel}`
  ].filter(Boolean).join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(msg)
      .then(() => showToast("تم نسخ العرض للزبون"))
      .catch(() => fallbackCopy(msg));
  } else {
    fallbackCopy(msg);
  }
});

function fallbackCopy(text) {
  const ta = document.createElement("textarea");

  ta.value = text;
  document.body.appendChild(ta);
  ta.select();

  try {
    document.execCommand("copy");
    showToast("تم نسخ العرض للزبون");
  } catch (e) {}

  document.body.removeChild(ta);
}

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("syncBtn").addEventListener("click", syncFromSheet);

renderTable();
renderQuote();
syncFromSheet();
```
