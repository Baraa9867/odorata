const DEFAULT_RATE = 158.75;
const SHEET_ID = "10yI7gdM9KNwPUOvmUWQrh0qlqln1QeRfhbjmPFTH9OQ";

const SP_TODAY_API_URL =
  "https://api-v2.sp-today.com/api/v1/currency/usd?lang=en";

const SP_TODAY_API_KEY =
  "e28110cbe8bc03e3f679f483b20c4e23";

const PERFUME_DATA = {
  "men": [
    ["01", "", "2 سكسي / كارولينا هيرير", 7.09, 17.74, 35.47, 70.94],
    ["02", "", "2 في آي بي / كارولينا هيريرا", 5.38, 13.46, 26.9, 53.82],
    ["03", "", "اسكندل / جان بول غوتيه", 6.58, 16.45, 32.9, 65.81],
    ["04", "", "أفينتوس / كريد", 5.9, 14.74, 29.48, 58.96],
    ["05", "جديد", "أكوا دي جيو / جورجيو أرماني", 7.05, 17.63, 35.25, 70.5],
    ["06", "", "ألتراميل / جان بول غوتيه", 7.61, 19.02, 38.04, 76.08],
    ["07", "", "انفكتوس / باكوربان", 5.72, 14.31, 28.62, 57.25],
    ["08", "", "انفكتوس إنتنس / باكوربان", 5.72, 14.31, 28.62, 57.25],
    ["09", "", "إيروس / فرزاتشي", 5.9, 14.74, 29.48, 58.96],
    ["10", "", "إيمجنيشن / لويس فيتون VIP", 11.03, 27.58, 55.16, 110.32],
    ["11", "", "بلاك إكس إس ليكسس / باكوربان", 6.75, 16.88, 33.76, 67.52],
    ["12", "", "بلو دو شانيل \\ شانيل VIP", 9.32, 23.3, 46.6, 93.2],
    ["13", "", "بلو دو شانيل / شانيل", 5.55, 13.88, 27.77, 55.53],
    ["14", "", "بوس باتلد إنفنتي / هوجو بوس", 6.92, 17.31, 34.61, 69.23],
    ["15", "", "تشالنج / لاكوست", 4.18, 10.46, 20.92, 41.84],
    ["16", "", "جاكوار بلاك / جاكوار", 5.38, 13.46, 26.91, 53.82],
    ["17", "", "جنتل مان / جيفنشي", 5.9, 14.74, 29.48, 58.96],
    ["18", "جديد", "دنهل / ألفريد دنهل", 6.88, 17.2, 34.4, 68.8],
    ["19", "", "دنهل ديزاير / دنهل", 4.62, 11.56, 23.11, 46.22],
    ["20", "جديد", "ديور هوم إنتنس / ديور", 7.08, 17.7, 35.4, 70.8],
    ["21", "", "ذات سنت إكسير / هوجو بوس", 6.41, 16.02, 32.05, 64.09],
    ["22", "", "سترونجر وذ يو / أرماني", 6.58, 16.45, 32.9, 65.81],
    ["23", "", "سترونجر وذ يو أبسولوتلي / أرماني", 5.21, 13.03, 26.05, 52.11],
    ["24", "", "سترونجر وذ يو ليذر / أرماني", 6.58, 16.45, 32.9, 65.81],
    ["25", "", "سوفاج / ديور", 6.58, 16.45, 32.9, 65.81],
    ["26", "", "سوفاج / ديور / VIP", 8.81, 22.02, 44.03, 88.06],
    ["27", "", "سيلفر سنت / جاك بوغارت", 6.41, 16.02, 32.05, 64.09],
    ["28", "جديد", "سيلفر ماونتن ووتر / كريد", 7.65, 19.13, 38.25, 76.5],
    ["29", "جديد", "شاهين / أودوراتا", 6.5, 16.25, 32.5, 65.0],
    ["30", "", "فويج / نوتيكا VIP", 6.92, 17.31, 34.61, 69.23],
    ["31", "", "فويج / نوتيكا", 3.84, 9.6, 19.21, 38.41],
    ["32", "", "لاكوست وايت / لاكوست", 5.21, 13.03, 26.05, 52.11],
    ["33", "", "لو مال / جان بول غوتيه", 5.38, 13.46, 26.91, 53.82],
    ["34", "", "مون بلان ليجند / مون بلان", 5.55, 13.88, 27.77, 55.53],
    ["35", "", "هوجو / هوجو بوس", 5.9, 14.74, 29.48, 58.96],
    ["36", "", "هوجو إنرجايز / هوجو بوس", 8.29, 20.73, 41.46, 82.93],
    ["37", "", "واي / إيف سان لوران", 5.72, 14.31, 28.62, 57.25],
    ["38", "", "ون مليون / باكوريان", 5.21, 13.03, 26.05, 52.11],
    ["39", "", "ون مليون إكسير / باكوريان", 5.9, 14.74, 29.48, 58.96],
    ["40", "جديد", "دراكار نوار / جاي لاروش", 6.65, 16.63, 33.25, 66.5],
    ["41", "جديد", "ديفوشن / دولشي جابانا", 7.5, 18.75, 37.5, 75.0],
    ["42", "جديد", "فهرنهايت / ديور", 6.38, 17.06, 34.13, 68.25]
  ],

  "women": [
    ["01", "", "2 سكسي / كارولينا هيريرا", 7.27, 18.16, 36.33, 72.65],
    ["02", "", "2 في آي بي / كارولينا هيريرا", 6.92, 17.31, 34.61, 69.23],
    ["03", "", "اسكندل / جان بول غوتيه", 9.15, 22.87, 45.74, 91.49],
    ["04", "", "أولمبيا / باكوربان", 4.7, 11.74, 23.49, 46.97],
    ["05", "", "إيدول / لانكوم", 6.07, 15.17, 30.33, 60.67],
    ["06", "", "إيدول / لانكوم / VIP", 8.63, 21.59, 43.17, 86.35],
    ["07", "", "بارا فانيليا / فيكتوريا سيكرت", 4.01, 10.03, 20.06, 40.13],
    ["08", "", "بربري لندن / بربري", 5.21, 13.03, 26.05, 52.11],
    ["09", "", "بربري هير / بربري", 4.87, 12.17, 24.34, 48.69],
    ["10", "", "بلاك أوبيوم / إيف سان لوران VIP", 7.44, 18.59, 37.18, 74.37],
    ["11", "", "بلاك أوبيوم / إيف سان لوران", 5.04, 12.6, 25.2, 50.4],
    ["12", "", "تريزور لانوي / لانكوم", 6.24, 15.6, 31.19, 62.38],
    ["13", "", "جود جيرل / كارولينا هيريرا", 6.92, 17.31, 34.61, 69.23],
    ["14", "", "جيمي شو / جيمي", 7.78, 19.45, 38.89, 77.79],
    ["15", "", "روبيرتو كافالي / روبيرتو كافالي", 8.98, 22.44, 44.89, 89.77],
    ["16", "", "روز فانيليا / مانسيرا", 5.38, 13.46, 26.91, 53.82],
    ["17", "", "روكن ريو / إسكادا", 5.72, 14.31, 28.62, 57.25],
    ["18", "", "سكرت شارم / فيكتوريا سيكرت", 6.41, 16.02, 32.05, 64.09],
    ["19", "", "سكسي فور إيفر / فيكتوريا سيكرت", 4.35, 10.89, 21.77, 43.55],
    ["20", "", "سي / جورجيو أرماني", 7.09, 17.74, 35.47, 70.94],
    ["21", "", "غوتشي فلورا / غوتشي", 5.9, 14.74, 29.48, 58.96],
    ["22", "جديد", "فنتازي", 6.24, 15.59, 31.18, 62.35],
    ["23", "", "فيري سكسي ناو / فيكتوريا سيكرت", 7.61, 19.02, 38.04, 76.08],
    ["24", "", "لا في بيل / لانكوم / VIP", 7.27, 18.16, 36.33, 72.65],
    ["25", "", "لا في بيل / لانكوم", 5.38, 13.46, 26.91, 53.82],
    ["26", "", "لوف إز هيفنلي / فيكتوريا سيكرت", 6.41, 16.02, 32.05, 64.09],
    ["27", "", "ليبر / إيف سان لوران", 6.92, 17.31, 34.61, 69.23],
    ["28", "", "ماي واي / جورجيو أرماني", 5.55, 13.88, 27.77, 55.53],
    ["29", "", "مون سباركل / إسكادا", 5.72, 14.31, 28.62, 57.25]
  ],

  "oriental": [
    ["01", "", "إربا بورا / سوسبيرو", 7.09, 17.74, 35.47, 70.94],
    ["02", "", "ألف ليلة وليلة", 12.91, 32.29, 64.57, 129.15],
    ["03", "", "بكارات روج", 7.95, 19.88, 39.75, 79.5],
    ["04", "", "بلاك أوركيد / توم فورد", 7.27, 18.16, 36.33, 72.65],
    ["05", "", "بيانكو لاتيه", 5.9, 14.74, 29.48, 58.96],
    ["06", "", "توباكو فانيليا", 6.24, 15.6, 31.19, 62.38],
    ["07", "", "خمرة / لطافة", 7.09, 17.74, 35.47, 70.94],
    ["08", "جديد", "خمرة واحة", 7.82, 19.55, 39.1, 78.2],
    ["09", "", "شمس الإمارات / خصوصي", 8.63, 21.59, 43.17, 86.35],
    ["10", "", "عود بوكيه", 7.09, 17.74, 35.47, 70.94],
    ["11", "", "عود كلمات", 9.83, 24.58, 49.17, 98.33],
    ["12", "", "غرام", 6.92, 17.31, 34.61, 69.23],
    ["13", "", "غوتشي عود", 6.41, 16.02, 32.05, 64.09],
    ["14", "", "قصة / إمبريال فالي", 8.98, 22.44, 44.89, 89.77],
    ["15", "", "ماجيك / الجزيرة", 7.09, 17.74, 35.47, 70.94],
    ["16", "جديد", "مسك باودر", 9.79, 24.48, 48.95, 97.9],
    ["17", "جديد", "مسك تفاح", 8.9, 22.25, 44.5, 89.0],
    ["18", "جديد", "مسك توت", 9.79, 24.48, 48.95, 97.9],
    ["19", "جديد", "مسك رمان", 8.72, 21.81, 43.61, 87.22],
    ["20", "جديد", "مسك مانجو", 8.9, 22.25, 44.5, 89.0],
    ["21", "", "مضاوي", 5.72, 14.31, 28.62, 57.25],
    ["22", "جديد", "ميجامار", 8.53, 21.32, 42.64, 85.28],
    ["23", "", "وايت عود", 6.75, 16.88, 33.76, 67.52],
    ["24", "جديد", "وايت مسك", 7.48, 18.69, 37.38, 74.76],
    ["25", "جديد", "أكسنتو / سوسبيرو", 8.4, 21.0, 42.0, 84.0]
  ]
};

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
  curr: "both",
  cart: []
};

