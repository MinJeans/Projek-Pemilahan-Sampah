/* Pencarian bank sampah dan titik daur ulang di sekitar lokasi. */
(function () {
  const OVERPASS_ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.private.coffee/api/interpreter"
  ];
  const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";
  const TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
  const CACHE_DURATION_MS = 10 * 60 * 1000;
  const FAILURE_CACHE_DURATION_MS = 30 * 1000;
  const OVERPASS_REQUEST_TIMEOUT_MS = 20000;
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

  function isValidCoordinate(lat, lon) {
    return Number.isFinite(lat) && Number.isFinite(lon) &&
      lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;
  }

  function getAcceptedTypes(tags) {
    return Object.keys(tags)
      .filter((key) => key.indexOf("recycling:") === 0 && /^(yes|only|collection)$/i.test(tags[key]))
      .map((key) => key.slice("recycling:".length).replace(/_/g, " "));
  }

  function getLocationCategory(tags) {
    const searchableName = [tags.name, tags.operator, tags.description].filter(Boolean).join(" ");
    if (/\bbank\s+sampah\b/i.test(searchableName)) return "bank";
    if (tags.amenity === "waste_disposal" || String(tags.recycling_type || "").toLowerCase() === "container") {
      return "collection";
    }
    return "recycling";
  }

  function fromOverpass(element) {
    const tags = element.tags || {};
    if (/^(private|no|customers)$/i.test(tags.access || "")) return null;
    const lat = Number(element.lat !== undefined ? element.lat : element.center && element.center.lat);
    const lon = Number(element.lon !== undefined ? element.lon : element.center && element.center.lon);
    if (!isValidCoordinate(lat, lon)) return null;

    const kategori = getLocationCategory(tags);
    const address = [
      tags["addr:street"],
      tags["addr:housenumber"],
      tags["addr:place"],
      tags["addr:suburb"],
      tags["addr:city"] || tags["addr:town"],
      tags["addr:state"],
      tags["addr:country"]
    ].filter(Boolean).join(", ");

    return {
      id: "osm-" + element.type + "-" + element.id,
      nama: tags.name || tags.operator || (kategori === "collection"
        ? "Titik pengumpulan sampah tanpa nama"
        : "Fasilitas daur ulang tanpa nama"),
      tipe: "osm",
      kategori,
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
        isValidCoordinate(Number(item.latitude), Number(item.longitude)) &&
        item.tanggalVerifikasi)
      .map((item, index) => ({
        id: "verified-" + index,
        nama: item.nama,
        tipe: "verified",
        kategori: "bank",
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

  function getCategoryLabel(location) {
    if (location.kategori === "bank") {
      return location.tipe === "verified"
        ? "Bank sampah terverifikasi"
        : "Nama bertanda bank sampah • OSM, belum diverifikasi";
    }
    return location.kategori === "collection"
      ? "Titik pengumpulan • OpenStreetMap"
      : "Fasilitas daur ulang • OpenStreetMap";
  }

  function createMarkerIcon(category) {
    const markerCategory = ["bank", "recycling", "collection", "user"].includes(category)
      ? category
      : "recycling";
    return L.divIcon({
      className: "location-marker-shell",
      html: `<span class="location-marker location-marker-${markerCategory}" aria-hidden="true"></span>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
  }

  function deduplicateLocations(locations) {
    const namedLocations = new Map();
    return locations.filter((location) => {
      const normalizedName = String(location.nama || "").toLowerCase().trim().replace(/\s+/g, " ");
      const key = location.kategori + "|" + normalizedName;
      const matches = namedLocations.get(key) || [];
      const isDuplicate = matches.some((existing) =>
        distanceKm(existing.latitude, existing.longitude, location.latitude, location.longitude) < 0.08);
      if (isDuplicate) return false;
      matches.push(location);
      namedLocations.set(key, matches);
      return true;
    });
  }

  function popupElement(location) {
    const popup = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = location.nama;
    const source = document.createElement("p");
    source.textContent = getCategoryLabel(location);
    popup.appendChild(title);
    popup.appendChild(source);
    return popup;
  }

  function renderLocations(locations, center, filter) {
    if (!isValidCoordinate(center.lat, center.lon)) {
      throw new Error("Koordinat lokasi pencarian tidak valid.");
    }
    markersLayer.clearLayers();
    const validLocations = locations.filter((location) =>
      isValidCoordinate(location.latitude, location.longitude));
    if (validLocations.length !== locations.length) {
      console.warn("Lokasi dengan koordinat tidak valid dilewati:", locations.length - validLocations.length);
    }
    const filtered = deduplicateLocations(validLocations)
      .filter((location) => matchesWaste(location, filter))
      .map((location) => ({
        ...location,
        jarak: distanceKm(center.lat, center.lon, location.latitude, location.longitude)
      }))
      .sort((a, b) => a.jarak - b.jarak);

    map.setView([center.lat, center.lon], 12);
    L.marker([center.lat, center.lon], {
      title: "Lokasi pencarian",
      icon: createMarkerIcon("user")
    })
      .bindPopup("Lokasi pencarian (tidak disimpan)")
      .addTo(markersLayer);

    filtered.forEach((location) => {
      L.marker([location.latitude, location.longitude], {
        title: location.nama,
        icon: createMarkerIcon(location.kategori)
      })
        .bindPopup(popupElement(location))
        .addTo(markersLayer);
    });
    console.info("Marker lokasi ditampilkan:", {
      markerTempat: filtered.length,
      markerPencarian: 1
    });

    if (filtered.length) map.fitBounds(markersLayer.getBounds().pad(0.15), { maxZoom: 14 });

    if (!filtered.length) {
      resultsEl.innerHTML = `<div class="location-empty">${
        filter
          ? `Tidak ada lokasi yang mencantumkan sampah <strong>${escapeHTML(filter)}</strong> dalam radius ${radiusEl.value} km. Informasi sampah yang diterima mungkin belum tersedia.`
          : `Belum ditemukan bank sampah, fasilitas daur ulang, atau titik pengumpulan dalam radius ${radiusEl.value} km.`
      }</div>`;
      setStatus(`Pencarian selesai. Tidak ditemukan lokasi dalam radius ${radiusEl.value} km.`, "empty");
      return;
    }

    resultsEl.innerHTML = filtered.map((location) => {
      const sourceLabel = getCategoryLabel(location);
      const categoryClass = `location-category-${location.kategori}`;
      const types = location.jenisSampahDiterima.length
        ? escapeHTML(location.jenisSampahDiterima.join(", "))
        : "Jenis sampah yang diterima tidak dicantumkan";
      const extra = [
        location.jamBuka ? `<p><strong>Jam buka:</strong> ${escapeHTML(location.jamBuka)}</p>` : "",
        `<p><strong>Kontak:</strong> ${escapeHTML(location.kontak || "Tidak dicantumkan")}</p>`,
        location.tanggalVerifikasi
          ? `<p><strong>Tanggal dicek:</strong> ${escapeHTML(location.tanggalVerifikasi)}</p>` : "",
        location.osmUrl
          ? `<p><a href="${escapeHTML(location.osmUrl)}" target="_blank" rel="noopener noreferrer">Lihat sumber OpenStreetMap</a></p>` : ""
      ].join("");

      return `
        <article class="location-card">
          <div class="location-card-heading">
            <h3>${escapeHTML(location.nama)}</h3>
            <span class="source-badge ${categoryClass} ${location.tipe === "verified" ? "source-verified" : "source-osm"}">${escapeHTML(sourceLabel)}</span>
          </div>
          <p class="location-distance">${location.jarak.toFixed(1)} km dari lokasi pencarian</p>
          <p><strong>Alamat:</strong> ${escapeHTML(location.alamat || "Alamat tidak tersedia")}</p>
          <p><strong>Jenis diterima:</strong> ${types}</p>
          ${extra}
          <a class="directions-btn" href="${directionsUrl(location)}" target="_blank" rel="noopener noreferrer">Petunjuk arah</a>
        </article>
      `;
    }).join("");
    setStatus(`Ditemukan ${filtered.length} tempat, dari yang terdekat. Hubungi tempat sebelum datang.`, "success");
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

    const radiusMeters = radiusKm * 1000;
    const query = `[out:json][timeout:18];(nwr["amenity"="recycling"](around:${radiusMeters},${center.lat},${center.lon});nwr["amenity"="waste_disposal"](around:${radiusMeters},${center.lat},${center.lon});nwr["name"~"[Bb]ank [Ss]ampah"](around:${radiusMeters},${center.lat},${center.lon}););out center tags;`;
    const requestBody = "data=" + encodeURIComponent(query);
    const endpointErrors = [];
    for (const endpoint of OVERPASS_ENDPOINTS) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), OVERPASS_REQUEST_TIMEOUT_MS);
      const startedAt = Date.now();
      console.info("Meminta lokasi dari Overpass:", { endpoint, radiusKm });
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: requestBody,
          signal: controller.signal
        });
        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }
        let data;
        try {
          data = await response.json();
        } catch (error) {
          throw new Error("Respons bukan JSON yang valid (" + error.message + ").");
        }
        if (!data || !Array.isArray(data.elements)) {
          throw new Error("Respons tidak memiliki daftar elemen yang valid.");
        }
        const coordinateRejected = data.elements.filter((element) => {
          const lat = Number(element.lat !== undefined ? element.lat : element.center && element.center.lat);
          const lon = Number(element.lon !== undefined ? element.lon : element.center && element.center.lon);
          return !isValidCoordinate(lat, lon);
        }).length;
        const locations = data.elements.map(fromOverpass).filter(Boolean);
        console.info("Respons Overpass berhasil diproses:", {
          endpoint,
          elemen: data.elements.length,
          lokasiValid: locations.length,
          koordinatDitolak: coordinateRejected,
          elemenDilewati: data.elements.length - locations.length,
          durasiMs: Date.now() - startedAt
        });
        resultCache.set(cacheKey, { time: Date.now(), locations });
        return locations;
      } catch (error) {
        const message = error.name === "AbortError"
          ? `timeout setelah ${OVERPASS_REQUEST_TIMEOUT_MS / 1000} detik`
          : error instanceof TypeError
            ? `${error.message} (kemungkinan CORS, DNS, atau koneksi jaringan)`
            : error.message;
        endpointErrors.push(`${new URL(endpoint).hostname}: ${message}`);
        console.warn("Endpoint Overpass gagal; mencoba endpoint berikutnya:", {
          endpoint,
          error: message,
          durasiMs: Date.now() - startedAt
        });
      } finally {
        clearTimeout(timeoutId);
      }
    }
    const requestError = new Error("Semua endpoint Overpass gagal. " + endpointErrors.join("; "));
    console.error("Pencarian Overpass gagal pada semua endpoint:", endpointErrors);
    resultCache.set(cacheKey, { time: Date.now(), error: requestError.message });
    throw requestError;
  }

  async function searchAt(center) {
    if (!isValidCoordinate(center.lat, center.lon)) {
      console.error("Koordinat lokasi pencarian tidak valid:", center);
      setStatus("Koordinat lokasi tidak valid. Coba bagikan lokasi lagi atau cari nama daerah.", "error");
      resultsEl.innerHTML = "";
      return;
    }
    const radiusKm = Number(radiusEl.value);
    setStatus("Sedang mencari tempat di sekitar Anda…", "loading");
    resultsEl.innerHTML = "";
    let apiError = null;
    try {
      const apiLocations = await fetchOverpass(center, radiusKm);
      const verifiedLocations = getVerifiedLocations();
      const allLocations = verifiedLocations.concat(apiLocations)
        .filter((location) => distanceKm(center.lat, center.lon, location.latitude, location.longitude) <= radiusKm);
      console.info("Lokasi dalam radius pencarian:", {
        dariApi: apiLocations.length,
        terverifikasi: verifiedLocations.length,
        setelahRadius: allLocations.length
      });
      renderLocations(allLocations, center, currentWasteFilter);
    } catch (error) {
      apiError = error;
      console.error("Pencarian titik OpenStreetMap gagal:", error);
      const verified = getVerifiedLocations().filter((location) =>
        distanceKm(center.lat, center.lon, location.latitude, location.longitude) <= radiusKm);
      renderLocations(verified, center, currentWasteFilter);
    }
    if (apiError) {
      setStatus(`Pencarian OpenStreetMap gagal (${apiError.message}). Bank sampah yang sudah dicek tetap ditampilkan jika tersedia. Coba lagi nanti.`, "error");
    }
  }

  function searchNearby(keepWasteFilter) {
    if (!keepWasteFilter) currentWasteFilter = "";
    if (!navigator.geolocation) {
      setStatus("Perangkat ini tidak bisa membagikan lokasi. Cari nama kecamatan atau kota.", "error");
      areaInput.focus();
      return;
    }
    setStatus("Meminta izin lokasi…", "loading");
    navigator.geolocation.getCurrentPosition(
      (position) => searchAt({ lat: position.coords.latitude, lon: position.coords.longitude }),
      (error) => {
        const message = error.code === error.PERMISSION_DENIED
          ? "Izin lokasi ditolak. Cari nama kecamatan atau kota."
          : "Lokasi tidak ditemukan. Cari nama kecamatan atau kota, atau coba lagi.";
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
        const geocodeSlot = Math.max(Date.now(), lastGeocodeAt + 1000);
        const delay = geocodeSlot - Date.now();
        lastGeocodeAt = geocodeSlot;
        if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
        const url = new URL(NOMINATIM_URL);
        url.searchParams.set("q", query);
        url.searchParams.set("format", "jsonv2");
        url.searchParams.set("limit", "1");
        const response = await fetch(url.toString(), { headers: { "Accept-Language": "id" } });
        if (!response.ok) throw new Error("Nominatim mengembalikan HTTP " + response.status);
        places = await response.json();
        console.info("Respons Nominatim berhasil:", { hasil: places.length });
        geocodeCache.set(key, places);
      }
      if (!places.length) {
        setStatus("Daerah tidak ditemukan. Coba nama kecamatan atau kota yang lebih lengkap.", "empty");
        resultsEl.innerHTML = "";
        return;
      }
      const center = { lat: Number(places[0].lat), lon: Number(places[0].lon) };
      if (!isValidCoordinate(center.lat, center.lon)) {
        throw new Error("Nominatim mengembalikan koordinat yang tidak valid.");
      }
      searchAt(center);
    } catch (error) {
      console.error("Pencarian daerah gagal:", error);
      setStatus("Daerah tidak bisa dicari. Periksa sambungan internet lalu coba lagi.", "error");
      resultsEl.innerHTML = `<div class="location-empty">Daerah tidak dapat dicari saat ini. Silakan coba kembali nanti.</div>`;
    }
  }

  document.getElementById("nearbyBtn").addEventListener("click", searchNearby);
  document.getElementById("areaSearchBtn").addEventListener("click", searchArea);
  areaInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") searchArea();
  });
  radiusEl.addEventListener("change", () => {
    setStatus("Jarak berubah. Tekan tombol Cari untuk memperbarui hasil.", "info");
  });

  document.getElementById("verifiedDataNote").textContent = BANK_SAMPAH_VERIFIED.length
    ? "Daftar tempat yang sudah dicek telah dimuat."
    : "Belum ada tempat yang sudah dicek. Contoh bertanda CONTOH bukan lokasi nyata.";

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".find-accepting-location");
    if (!button) return;
    currentWasteFilter = button.dataset.waste || "";
    document.getElementById("locationSection").scrollIntoView({ behavior: "smooth" });
    searchNearby(true);
  });

  initializeMap();
})();
