// Seventh Gate push reminders (2026-12-07). Loaded into the service worker (vite.config.ts importScripts).
// Shows each push as a notification; a tap opens the home-screen app on that page (or focuses it and goes there).
self.addEventListener("push", (event) => {
  let m = {};
  try {
    m = event.data ? event.data.json() : {};
  } catch {
    m = { body: event.data ? event.data.text() : "" };
  }
  const title = m.title || "Seventh Gate";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: m.body || "",
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      tag: m.tag || undefined,
      data: { url: typeof m.url === "string" && m.url.startsWith("/") ? m.url : "/today" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "/today", self.location.origin).href;
  event.waitUntil(
    (async () => {
      const all = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      for (const c of all) {
        if (new URL(c.url).origin === self.location.origin) {
          await c.focus();
          if ("navigate" in c) {
            try {
              await c.navigate(url);
              return;
            } catch {
              /* fall through to openWindow */
            }
          }
        }
      }
      await self.clients.openWindow(url);
    })(),
  );
});