try {
  const savedRate = localStorage.getItem("odorata_rate");

  if (savedRate && !isNaN(parseFloat(savedRate))) {
    state.rate = parseFloat(savedRate);
  }
} catch (e) {}

const rateInput = document.getElementById("rateInput");
const oldRatePreview = document.getElementById("oldRatePreview");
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

rateInput.value = state.rate;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("opacity-0");

  setTimeout(() => {
    toastEl.classList.add("opacity-0");
  }, 2400);
}

function formatPriceCell(usd) {
  const newSyp = Math.round(usd * state.rate);
  const oldSyp = Math.round(usd * state.rate * 100);

  if (state.curr === "new") {
    return `<div class="font-bold text-amber-200">${newSyp.toLocaleString("en-US")} ل.س</div>`;
  }

  if (state.curr === "old") {
    return `<div class="font-bold text-amber-200">${oldSyp.toLocaleString("en-US")} ل.س</div>`;
  }

  if (state.curr === "both_old") {
    return `
      <div class="text-[11px] text-stone-300 font-semibold border-b border-stone-800 pb-0.5 mb-0.5" dir="ltr">
        $${usd.toFixed(2)}
      </div>
      <div class="font-bold text-amber-200 text-xs">
        ${oldSyp.toLocaleString("en-US")} ل.س
      </div>
    `;
  }

  return `
    <div class="text-[11px] text-stone-300 font-semibold border-b border-stone-800 pb-0.5 mb-0.5" dir="ltr">
      $${usd.toFixed(2)}
    </div>
    <div class="font-bold text-amber-200 text-xs">
      ${newSyp.toLocaleString("en-US")} ل.س
    </div>
  `;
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

      if (q && !name.toLowerCase().includes(q) && !no.includes(q)) {
        return;
      }

      list.push({
        cat: c,
        no,
        status,
        name,
        p100,
        p250,
        p500,
        p1000
      });
    });
  });

  return list;
}

