/* =====================================================================
   LOGIKA PENCARIAN & TAMPILAN HASIL — PILAH SAMPAH
   Menggunakan data dari file data.js (KATEGORI_SAMPAH & DATA_SAMPAH)
   ===================================================================== */

// Ambil elemen-elemen HTML yang dibutuhkan
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const suggestionsList = document.getElementById("suggestionsList");
const resultsSection = document.getElementById("resultsSection");
const categoriesGrid = document.getElementById("categoriesGrid");
const quickButtons = document.querySelectorAll(".chip-btn");

// Status indeks saran yang sedang dipilih lewat keyboard
let activeSuggestionIndex = -1;
let currentSuggestions = [];

// Kata saran yang ditampilkan saat hasil tidak ditemukan
const SARAN_POPULER = ["kresek", "bungkus mie instan", "galon", "minyak jelantah", "plastik", "kertas"];

/* ---------------------------------------------------------------------
   Fungsi bantu: menormalkan teks agar pencarian tidak peka huruf besar/kecil
   --------------------------------------------------------------------- */
function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

/* ---------------------------------------------------------------------
   Fungsi bantu: mengubah ID kategori menjadi nama kelas CSS
   Contoh: "guna_ulang" -> "guna-ulang"
   --------------------------------------------------------------------- */
function getCategoryClass(categoryId) {
  return String(categoryId).replace(/_/g, "-");
}

/* ---------------------------------------------------------------------
   Fungsi bantu: mencegah karakter HTML khusus merusak tampilan
   --------------------------------------------------------------------- */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ---------------------------------------------------------------------
   Menampilkan daftar 5 kategori di bagian bawah halaman
   --------------------------------------------------------------------- */
function renderCategoriesInfo() {
  const html = Object.values(KATEGORI_SAMPAH)
    .map((kat) => {
      const catClass = getCategoryClass(kat.id);
      return `
        <article class="category-card cat-${catClass}">
          <span class="category-icon" aria-hidden="true">${escapeHTML(kat.ikon)}</span>
          <h3>${escapeHTML(kat.nama)}</h3>
          <span class="category-bin-text bin-badge badge-${catClass}">
            <span class="bin-dot" aria-hidden="true"></span>
            Tempat sampah ${escapeHTML(kat.warna.toLowerCase())}
          </span>
          <p>${escapeHTML(kat.deskripsi)}</p>
          <p class="category-example"><strong>Contoh:</strong> ${escapeHTML(kat.contoh)}</p>
        </article>
      `;
    })
    .join("");

  categoriesGrid.innerHTML = html;
}

/* ---------------------------------------------------------------------
   Fungsi pencarian dengan penilaian relevansi sederhana
   Mengenali nama sampah, kata kunci lain/sinonim, serta kategori.
   --------------------------------------------------------------------- */
