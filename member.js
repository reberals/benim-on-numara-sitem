const CONFIG = window.WORLD_APP_CONFIG || {};
const DESTINATIONS = Array.isArray(window.DESTINATIONS) ? window.DESTINATIONS : [];
const $ = (selector, root = document) => root.querySelector(selector);
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]));
const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
const MONTH_NAMES = window.MONTHS || ["January","February","March","April","May","June","July","August","September","October","November","December"];
const BUCKET_KEY = "world_places_member_bucket_v1";
const hasBackendConfig = Boolean(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey);
let supabase = null;
let activeUser = null;
let activeProfile = null;

function showStatus(el, message, isError = false) {
  if (!el) return;
  el.textContent = message;
  el.classList.toggle("is-error", isError);
}
function safeArrayParse(key) {
  try { const v = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(v) ? v : []; }
  catch { return []; }
}
function saveBucket(items) {
  try { localStorage.setItem(BUCKET_KEY, JSON.stringify(items)); return true; }
  catch { alert("This browser could not save your list. Check its storage settings."); return false; }
}
function destinationById(id) { return DESTINATIONS.find((d) => d.id === id); }
function imgFor(d) { return d.thumb || d.image || d.fallbackImg || "./favicon.png"; }
function styleMatch(d, style) {
  const types = (d.types || []).map((x) => String(x).toLowerCase());
  if (style === "sea") return types.includes("sahil") || types.includes("ada") ? 5 : 0;
  if (style === "history") return types.includes("tarih") || types.includes("sehir") ? 5 : 0;
  return types.includes("doga") ? 5 : 0;
}
function destinationCostTier(d) {
  const premium = new Set(["maldivler","bora-bora","seyseller","palawan","galapagos","banff","moraine","matterhorn","queenstown","geiranger","serengeti","zanzibar","dubai","san-francisco","new-york","sidney"]);
  const value = new Set(["gaziantep","konya","sanliurfa","mardin","kahire","marakes","havana","prag","bangkok","meksika","tac-mahal"]);
  if (premium.has(d.id)) return 3;
  if (value.has(d.id)) return 1;
  if (d.region === "turkiye" || d.region === "ortadogu") return 1;
  if (d.region === "asya" || d.region === "afrika") return 2;
  if (d.region === "avrupa" || d.region === "amerika" || d.region === "okyanusya") return 2;
  return 2;
}
function getBudgetStarter(d) {
  const tier = destinationCostTier(d);
  let flight = d.region === "turkiye" ? 130 : d.region === "avrupa" ? 420 : d.region === "asya" ? 560 : d.region === "afrika" ? 650 : d.region === "amerika" ? 760 : d.region === "okyanusya" ? 980 : 500;
  flight += tier === 3 ? 180 : tier === 1 ? -50 : 0;
  const hotel = tier === 1 ? 55 : tier === 2 ? 115 : 260;
  const food = tier === 1 ? 22 : tier === 2 ? 38 : 68;
  const transport = tier === 1 ? 10 : tier === 2 ? 20 : 32;
  const activities = tier === 1 ? 14 : tier === 2 ? 30 : 55;
  return { flight: Math.max(80, flight), hotel, food, transport, activities };
}

// Populate all destination selectors from the site's existing content database.
function populateDestinationSelect(select, placeholder) {
  if (!select) return;
  const sorted = [...DESTINATIONS].sort((a,b) => a.name.localeCompare(b.name));
  select.innerHTML = (placeholder ? `<option value="">${escapeHTML(placeholder)}</option>` : "") + sorted.map((d) => `<option value="${escapeHTML(d.id)}">${escapeHTML(d.name)} — ${escapeHTML(d.place)}</option>`).join("");
}
function setupPlannerSelects() {
  const month = $("#routeMonth");
  if (month) month.innerHTML = MONTH_NAMES.map((m,i) => `<option value="${i}" ${i === new Date().getMonth() ? "selected" : ""}>${escapeHTML(m)}</option>`).join("");
  populateDestinationSelect($("#budgetDestination"));
  populateDestinationSelect($("#bucketDestination"), "Choose a place to save…");
  const bf = $("#budgetForm");
  if (bf) {
    const onDestination = () => {
      const d = destinationById(bf.destination.value);
      if (!d) return;
      const vals = getBudgetStarter(d);
      for (const [key,val] of Object.entries(vals)) bf.elements[key].value = val;
    };
    bf.destination.addEventListener("change", onDestination);
    if (DESTINATIONS.length) { bf.destination.value = DESTINATIONS[0].id; onDestination(); }
  }
}

