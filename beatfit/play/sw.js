// 비트핏 서비스 워커: 항상 최신 페이지를 먼저 받아 오고, 연결이 안 될 때만 저장본을 쓴다.
const CACHE = "beatfit-shell-v1";
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;            // 다른 서버(AI 모델, 라이브러리)는 브라우저에 맡긴다
  e.respondWith(
    fetch(req, { cache: "no-cache" })                                            // 고친 내용이 바로 반영되도록 매번 새로 확인
      .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req).then(r => r || Response.error()))
  );
});