function searchWaste(rawQuery) {
  const query = normalizeText(rawQuery);
  if (!query) return [];

  const queryWords = query.split(" ").filter(Boolean);

  const scored = DATA_SAMPAH.map((item) => {
    const namaNorm = normalizeText(item.nama);
    const kataKunciNorm = item.kataKunci.map(normalizeText);
    const kategoriInfo = KATEGORI_SAMPAH[item.kategori];
    const kategoriNorm = normalizeText(kategoriInfo ? kategoriInfo.nama : "");

    let score = 0;

    // Kecocokan persis dengan nama atau kata kunci mendapat skor tertinggi
    if (namaNorm === query) {
      score += 100;
    } else if (kataKunciNorm.includes(query)) {
      score += 90;
    }

    // Kecocokan sebagian (substring) pada nama atau kata kunci
    if (namaNorm.includes(query)) {
      score += 60;
    }
    kataKunciNorm.forEach((kw) => {
      if (kw.includes(query) || query.includes(kw)) {
        score += 35;
      }
    });

    // Kecocokan dengan nama kategori (misalnya mengetik "organik" atau "b3")
    if (kategoriNorm.includes(query)) {
      score += 25;
    }

    // Kecocokan per kata untuk kalimat pencarian yang lebih panjang
    if (queryWords.length > 1) {
      const gabungan = [namaNorm, ...kataKunciNorm, kategoriNorm].join(" ");
      const matchedAll = queryWords.every((word) => gabungan.includes(word));
      if (matchedAll) {
        score += 30;
      }
    }

    return { item, score };
  });

  return scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

/* ---------------------------------------------------------------------
   Membuat saran otomatis saat pengguna mengetik
   Menggabungkan nama sampah dan kecocokan kata kunci yang unik.
   --------------------------------------------------------------------- */
function buildSuggestions(rawQuery) {
  const query = normalizeText(rawQuery);
  if (!query) return [];

  const matches = searchWaste(query).slice(0, 7);
  return matches;
}

function renderSuggestions(items) {
  currentSuggestions = items;
  activeSuggestionIndex = -1;

  if (!items.length) {
    hideSuggestions();
    return;
  }

  const html = items
    .map((item, idx) => {
      const kat = KATEGORI_SAMPAH[item.kategori];
      const catClass = getCategoryClass(kat.id);
      return `
        <li
          class="suggestion-item"
          role="option"
          id="suggestion-${idx}"
          data-index="${idx}"
          aria-selected="false"
        >
          <span>${escapeHTML(item.nama)}</span>
          <span class="suggestion-cat badge-${catClass}">
            ${escapeHTML(kat.nama)} • ${escapeHTML(kat.warna)}
          </span>
        </li>
      `;
    })
    .join("");

  suggestionsList.innerHTML = html;
  suggestionsList.hidden = false;
  searchInput.setAttribute("aria-expanded", "true");
}

function hideSuggestions() {
  suggestionsList.hidden = true;
  suggestionsList.innerHTML = "";
  searchInput.setAttribute("aria-expanded", "false");
  activeSuggestionIndex = -1;
}

function updateActiveSuggestion() {
  const nodes = suggestionsList.querySelectorAll(".suggestion-item");
  nodes.forEach((node, idx) => {
    const isActive = idx === activeSuggestionIndex;
    node.classList.toggle("is-active", isActive);
    node.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}

/* ---------------------------------------------------------------------
   Mendeteksi apakah hasil pencarian memiliki beberapa kategori berbeda
   untuk satu bahan yang sama (contoh: plastik bersih vs berminyak).
   --------------------------------------------------------------------- */
function getComparisonMessage(results) {
  if (results.length < 2) return "";

  const uniqueCategories = new Set(results.map((item) => item.kategori));
  if (uniqueCategories.size < 2) return "";

  return "Bahan dan kondisi sampah menentukan cara memilahnya. Baca langkah pada tiap hasil sebelum memisahkan sampah.";
}

/* ---------------------------------------------------------------------
   Menampilkan kartu hasil pencarian ke halaman
   --------------------------------------------------------------------- */
function renderResults(rawQuery) {
  const query = rawQuery.trim();
  clearBtn.hidden = !query;

  // Jika kolom pencarian kosong, tampilkan pesan pembuka
  if (!query) {
    resultsSection.innerHTML = `
      <div class="welcome-state">
        <p>Ketik nama barang atau pilih salah satu contoh di atas.</p>
      </div>
    `;
    return;
  }

  const results = searchWaste(query);

  // Jika sampah tidak ditemukan, tampilkan pesan ramah dan saran kata lain
  if (!results.length) {
    const saranHTML = SARAN_POPULER.map(
      (kata) => `<button type="button" class="chip-btn" data-query="${escapeHTML(kata)}">${escapeHTML(kata)}</button>`
    ).join("");

    resultsSection.innerHTML = `
      <div class="empty-state">
        <h2>Belum ada panduan untuk “${escapeHTML(query)}”</h2>
        <p>Coba nama bahan yang lebih umum atau pilih contoh lain.</p>
        <div class="empty-suggestions">
          ${saranHTML}
        </div>
      </div>
    `;

    // Aktifkan klik pada tombol saran di pesan kosong
    resultsSection.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        runSearch(btn.dataset.query);
      });
    });
    return;
  }

  const comparisonText = getComparisonMessage(results);
  const comparisonHTML = comparisonText
    ? `
      <div class="comparison-banner">
        <strong>Perhatikan perbedaan perlakuan</strong>
        <p>${escapeHTML(comparisonText)}</p>
      </div>
    `
    : "";

  const cardsHTML = results
    .map((item) => {
      const kat = KATEGORI_SAMPAH[item.kategori];
      const catClass = getCategoryClass(kat.id);
      const langkahHTML = item.langkah.map((step) => `<li>${escapeHTML(step)}</li>`).join("");
      const laranganHTML = item.larangan.map((dont) => `<li>${escapeHTML(dont)}</li>`).join("");
      const catatanHTML = item.perbedaan
        ? `<div class="note-box"><strong>Perbandingan bahan serupa:</strong> ${escapeHTML(item.perbedaan)}</div>`
        : "";

      return `
        <article class="waste-card cat-${catClass}">
          <div class="waste-card-header">
            <div>
              <h3 class="waste-name">${escapeHTML(item.nama)}</h3>
            </div>
            <div class="bin-badge badge-${catClass}">
              <span class="category-badge-icon" aria-hidden="true">${escapeHTML(kat.ikon)}</span>
              <span class="bin-dot" aria-hidden="true"></span>
              <span>${escapeHTML(kat.nama)} • Tempat sampah ${escapeHTML(kat.warna)}</span>
            </div>
          </div>

          <div class="card-details">
            <div class="detail-box">
              <h4>Langkah memilah</h4>
              <ul>${langkahHTML}</ul>
            </div>
            <div class="detail-box">
              <h4>Hal yang harus dihindari</h4>
              <ul>${laranganHTML}</ul>
            </div>
            <div class="detail-box">
              <h4>Contoh pemanfaatan</h4>
              <p>${escapeHTML(item.pemanfaatan)}</p>
            </div>
          </div>

          ${catatanHTML}
          <button
            type="button"
            class="find-accepting-location"
            data-waste="${escapeHTML([item.nama].concat(item.kataKunci).join(" "))}"
          >Cari tempat yang menerima sampah ini</button>
        </article>
      `;
    })
    .join("");

  resultsSection.innerHTML = `
    <p class="results-summary">
      Menampilkan <strong>${results.length}</strong> hasil untuk <strong>"${escapeHTML(query)}"</strong>.
    </p>
    ${comparisonHTML}
    <div class="results-list">
      ${cardsHTML}
    </div>
  `;
}