function renderTable() {
  oldRatePreview.textContent =
    Math.round(state.rate * 100).toLocaleString("en-US");

  const minPkg = Math.round(1.5 * state.rate);
  const maxPkg = Math.round(3.0 * state.rate);

  pkgNoteSyp.textContent =
    `${minPkg.toLocaleString("en-US")} إلى ${maxPkg.toLocaleString("en-US")} ل.س جديدة`;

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

        <td class="py-2 px-2 text-center cursor-pointer hover:bg-stone-700/40 rounded"
            data-add='${JSON.stringify({name: r.name, grams: 100, usd: r.p100})}'>
          ${formatPriceCell(r.p100)}
        </td>

        <td class="py-2 px-2 text-center cursor-pointer hover:bg-stone-700/40 rounded"
            data-add='${JSON.stringify({name: r.name, grams: 250, usd: r.p250})}'>
          ${formatPriceCell(r.p250)}
        </td>

        <td class="py-2 px-2 text-center cursor-pointer hover:bg-stone-700/40 rounded"
            data-add='${JSON.stringify({name: r.name, grams: 500, usd: r.p500})}'>
          ${formatPriceCell(r.p500)}
        </td>

        <td class="py-2 px-2 text-center cursor-pointer hover:bg-stone-700/40 rounded"
            data-add='${JSON.stringify({name: r.name, grams: 1000, usd: r.p1000})}'>
          ${formatPriceCell(r.p1000)}
        </td>
      </tr>
    `;
  }).join("");
}

function renderQuote() {
  if (!state.cart.length) {
    quoteSummary.textContent = "اختر أي وزن من الجدول لإضافته";
    copyQuoteBtn.disabled = true;
    clearQuoteBtn.disabled = true;
    return;
  }

  const totalGrams = state.cart.reduce((s, x) => s + x.grams, 0);
  const rawUsd = state.cart.reduce((s, x) => s + x.usd, 0);

  let disc = 0;

  if (totalGrams >= 5000) {
    disc = 0.13;
  } else if (totalGrams >= 2000) {
    disc = 0.10;
  } else if (totalGrams >= 1000) {
    disc = 0.05;
  }

  const finalUsd = rawUsd * (1 - disc);
  const finalNewSyp = Math.round(finalUsd * state.rate);

  const discText = disc > 0
    ? ` (حسم ${Math.round(disc * 100)}%)`
    : "";

  quoteSummary.innerHTML = `
    ${state.cart.length} صنف &bull;
    الوزن:
    <strong>${(totalGrams / 1000).toFixed(2)} كغ</strong>
    ${discText}
    &bull;
    الصافي:
    <strong class="text-amber-200">
      ${finalNewSyp.toLocaleString("en-US")} ل.س جديدة
    </strong>
    (<span dir="ltr">$${finalUsd.toFixed(2)}</span>)
  `;

  copyQuoteBtn.disabled = false;
  clearQuoteBtn.disabled = false;
}

/*
  استخراج سعر الدولار من استجابة SP Today API.

  حسب التوثيق:
  data.currency.cities.damascus.sell

  السعر القادم بالليرة القديمة يتم تحويله
  إلى الليرة الجديدة بقسمته على 100.
*/
function extractSpTodayRate(payload) {
  if (payload?.ok !== true) {
    const apiMessage = payload?.error?.message;

    throw new Error(
      apiMessage || "رفض API الطلب أو أعاد استجابة غير صحيحة"
    );
  }

  const rawRate = Number(
    payload?.data?.currency?.cities?.damascus?.sell
  );

  if (!Number.isFinite(rawRate) || rawRate <= 0) {
    throw new Error(
      "لم يتم العثور على سعر بيع الدولار لمدينة دمشق في استجابة API"
    );
  }

  return rawRate > 1000
    ? rawRate / 100
    : rawRate;
}

/*
  الاتصال بـ SP Today API وتحديث سعر الدولار.
*/
async function syncFromSheet() {
  const syncBtn = document.getElementById("syncBtn");

  syncBadge.textContent = "جاري الاتصال بـ API...";

  syncBtn.disabled = true;
  syncBtn.textContent = "جاري التحديث...";

  try {
    const res = await fetch(SP_TODAY_API_URL, {
      method: "GET",
      headers: {
        "X-API-Key": SP_TODAY_API_KEY,
        "Accept": "application/json"
      }
    });

    let data;

    try {
      data = await res.json();
    } catch (e) {
      throw new Error("تعذر قراءة استجابة API بصيغة JSON");
    }

    if (!res.ok) {
      const apiMessage = data?.error?.message;

      throw new Error(
        apiMessage || `فشل الاتصال: HTTP ${res.status}`
      );
    }

    const apiRate = extractSpTodayRate(data);

    // تحديث سعر الدولار
    state.rate = apiRate;
    rateInput.value = apiRate;

    // حفظ السعر الجديد
    try {
      localStorage.setItem("odorata_rate", String(apiRate));
    } catch (e) {}

    // قراءة تاريخ آخر تحديث من API
    const updatedAt = data?.data?.currency?.updated_at;

    state.date = updatedAt
      ? updatedAt.slice(0, 10)
      : new Date().toISOString().slice(0, 10);

    rateDateEl.textContent = state.date;

    // إعادة حساب الأسعار وعرضها
    renderTable();
    renderQuote();

    syncBadge.innerHTML =
      `متصل بـ API: <span dir="ltr">${state.date}</span>`;

    showToast(
      `تم تحديث سعر الدولار بنجاح: ${apiRate.toFixed(2)} ل.س جديدة`
    );

  } catch (apiErr) {
    console.error("SP Today API Error:", apiErr);

    syncBadge.innerHTML =
      `آخر سعر محفوظ: <span dir="ltr">${state.date}</span>`;

    showToast(`فشل تحديث السعر: ${apiErr.message}`);

  } finally {
    syncBtn.disabled = false;
    syncBtn.textContent = "تحديث من API الليرة اليوم";
  }
}

// تغيير السعر يدوياً
rateInput.addEventListener("input", () => {
  const v = parseFloat(rateInput.value);

  if (!isNaN(v) && v > 0) {
    state.rate = v;

    try {
      localStorage.setItem("odorata_rate", String(v));
    } catch (e) {}

    renderTable();
    renderQuote();
  }
});

// استعادة السعر الافتراضي
document.getElementById("resetRateBtn").addEventListener("click", () => {
  state.rate = DEFAULT_RATE;
  rateInput.value = DEFAULT_RATE;

  try {
    localStorage.setItem("odorata_rate", String(DEFAULT_RATE));
  } catch (e) {}

  renderTable();
  renderQuote();

  showToast("تمت استعادة السعر الافتراضي");
});

// البحث
searchInput.addEventListener("input", () => {
  state.search = searchInput.value;
  renderTable();
});

// عرض المنتجات الجديدة فقط
newOnlyCheck.addEventListener("change", () => {
  state.newOnly = newOnlyCheck.checked;
  renderTable();
});

// تصفية الأقسام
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

// تغيير العملة المعروضة
document.querySelectorAll(".curr-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.curr = btn.dataset.curr;

    document.querySelectorAll(".curr-btn").forEach(b => {
      b.className = b === btn
        ? "curr-btn px-3 py-2 rounded-lg text-xs font-semibold gold-bg text-white"
        : "curr-btn px-3 py-2 rounded-lg text-xs font-semibold bg-stone-800 text-stone-300";
    });

    renderTable();
  });
});

// إضافة منتج إلى عرض السعر
tableBody.addEventListener("click", (e) => {
  const cell = e.target.closest("td[data-add]");

  if (!cell) return;

  const item = JSON.parse(cell.dataset.add);

  state.cart.push(item);

  renderQuote();

  showToast(`تمت إضافة ${item.name} (${item.grams}g)`);
});

// مسح عرض السعر
clearQuoteBtn.addEventListener("click", () => {
  state.cart = [];
  renderQuote();
});

// نسخ عرض السعر
copyQuoteBtn.addEventListener("click", () => {
  if (!state.cart.length) return;

  const totalGrams = state.cart.reduce((s, x) => s + x.grams, 0);
  const rawUsd = state.cart.reduce((s, x) => s + x.usd, 0);

  let disc = 0;

  if (totalGrams >= 5000) {
    disc = 0.13;
  } else if (totalGrams >= 2000) {
    disc = 0.10;
  } else if (totalGrams >= 1000) {
    disc = 0.05;
  }

  const finalUsd = rawUsd * (1 - disc);
  const finalNewSyp = Math.round(finalUsd * state.rate);

  const lines = state.cart.map(x =>
    `- ${x.name} (${x.grams}g): ${Math.round(x.usd * state.rate).toLocaleString("en-US")} ل.س`
  );

  const msg = [
    "عرض سعر عطور أودوراتا (ODORATA)",
    ...lines,
    `الوزن الإجمالي: ${(totalGrams / 1000).toFixed(2)} كغ`,
    disc > 0 ? `حسم الكميات: ${Math.round(disc * 100)}%` : null,
    `الإجمالي الصافي: ${finalNewSyp.toLocaleString("en-US")} ل.س جديدة ($${finalUsd.toFixed(2)})`
  ].filter(Boolean).join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(msg)
      .then(() => showToast("تم نسخ العرض للزبون"))
      .catch(() => fallbackCopy(msg));
  } else {
    fallbackCopy(msg);
  }
});

// طريقة بديلة لنسخ النص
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

// الطباعة
document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

// تحديث سعر الدولار عند الضغط على الزر
document.getElementById("syncBtn").addEventListener("click", syncFromSheet);

// التشغيل الأولي
renderTable();
renderQuote();
syncFromSheet();
