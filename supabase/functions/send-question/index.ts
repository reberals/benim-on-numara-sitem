import { corsHeaders, json, requireUser, createAdminClient, clean, htmlEscape, sendResendEmail } from "../_shared/common.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const user = await requireUser(req);
    const body = await req.json();
    const topic = clean(body.topic, 80);
    const message = clean(body.message, 5000);
    if (topic.length < 3 || message.length < 10) return json({ error: "Please provide a subject and a more detailed message." }, 400);
    const admin = createAdminClient();
    const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const { count } = await admin.from("member_questions").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", since);
    if ((count || 0) >= 5) return json({ error: "You have reached the hourly message limit. Please try again later." }, 429);
    const email = user.email || "not available";
    const { data: row, error } = await admin.from("member_questions").insert({ user_id: user.id, email, topic, message }).select("id,created_at").single();
    if (error) throw error;
    const inbox = Deno.env.get("ADMIN_EMAIL") || "rybarmhmd24@gmail.com";
    const html = `<h2>New member question</h2><p><b>From:</b> ${htmlEscape(email)}</p><p><b>Topic:</b> ${htmlEscape(topic)}</p><p><b>Question:</b></p><div style="white-space:pre-wrap">${htmlEscape(message)}</div><hr><p>Message reference: ${htmlEscape(row.id)}</p>`;
    const mail = await sendResendEmail(inbox, `Website question: ${topic}`, html, user.email || undefined);
    return json({ ok: true, question_id: row.id, email_sent: mail.sent, email_reason: mail.sent ? undefined : mail.reason });
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Unexpected error" }, 400);
  }
});