// Three-destination quiz: uses destination types and the site's seasonal month data.
$("#routeForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const budget = form.budget.value;
  const month = Number(form.month.value);
  const style = form.style.value;
  const scored = DESTINATIONS.map((d) => {
    const tier = destinationCostTier(d);
    let score = styleMatch(d, style);
    const bestMonths = Array.isArray(d.best) ? d.best.map(Number) : [];
    if (bestMonths.includes(month + 1)) score += 3;
    else score += 0.4;
    if (budget === "value") score += tier === 1 ? 4 : tier === 2 ? 1 : -3;
    if (budget === "mid") score += tier === 2 ? 4 : tier === 1 ? 2 : 0;
    if (budget === "premium") score += tier === 3 ? 4 : tier === 2 ? 2 : 0;
    return { d, score, tier };
  }).sort((a,b) => b.score - a.score || a.d.name.localeCompare(b.d.name)).slice(0,3);
  const mount = $("#routeResults");
  mount.innerHTML = `<div class="member-match-grid">${scored.map(({d,score,tier},i) => `
    <article class="member-match-card"><a href="./${encodeURIComponent(d.id)}.html"><img src="${escapeHTML(imgFor(d))}" alt="${escapeHTML(d.name)}" loading="lazy" onerror="this.onerror=null;this.src='./favicon.png'"></a>
    <div class="member-match-copy"><span class="member-rank">${i+1}. MATCH</span><h3><a href="./${encodeURIComponent(d.id)}.html">${escapeHTML(d.name)}</a></h3><p class="member-small">${escapeHTML(d.place)}</p><p>${escapeHTML(d.summary || "Explore the destination guide for local context and planning information.")}</p><p class="member-small"><b>Best season:</b> ${escapeHTML(d.bestText || "Check local seasonal conditions")} · <b>Planning cost:</b> ${tier === 1 ? "Value" : tier === 2 ? "Moderate" : "Premium"}</p>
    <div class="member-inline-actions"><a class="btn btn-ghost btn-small" href="./${encodeURIComponent(d.id)}.html">Read guide</a><button class="btn btn-primary btn-small" type="button" data-save-dest="${escapeHTML(d.id)}">Save place</button></div></div></article>`).join("")}</div>`;
});

// Cost calculator. User-editable starter estimates are deliberately labelled as illustrative.
$("#budgetForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const f = event.currentTarget;
  const d = destinationById(f.destination.value);
  if (!d) return;
  const people = Math.max(1, Math.min(12, Number(f.people.value) || 1));
  const nights = Math.max(1, Math.min(60, Number(f.nights.value) || 1));
  const flight = Math.max(0, Number(f.flight.value) || 0);
  const hotel = Math.max(0, Number(f.hotel.value) || 0);
  const food = Math.max(0, Number(f.food.value) || 0);
  const transport = Math.max(0, Number(f.transport.value) || 0);
  const activities = Math.max(0, Number(f.activities.value) || 0);
  const rooms = Math.ceil(people / 2);
  const flightTotal = flight * people;
  const hotelTotal = hotel * rooms * nights;
  const dailyTotal = (food + transport + activities) * people * nights;
  const grand = flightTotal + hotelTotal + dailyTotal;
  $("#budgetResult").innerHTML = `<div class="member-total"><span>Estimated trip total for ${people} traveler${people>1?"s":""}</span><strong>${money(grand)}</strong><small>${escapeHTML(d.name)} · ${nights} nights · ${rooms} room${rooms>1?"s":""}</small></div>
  <div class="member-cost-breakdown"><div><span>Return flights</span><b>${money(flightTotal)}</b></div><div><span>Accommodation</span><b>${money(hotelTotal)}</b></div><div><span>Food</span><b>${money(food*people*nights)}</b></div><div><span>Local transport</span><b>${money(transport*people*nights)}</b></div><div><span>Activities</span><b>${money(activities*people*nights)}</b></div></div>
  <p class="member-small">Approximate average: ${money(grand/people)} per traveler. This excludes insurance, visas, shopping, emergencies and costs not entered above.</p>`;
});


