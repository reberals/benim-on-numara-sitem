"use strict";
self.addEventListener("push", (event) => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; } catch { payload = { body: event.data?.text() || "There is a new travel update." }; }
  const title = payload.title || "World's Most Beautiful Places";
  const options = {
    body: payload.body || "A new cultural story or travel update is available.",
    icon: "./favicon.png",
    badge: "./favicon.png",
    tag: payload.tag || "world-places-update",
    renotify: false,
    data: { url: payload.url || "./member.html#updates" }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || "./member.html#updates", self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (client.url.startsWith(self.location.origin) && "focus" in client) {
        await client.navigate(target);
        return client.focus();
      }
    }
    if (self.clients.openWindow) return self.clients.openWindow(target);
  })());
});
