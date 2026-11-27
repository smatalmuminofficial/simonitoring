/**
 * Konfigurasi Routing & Header Vercel (Opsional jika menggunakan format .js)
 * Pastikan file utama di root adalah index.html dan vercel.json.
 */
module.exports = {
  version: 2,
  cleanUrls: true,
  trailingSlash: false,
  headers: [
    {
      source: "/(.*)",
      headers: [
        { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        { key: "X-Content-Type-Options", "value": "nosniff" }
      ]
    }
  ],
  rewrites: [
    {
      source: "/(.*)",
      destination: "/index.html"
    }
  ]
};