async function syncBucketAfterLogin() {
  const status = $("#bucketSyncStatus");
  if (!activeUser || !supabase) {
    if (status) status.textContent = "Guest list is saved on this device. Sign in to sync it across devices.";
    return;
  }
  showStatus(status, "Syncing your saved places…");
  const { data: cloudItems, error } = await supabase.from("member_saved_places")
    .select("destination_id, visited, saved_at")
    .eq("user_id", activeUser.id);
  if (error) {
    showStatus(status, `Cloud list could not be loaded: ${error.message}. Your device copy is still available.`, true);
    return;
  }
  const localItems = safeArrayParse(BUCKET_KEY);
  const merged = new Map((cloudItems || []).map((x) => [x.destination_id, {
    id: x.destination_id, visited: Boolean(x.visited), savedAt: x.saved_at
  }]));
  for (const item of localItems) merged.set(item.id, item);
  const items = [...merged.values()].filter((x) => destinationById(x.id));
  saveBucket(items);
  if (items.length) {
    const rows = items.map((x) => ({
      user_id: activeUser.id, destination_id: x.id,
      visited: Boolean(x.visited), saved_at: x.savedAt || new Date().toISOString(),
      updated_at: new Date().toISOString()
    }));
    const result = await supabase.from("member_saved_places").upsert(rows, { onConflict: "user_id,destination_id" });
    if (result.error) {
      showStatus(status, `Your device list is ready, but cloud sync failed: ${result.error.message}`, true);
      renderBucket();
      return;
    }
  }
  if (status) status.textContent = "Synced to your Google-linked member account. Your list is available when you sign in on another device.";
  renderBucket();
}
async function saveBucketItemToCloud(item) {
  if (!activeUser || !supabase) return;
  const { error } = await supabase.from("member_saved_places").upsert({
    user_id: activeUser.id, destination_id: item.id,
    visited: Boolean(item.visited), saved_at: item.savedAt || new Date().toISOString(),
    updated_at: new Date().toISOString()
  }, { onConflict: "user_id,destination_id" });
  if (error) showStatus($("#bucketSyncStatus"), `Saved on this device; cloud sync failed: ${error.message}`, true);
  else if ($("#bucketSyncStatus")) $("#bucketSyncStatus").textContent = "Your travel list is synced to your account.";
}
async function removeBucketItemFromCloud(id) {
  if (!activeUser || !supabase) return;
  const { error } = await supabase.from("member_saved_places").delete()
    .eq("user_id", activeUser.id).eq("destination_id", id);
  if (error) showStatus($("#bucketSyncStatus"), `Removed on this device; cloud update failed: ${error.message}`, true);
}

// Personal travel list: local for guests, privately cloud-synced for signed-in members.

function renderBucket() {
  const items = safeArrayParse(BUCKET_KEY);
  const box = $("#bucketItems");
  $("#bucketCount").textContent = `${items.length} saved`;
  if (!items.length) { box.innerHTML = '<p class="member-empty">Your travel list is empty. Add a destination to get started.</p>'; return; }
  box.innerHTML = items.map((item) => {
    const d = destinationById(item.id);
    if (!d) return "";
    return `<article class="member-bucket-item"><img src="${escapeHTML(imgFor(d))}" alt="${escapeHTML(d.name)}" loading="lazy" onerror="this.onerror=null;this.src='./favicon.png'"><div class="member-bucket-info"><h3><a href="./${encodeURIComponent(d.id)}.html">${escapeHTML(d.name)}</a></h3><p>${escapeHTML(d.place)}</p><span class="member-state-pill ${item.visited ? "is-visited" : ""}">${item.visited ? "Visited" : "On my wish list"}</span></div><div class="member-bucket-actions"><button type="button" class="btn btn-ghost btn-small" data-toggle-visited="${escapeHTML(d.id)}">${item.visited ? "Move to wish list" : "Mark visited"}</button><button type="button" class="btn btn-ghost btn-small" data-remove-bucket="${escapeHTML(d.id)}" aria-label="Remove ${escapeHTML(d.name)}"><i class="fa-regular fa-trash-can"></i></button></div></article>`;
  }).join("");
}
$("#bucketForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = $("#bucketDestination").value;
  if (!id) return;
  const items = safeArrayParse(BUCKET_KEY);
  if (items.some((x) => x.id === id)) { alert("This destination is already in your list."); return; }
  const item = { id, visited: false, savedAt: new Date().toISOString() };
  items.push(item);
  if (saveBucket(items)) { renderBucket(); void saveBucketItemToCloud(item); }
});
$("#bucketItems")?.addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-toggle-visited]");
  const remove = event.target.closest("[data-remove-bucket]");
  if (toggle) {
    const id = toggle.dataset.toggleVisited;
    const items = safeArrayParse(BUCKET_KEY).map((x) => x.id === id ? { ...x, visited: !x.visited } : x);
    const changed = items.find((x) => x.id === id);
    if (saveBucket(items)) { renderBucket(); void saveBucketItemToCloud(changed); }
  } else if (remove) {
    const id = remove.dataset.removeBucket;
    if (saveBucket(safeArrayParse(BUCKET_KEY).filter((x) => x.id !== id))) {
      renderBucket(); void removeBucketItemFromCloud(id);
    }
  }
});
document.addEventListener("click", (event) => {
  const save = event.target.closest("[data-save-dest]");
  if (!save) return;
  const id = save.dataset.saveDest;
  const items = safeArrayParse(BUCKET_KEY);
  if (items.some((x) => x.id === id)) { save.textContent = "Already saved"; return; }
  const item = { id, visited: false, savedAt: new Date().toISOString() };
  items.push(item);
  if (saveBucket(items)) { renderBucket(); save.textContent = "Saved"; void saveBucketItemToCloud(item); }
});
renderBucket();