/* ---------------------------------------------------------------------
   Menjalankan pencarian penuh dan menutup daftar saran
   --------------------------------------------------------------------- */
function runSearch(queryText) {
  searchInput.value = queryText;
  hideSuggestions();
  renderResults(queryText);
}

/* ---------------------------------------------------------------------
   EVENT LISTENER
   --------------------------------------------------------------------- */

// Saat pengguna mengetik di kolom pencarian: tampilkan saran & perbarui hasil langsung
searchInput.addEventListener("input", () => {
  const query = searchInput.value;
  clearBtn.hidden = !query.trim();

  if (query.trim().length > 0) {
    renderSuggestions(buildSuggestions(query));
  } else {
    hideSuggestions();
  }

  renderResults(query);
});

// Navigasi daftar saran dengan tombol panah, Enter, dan Escape
searchInput.addEventListener("keydown", (event) => {
  if (suggestionsList.hidden) {
    if (event.key === "Enter") {
      event.preventDefault();
      runSearch(searchInput.value);
    }
    return;
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    activeSuggestionIndex = (activeSuggestionIndex + 1) % currentSuggestions.length;
    updateActiveSuggestion();
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    activeSuggestionIndex =
      activeSuggestionIndex <= 0 ? currentSuggestions.length - 1 : activeSuggestionIndex - 1;
    updateActiveSuggestion();
  } else if (event.key === "Enter") {
    event.preventDefault();
    if (activeSuggestionIndex >= 0 && currentSuggestions[activeSuggestionIndex]) {
      runSearch(currentSuggestions[activeSuggestionIndex].nama);
    } else {
      runSearch(searchInput.value);
    }
  } else if (event.key === "Escape") {
    hideSuggestions();
  }
});

// Klik pada salah satu saran otomatis
suggestionsList.addEventListener("click", (event) => {
  const itemEl = event.target.closest(".suggestion-item");
  if (!itemEl) return;

  const idx = Number(itemEl.dataset.index);
  const chosen = currentSuggestions[idx];
  if (chosen) {
    runSearch(chosen.nama);
  }
});

// Tombol "Cari"
searchBtn.addEventListener("click", () => {
  runSearch(searchInput.value);
});

// Tombol hapus (✕)
clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  clearBtn.hidden = true;
  hideSuggestions();
  renderResults("");
  searchInput.focus();
});

// Tombol pencarian cepat
quickButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    runSearch(btn.dataset.query);
  });
});

// Tutup dropdown saran saat pengguna klik di luar area pencarian
document.addEventListener("click", (event) => {
  if (!event.target.closest(".search-wrapper")) {
    hideSuggestions();
  }
});

// Inisialisasi awal saat halaman dibuka
renderCategoriesInfo();
