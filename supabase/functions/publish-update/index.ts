import * as webpush from "jsr:@daaku/webpush@0.2.0";
import { corsHeaders, json, requireUser, createAdminClient, clean, htmlEscape, sendResendEmail } from "../_shared/common.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const user = await requireUser(req);
    const adminEmail = (Deno.env.get("ADMIN_EMAIL") || "").toLowerCase();
    if (!adminEmail || (user.email || "").toLowerCase() !== adminEmail) return json({ error: "Only the configured site editor can publish updates." }, 403);

    const body = await req.json();
    const category = clean(body.category, 20);
    const title = clean(body.title, 120);
    const summary = clean(body.summary, 300);
    const content = clean(body.body, 6000);
    const sourceUrl = clean(body.source_url, 600);
    if (!["culture", "news"].includes(category)) return json({ error: "Choose culture or news." }, 400);
    if (title.length < 5 || summary.length < 15 || content.length < 30) return json({ error: "Title, summary or full text is too short." }, 400);
    let parsedSource: URL;
    try { parsedSource = new URL(sourceUrl); } catch { return json({ error: "Enter a valid source URL." }, 400); }
    if (!['https:', 'http:'].includes(parsedSource.protocol)) return json({ error: "The source URL must use HTTP or HTTPS." }, 400);

    const admin = createAdminClient();
    const { data: update, error: insertError } = await admin.from("site_updates").insert({ category, title, summary, body: content, source_url: sourceUrl, created_by: user.id }).select("id,published_at").single();
    if (insertError) throw insertError;

    const prefField = category === "culture" ? "email_culture" : "email_news";
    const pushField = category === "culture" ? "push_culture" : "push_news";
    const { data: profiles, error: profileError } = await admin.from("member_profiles").select(`user_id,email,${prefField},${pushField}`).or(`${prefField}.eq.true,${pushField}.eq.true`);
    if (profileError) throw profileError;
    const optedEmail = (profiles || []).filter((p) => p[prefField] && p.email).map((p) => p.email);
    const html = `<h2>${htmlEscape(title)}</h2><p>${htmlEscape(summary)}</p><div style="white-space:pre-wrap">${htmlEscape(content)}</div><p><a href="${htmlEscape(sourceUrl)}">Read the source</a></p><p><a href="${htmlEscape(Deno.env.get("SITE_URL") || "https://riberseyahaticin.com")}/member.html#preferences">Manage notification preferences</a></p>`;
    let emailsSent = 0;
    for (let i = 0; i < optedEmail.length; i += 20) {
      const batch = optedEmail.slice(i, i + 20);
      const outcomes = await Promise.allSettled(batch.map((email) => sendResendEmail(email, `${category === "culture" ? "Culture update" : "Travel news"}: ${title}`, html)));
      emailsSent += outcomes.filter((x) => x.status === "fulfilled" && x.value.sent).length;
    }

    let pushSent = 0;
    const vapidPublic = Deno.env.get("VAPID_PUBLIC_KEY");
    const vapidPrivate = Deno.env.get("VAPID_PRIVATE_KEY");
    const contact = Deno.env.get("VAPID_CONTACT") || "mailto:rybarmhmd24@gmail.com";
    if (vapidPublic && vapidPrivate) {
      let vapidJwk: JsonWebKey;
      try { vapidJwk = JSON.parse(vapidPrivate) as JsonWebKey; }
      catch { throw new Error("VAPID_PRIVATE_KEY must be the JSON JWK printed by scripts/generate-vapid-keys.ts."); }
      const optedPushIds = new Set((profiles || []).filter((p) => p[pushField]).map((p) => p.user_id));
      if (optedPushIds.size) {
        const { data: subscriptions, error: subError } = await admin.from("push_subscriptions").select("id,user_id,endpoint,p256dh,auth").in("user_id", [...optedPushIds]);
        if (subError) throw subError;
        for (const sub of subscriptions || []) {
          try {
            await webpush.send({ endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } }, JSON.stringify({ title, body: summary, url: `${Deno.env.get("SITE_URL") || "https://riberseyahaticin.com"}/member.html#updates`, tag: `world-places-${update.id}` }), { vapid: vapidJwk, subscriber: contact, ttl: 3600 });
            pushSent++;
          } catch (err) {
            const status = (err as { statusCode?: number }).statusCode;
            if (status === 404 || status === 410) await admin.from("push_subscriptions").delete().eq("id", sub.id);
          }
        }
      }
    }
    return json({ ok: true, update_id: update.id, emails_sent: emailsSent, push_sent: pushSent, email_recipients: optedEmail.length });
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Unexpected error" }, 400);
  }
});