async function initBackend() {
  const setupNote = $("#authSetupNote");
  if (!hasBackendConfig) {
    const account = $("#account");
    if (account) account.hidden = true;
    if (setupNote) setupNote.hidden = true;
    $("#googleSignIn").disabled = true;
    $("#accountStatus").textContent = "Membership setup required";
    $("#updatesFeed").innerHTML = '<p class="member-empty">The live editorial feed will appear here after the member database is connected. No made-up headlines are shown.</p>';
    return;
  }
  try {
    const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
    supabase = createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    $("#googleSignIn").disabled = false;
    $("#googleSignIn").addEventListener("click", async () => {
      const redirectTo = `${location.origin}${location.pathname}`;
      const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
      if (error) alert(`Google sign-in could not start: ${error.message}`);
    });
    $("#signOut").addEventListener("click", async () => { await supabase.auth.signOut(); location.reload(); });
    supabase.auth.onAuthStateChange((_event, session) => { void renderAuth(session?.user || null); });
    const { data: { user } } = await supabase.auth.getUser();
    await renderAuth(user || null);
    await loadUpdates();
  } catch (error) {
    setupNote.hidden = false;
    setupNote.textContent = `The membership connection could not load. Check the configuration and browser network access. (${error.message})`;
    $("#accountStatus").textContent = "Connection unavailable";
  }
}

async function renderAuth(user) {
  activeUser = user;
  const out = $("#signedOutPanel"), inside = $("#signedInPanel");
  out.hidden = Boolean(user); inside.hidden = !user;
  if (!user) {
    $("#accountStatus").textContent = "Browsing as a guest";
    $("#editorPanel").hidden = true;
    return;
  }
  const name = user.user_metadata?.full_name || user.user_metadata?.name || user.email || "Traveler";
  $("#memberName").textContent = name;
  $("#memberEmail").textContent = user.email || "";
  $("#memberAvatar").textContent = name.trim().charAt(0).toUpperCase();
  $("#accountStatus").textContent = "Signed in";
  const { data: profile } = await supabase.from("member_profiles").select("*").eq("user_id", user.id).maybeSingle();
  activeProfile = profile || {};
  document.querySelectorAll("[data-pref]").forEach((input) => { input.checked = Boolean(activeProfile[input.dataset.pref]); });
  const isAdmin = (user.email || "").toLowerCase() === String(CONFIG.adminEmail || "").toLowerCase();
  $("#editorPanel").hidden = !isAdmin;
  const { data: subData } = await supabase.from("push_subscriptions").select("endpoint").eq("user_id", user.id).limit(1);
  $("#pushStatus").textContent = subData?.length ? "A browser notification subscription is saved for this device. You can manage the notification choices above." : "Browser notifications require HTTPS and your permission. On some phones, the site may need to be added to the home screen first.";
  await syncBucketAfterLogin();
  await loadUpdates();
}

$("#savePreferences")?.addEventListener("click", async () => {
  if (!activeUser || !supabase) return;
  const prefs = Object.fromEntries([...document.querySelectorAll("[data-pref]")].map((el) => [el.dataset.pref, el.checked]));
  const { error } = await supabase.from("member_profiles").upsert({ user_id: activeUser.id, email: activeUser.email, display_name: activeUser.user_metadata?.full_name || activeUser.user_metadata?.name || "Traveler", ...prefs, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
  showStatus($("#pushStatus"), error ? `Could not save preferences: ${error.message}` : "Your notification preferences have been saved.", Boolean(error));
});

function base64UrlToBytes(base64Url) {
  const padding = "=".repeat((4 - base64Url.length % 4) % 4);
  const base64 = (base64Url + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}
$("#enablePush")?.addEventListener("click", async () => {
  const status = $("#pushStatus");
  if (!activeUser || !supabase) return showStatus(status, "Sign in first to save a notification subscription.", true);
  if (!CONFIG.vapidPublicKey) return showStatus(status, "The site owner must add the public VAPID key in app-config.js and the matching private key in Supabase secrets.", true);
  if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return showStatus(status, "This browser does not support web push notifications.", true);
  if (!window.isSecureContext) return showStatus(status, "Browser notifications require a secure HTTPS website (localhost is allowed for testing).", true);
  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") return showStatus(status, "Notifications were not allowed. You can change this in your browser settings.", true);
    const registration = await navigator.serviceWorker.register("./service-worker.js", { scope: "./" });
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) subscription = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64UrlToBytes(CONFIG.vapidPublicKey) });
    const json = subscription.toJSON();
    const { error } = await supabase.from("push_subscriptions").upsert({ user_id: activeUser.id, endpoint: json.endpoint, p256dh: json.keys?.p256dh, auth: json.keys?.auth }, { onConflict: "endpoint" });
    if (error) throw error;
    showStatus(status, "Browser notifications are enabled for this device. Select the culture/news options and save your preferences.");
  } catch (error) { showStatus(status, `Could not enable notifications: ${error.message}`, true); }
});

