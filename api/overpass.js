const OVERPASS_SERVERS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.private.coffee/api/interpreter"
];

const REQUEST_TIMEOUT_MS = 9000;
const USER_AGENT = "pemilahan-sampah/1.0 (email-kamu@contoh.com)";

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const query = req.body && typeof req.body.data === "string"
    ? req.body.data.trim()
    : "";
  if (!query) {
    return res.status(400).json({ error: "Query Overpass wajib diisi" });
  }

  for (const server of OVERPASS_SERVERS) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetch(server, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          "User-Agent": USER_AGENT
        },
        body: "data=" + encodeURIComponent(query),
        signal: controller.signal
      });

      if (!response.ok) {
        console.warn("Overpass upstream gagal", {
          server,
          status: response.status
        });
        continue;
      }

      try {
        const data = await response.json();
        return res.status(200).json(data);
      } catch (error) {
        console.warn("Respons Overpass bukan JSON valid", {
          server,
          error: error.message
        });
      }
    } catch (error) {
      console.warn("Request Overpass gagal", {
        server,
        error: error.name === "AbortError" ? "timeout setelah 9 detik" : error.message
      });
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return res.status(502).json({ error: "Server peta sedang sibuk" });
};
