/* Pencarian bank sampah dan titik daur ulang di sekitar lokasi. */
(function () {
  const OVERPASS_URL = "https://overpass-api.de/api/interpreter";
  const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
  const TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
  const CACHE_DURATION_MS = 10 * 60 * 1000;
  const FAILURE_CACHE_DURATION_MS = 30 * 1000;
  const resultCache = new Map();
  const geocodeCache = new Map();
  let lastGeocodeAt = 0;
  let map;
  let markersLayer;
  let currentWasteFilter = "";

  const statusEl = document.getElementById("locationStatus");
  const resultsEl = document.getElementById("locationResults");
  const radiusEl = document.getElementById("radiusSelect");
  const areaInput = document.getElementById("areaInput");

  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setStatus(message, state) {
    statusEl.textContent = message;
    statusEl.dataset.state = state || "info";
  }

  function initializeMap() {
    map = L.map("locationMap").setView([-2.5, 118], 5);
    L.tileLayer(TILE_URL, {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    markersLayer = L.featureGroup().addTo(map);
  }

  function distanceKm(lat1, lon1, lat2, lon2) {
    const toRadians = (degrees) => degrees * Math.PI / 180;
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    const rawA = Math.sin(dLat / 2) ** 2 +
      Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;
    const a = Math.min(1, Math.max(0, rawA));
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function getAcceptedTypes(tags) {
    return Object.keys(tags)
      .filter((key) => key.indexOf("recycling:") === 0 && /^(yes|only|collection)$/i.test(tags[key]))
      .map((key) => key.slice("recycling:".length).replace(/_/g, " "));
  }

  function fromOverpass(element) {
    const tags = element.tags || {};
    const lat = Number(element.lat !== undefined ? element.lat : element.center && element.center.lat);
    const lon = Number(element.lon !== undefined ? element.lon : element.center && element.center.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;

    const address = [
      tags["addr:street"],
      tags["addr:housenumber"],
      tags["addr:suburb"],
      tags["addr:city"]
    ].filter(Boolean).join(", ");

    return {
      id: "osm-" + element.type + "-" + element.id,
      nama: tags.name || tags.operator || "Titik daur ulang tanpa nama",
      tipe: "osm",
      latitude: lat,
      longitude: lon,
      alamat: address || "Alamat tidak dicantumkan di OpenStreetMap",
      jenisSampahDiterima: getAcceptedTypes(tags),
      jamBuka: tags.opening_hours || "",
      kontak: tags.phone || tags["contact:phone"] || "",
      osmUrl: "https://www.openstreetmap.org/" + element.type + "/" + element.id
    };
  }

  function getVerifiedLocations() {
    return BANK_SAMPAH_VERIFIED
      .filter((item) => !item.isExample && item.latitude !== null && item.latitude !== "" &&
        item.longitude !== null && item.longitude !== "" &&
        Number.isFinite(Number(item.latitude)) && Number.isFinite(Number(item.longitude)) &&
        item.tanggalVerifikasi)
      .map((item, index) => ({
        id: "verified-" + index,
        nama: item.nama,
        tipe: "verified",
        latitude: Number(item.latitude),
        longitude: Number(item.longitude),
        alamat: item.alamat,
        jenisSampahDiterima: item.jenisSampahDiterima || [],
        jamBuka: item.jamBuka || "",
        kontak: item.kontak || "",
        tanggalVerifikasi: item.tanggalVerifikasi
      }));
  }

  function matchesWaste(location, filter) {
    if (!filter) return true;
    const text = filter.toLowerCase();
    const groups = [
      { words: ["plastik", "plastic", "pet", "hdpe", "ldpe", "pp", "ps"], tags: ["plastic", "plastics", "pet", "hdpe", "ldpe", "pp", "ps"] },
      { words: ["kertas", "kardus", "karton", "paper", "cardboard"], tags: ["paper", "cardboard", "carton", "paper packaging"] },
      { words: ["kaca", "glass"], tags: ["glass"] },
      { words: ["kaleng", "logam", "metal", "aluminium", "aluminum", "besi"], tags: ["metal", "can", "aluminium", "aluminum", "steel", "iron"] },
      { words: ["baterai", "battery"], tags: ["battery", "batteries"] },
      { words: ["minyak", "jelantah", "oil"], tags: ["oil", "used cooking oil", "cooking oil"] },
      { words: ["elektronik", "electrik", "electronic", "e-waste"], tags: ["electrical appliances", "electronics", "electrical", "e-waste"] }
    ];
    const relevantTags = groups
      .filter((group) => group.words.some((word) => text.includes(word)))
      .reduce((all, group) => all.concat(group.tags), []);
    return location.jenisSampahDiterima.some((type) => {
      const normalizedType = type.toLowerCase().replace(/_/g, " ");
      return normalizedType.includes(text) || text.includes(normalizedType) ||
        relevantTags.some((tag) => normalizedType.includes(tag));
    });
  }

  function directionsUrl(location) {
    return "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(location.latitude + "," + location.longitude);
  }

  function popupElement(location) {
    const popup = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = location.nama;
    const source = document.createElement("p");
    source.textContent = location.tipe === "verified"
      ? "Terverifikasi"
      : "Titik daur ulang • Dari OpenStreetMap";
    popup.appendChild(title);
    popup.appendChild(source);
    return popup;
  }

  function renderLocations(locations, center, filter) {
    markersLayer.clearLayers();
    const filtered = locations
      .filter((location) => matchesWaste(location, filter))
      .map((location) => ({
        ...location,
        jarak: distanceKm(center.lat, center.lon, location.latitude, location.longitude)
      }))
      .sort((a, b) => a.jarak - b.jarak);

    map.setView([center.lat, center.lon], 12);
    L.marker([center.lat, center.lon], { title: "Lokasi pencarian" })
      .bindPopup("Lokasi pencarian (tidak disimpan)")
      .addTo(markersLayer);

    filtered.forEach((location) => {
      L.marker([location.latitude, location.longitude], { title: location.nama })
        .bindPopup(popupElement(location))
        .addTo(markersLayer);
    });

    if (filtered.length) map.fitBounds(markersLayer.getBounds().pad(0.15), { maxZoom: 14 });

    if (!filtered.length) {
      resultsEl.innerHTML = `<div class="location-empty">${
        filter
          ? `Tidak ditemukan lokasi yang mencantumkan penerimaan <strong>${escapeHTML(filter)}</strong> dalam radius ini. Data penerimaan mungkin tidak dicantumkan.`
          : "Belum ada lokasi yang ditemukan dalam radius ini."
      }</div>`;
      setStatus("Pencarian selesai. Tidak ada hasil yang cocok.", "empty");
      return;
    }

    resultsEl.innerHTML = filtered.map((location) => {
      const sourceLabel = location.tipe === "verified"
        ? "Terverifikasi"
        : "Titik daur ulang • Dari OpenStreetMap";
      const types = location.jenisSampahDiterima.length
        ? escapeHTML(location.jenisSampahDiterima.join(", "))
        : "Jenis sampah yang diterima tidak dicantumkan";
      const extra = [
        location.jamBuka ? `<p><strong>Jam buka:</strong> ${escapeHTML(location.jamBuka)}</p>` : "",
        `<p><strong>Kontak:</strong> ${escapeHTML(location.kontak || "Tidak dicantumkan")}</p>`,
        location.tanggalVerifikasi
          ? `<p><strong>Tanggal verifikasi:</strong> ${escapeHTML(location.tanggalVerifikasi)}</p>` : "",
        location.osmUrl
          ? `<p><a href="${escapeHTML(location.osmUrl)}" target="_blank" rel="noopener noreferrer">Lihat sumber OpenStreetMap</a></p>` : ""
      ].join("");

      return `
        <article class="location-card">
          <div class="location-card-heading">
            <h3>${escapeHTML(location.nama)}</h3>
            <span class="source-badge ${location.tipe === "verified" ? "source-verified" : "source-osm"}">${sourceLabel}</span>
          </div>
          <p class="location-distance">${location.jarak.toFixed(1)} km dari lokasi pencarian</p>
          <p><strong>Alamat:</strong> ${escapeHTML(location.alamat || "Alamat tidak tersedia")}</p>
          <p><strong>Jenis diterima:</strong> ${types}</p>
          ${extra}
          <a class="directions-btn" href="${directionsUrl(location)}" target="_blank" rel="noopener noreferrer">Petunjuk arah</a>
        </article>
      `;
    }).join("");
    setStatus(`Ditemukan ${filtered.length} lokasi, diurutkan dari yang terdekat. Hubungi lokasi sebelum datang.`, "success");
  }

  async function fetchOverpass(center, radiusKm) {
    const cacheKey = [center.lat.toFixed(3), center.lon.toFixed(3), radiusKm].join(":");
    const cached = resultCache.get(cacheKey);
    if (cached) {
      const cacheDuration = cached.error ? FAILURE_CACHE_DURATION_MS : CACHE_DURATION_MS;
      if (Date.now() - cached.time < cacheDuration) {
        if (cached.error) throw new Error(cached.error);
        return cached.locations;
      }
    }

    const query = `[out:json][timeout:25];(node["amenity"="recycling"](around:${radiusKm * 1000},${center.lat},${center.lon});way["amenity"="recycling"](around:${radiusKm * 1000},${center.lat},${center.lon}););out center tags;`;
    try {
      const response = await fetch(OVERPASS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: "data=" + encodeURIComponent(query)
      });
      if (!response.ok) throw new Error("Overpass API mengembalikan HTTP " + response.status);
      const data = await response.json();
      const locations = (data.elements || []).map(fromOverpass).filter(Boolean);
      resultCache.set(cacheKey, { time: Date.now(), locations });
      return locations;
    } catch (error) {
      resultCache.set(cacheKey, { time: Date.now(), error: error.message });
      throw error;
    }
  }

  async function searchAt(center) {
    const radiusKm = Number(radiusEl.value);
    setStatus("Memuat lokasi terverifikasi dan titik daur ulang…", "loading");
    resultsEl.innerHTML = "";
    let apiError = null;
    try {
      const apiLocations = await fetchOverpass(center, radiusKm);
      const allLocations = getVerifiedLocations().concat(apiLocations)
        .filter((location) => distanceKm(center.lat, center.lon, location.latitude, location.longitude) <= radiusKm);
      renderLocations(allLocations, center, currentWasteFilter);
    } catch (error) {
      apiError = error;
      console.error("Pencarian titik OpenStreetMap gagal:", error);
      const verified = getVerifiedLocations().filter((location) =>
        distanceKm(center.lat, center.lon, location.latitude, location.longitude) <= radiusKm);
      renderLocations(verified, center, currentWasteFilter);
    }
    if (apiError) {
      setStatus("Titik OpenStreetMap gagal dimuat. Hasil bank sampah terverifikasi yang tersedia ditampilkan; coba lagi nanti.", "error");
    }
  }

  function searchNearby(keepWasteFilter) {
    if (!keepWasteFilter) currentWasteFilter = "";
    if (!navigator.geolocation) {
      setStatus("Browser tidak mendukung lokasi. Ketik nama kecamatan/kota untuk mencari.", "error");
      areaInput.focus();
      return;
    }
    setStatus("Meminta izin lokasi…", "loading");
    navigator.geolocation.getCurrentPosition(
      (position) => searchAt({ lat: position.coords.latitude, lon: position.coords.longitude }),
      (error) => {
        const message = error.code === error.PERMISSION_DENIED
          ? "Izin lokasi ditolak. Ketik nama kecamatan/kota untuk mencari."
          : "Lokasi tidak dapat diperoleh. Ketik nama kecamatan/kota atau coba lagi.";
        setStatus(message, "error");
        areaInput.focus();
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  }

  async function searchArea() {
    const query = areaInput.value.trim();
    if (!query) {
      setStatus("Masukkan nama kecamatan atau kota terlebih dahulu.", "error");
      areaInput.focus();
      return;
    }
    const key = query.toLowerCase();
    setStatus("Mencari daerah…", "loading");
    try {
      let places = geocodeCache.get(key);
      if (!places) {
        const delay = Math.max(0, 1000 - (Date.now() - lastGeocodeAt));
        if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
        lastGeocodeAt = Date.now();
        const url = new URL(NOMINATIM_URL);
        url.searchParams.set("q", query);
        url.searchParams.set("format", "jsonv2");
        url.searchParams.set("limit", "1");
        url.searchParams.set("countrycodes", "id");
        const response = await fetch(url.toString(), { headers: { "Accept-Language": "id" } });
        if (!response.ok) throw new Error("Nominatim mengembalikan HTTP " + response.status);
        places = await response.json();
        geocodeCache.set(key, places);
      }
      if (!places.length) {
        setStatus("Daerah tidak ditemukan. Coba nama kecamatan atau kota yang lebih lengkap.", "empty");
        resultsEl.innerHTML = "";
        return;
      }
      searchAt({ lat: Number(places[0].lat), lon: Number(places[0].lon) });
    } catch (error) {
      console.error("Pencarian daerah gagal:", error);
      setStatus("Pencarian daerah gagal. Periksa koneksi internet lalu coba lagi.", "error");
      resultsEl.innerHTML = `<div class="location-empty">Daerah tidak dapat dicari saat ini. Silakan coba kembali nanti.</div>`;
    }
  }

  document.getElementById("nearbyBtn").addEventListener("click", searchNearby);
  document.getElementById("areaSearchBtn").addEventListener("click", searchArea);
  areaInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") searchArea();
  });
  radiusEl.addEventListener("change", () => {
    setStatus("Radius berubah. Tekan tombol pencarian untuk memperbarui hasil.", "info");
  });

  document.getElementById("verifiedDataNote").textContent = BANK_SAMPAH_VERIFIED.length
    ? "Data bank sampah terverifikasi dimuat dari daftar kurasi."
    : "Belum ada bank sampah terverifikasi yang dimasukkan. Contoh format bertanda CONTOH tersedia di bank-sampah.js dan tidak digunakan sebagai lokasi nyata.";

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".find-accepting-location");
    if (!button) return;
    currentWasteFilter = button.dataset.waste || "";
    document.getElementById("locationSection").scrollIntoView({ behavior: "smooth" });
    searchNearby(true);
  });

  initializeMap();
})();