$("#disablePush")?.addEventListener("click", async () => {
  const status = $("#pushStatus");
  if (!activeUser || !supabase) return showStatus(status, "Sign in first to manage this device's notification subscription.", true);
  try {
    const registration = await navigator.serviceWorker.getRegistration("./");
    const subscription = await registration?.pushManager.getSubscription();
    if (subscription) {
      await supabase.from("push_subscriptions").delete().eq("user_id", activeUser.id).eq("endpoint", subscription.endpoint);
      await subscription.unsubscribe();
    }
    showStatus(status, "Browser notifications have been disabled for this device. You can enable them again at any time.");
  } catch (error) { showStatus(status, `Could not disable notifications: ${error.message}`, true); }
});

$("#questionForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = $("#questionStatus");
  if (!activeUser || !supabase) return showStatus(status, "Please sign in with Google before sending a question.", true);
  const form = event.currentTarget;
  const payload = { topic: form.topic.value, message: form.message.value.trim() };
  if (payload.message.length < 10) return showStatus(status, "Please add a little more detail to your message.", true);
  const button = form.querySelector("button[type=submit]"); button.disabled = true;
  try {
    const { data, error } = await supabase.functions.invoke("send-question", { body: payload });
    if (error) throw error;
    form.reset();
    showStatus(status, data?.email_sent ? "Your question was sent to the site editor." : "Your question was safely saved. Email forwarding still needs the mail-service setup by the site owner.");
  } catch (error) { showStatus(status, `Your question could not be sent: ${error.message}`, true); }
  finally { button.disabled = false; }
});

async function loadUpdates() {
  const feed = $("#updatesFeed");
  if (!supabase) return;
  const { data, error } = await supabase.from("site_updates").select("id,category,title,summary,body,source_url,published_at").order("published_at", { ascending: false }).limit(12);
  if (error) { feed.innerHTML = `<p class="member-empty">The update feed is temporarily unavailable. ${escapeHTML(error.message)}</p>`; return; }
  if (!data?.length) { feed.innerHTML = '<p class="member-empty">No member updates have been published yet. Check back for sourced culture stories and destination news.</p>'; return; }
  feed.innerHTML = data.map((u) => `<article class="member-update"><div class="member-update-meta"><span>${u.category === "culture" ? "Culture & traditions" : "Travel news"}</span><time>${new Date(u.published_at).toLocaleDateString()}</time></div><h3>${escapeHTML(u.title)}</h3><p>${escapeHTML(u.summary)}</p><details><summary>Read the update</summary><p>${escapeHTML(u.body).replace(/\n/g,"<br>")}</p></details><a href="${escapeHTML(u.source_url)}" target="_blank" rel="noopener noreferrer">Open the source <i class="fa-solid fa-arrow-up-right-from-square"></i></a></article>`).join("");
}

$("#publishForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!activeUser || !supabase) return;
  const form = event.currentTarget;
  const status = $("#publishStatus");
  const button = form.querySelector("button[type=submit]"); button.disabled = true;
  const payload = Object.fromEntries(new FormData(form).entries());
  try {
    const { data, error } = await supabase.functions.invoke("publish-update", { body: payload });
    if (error) throw error;
    form.reset();
    showStatus(status, `Published. Email sent: ${data?.emails_sent ?? 0}; browser notifications attempted: ${data?.push_sent ?? 0}.`);
    await loadUpdates();
  } catch (error) { showStatus(status, `Could not publish: ${error.message}`, true); }
  finally { button.disabled = false; }
});

// Link to the member area works even if membership backend is not yet configured.
initBackend();
