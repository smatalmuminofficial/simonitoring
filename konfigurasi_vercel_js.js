/**
 * Konfigurasi Routing & Header Vercel (Format ES Module)
 * Sesuai standar Vercel: wajib menggunakan `export default { ... }`
 */
export default {
  version: 2,
  cleanUrls: true,
  trailingSlash: false,
  headers: [
    {
      source: "/(.*)",
      headers: [
        { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
        { key: "X-Content-Type-Options", value: "nosniff" }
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