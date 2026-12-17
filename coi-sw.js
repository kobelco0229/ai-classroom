/* coi-sw.js — ให้ AI ใช้ CPU หลายคอร์ได้บน GitHub Pages
   GitHub Pages ตั้ง header COOP/COEP เองไม่ได้ ไฟล์นี้จึงเติม header ให้ทุกไฟล์ของเว็บนี้
      index.html จะลงทะเบียนไฟล์นี้ แล้วโหลดหน้าใหม่ 1 ครั้ง */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
    const req = e.request;
    if (req.cache === "only-if-cached" && req.mode !== "same-origin") return;
    e.respondWith(
        fetch(req).then((res) => {
            if (res.status === 0) return res; // ไฟล์ข้ามเว็บแบบปิด ส่งต่อตามเดิม
            const h = new Headers(res.headers);
            h.set("Cross-Origin-Embedder-Policy", "require-corp");
            h.set("Cross-Origin-Opener-Policy", "same-origin");
            h.set("Cross-Origin-Resource-Policy", "cross-origin");
            return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
        })
    );
});
