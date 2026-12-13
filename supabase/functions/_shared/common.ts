import { createClient } from "npm:@supabase/supabase-js@2";

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

export function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
}

function publishableKey() {
  const map = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  if (map) { try { return JSON.parse(map).default; } catch {} }
  return Deno.env.get("SUPABASE_ANON_KEY") || "";
}
function secretKey() {
  const map = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (map) { try { return JSON.parse(map).default; } catch {} }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
}

export function createAdminClient() {
  const url = Deno.env.get("SUPABASE_URL")!;
  const key = secretKey();
  if (!url || !key) throw new Error("Supabase server secret is not configured.");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function requireUser(req: Request) {
  const auth = req.headers.get("Authorization") || "";
  if (!auth.startsWith("Bearer ")) throw new Error("Sign-in is required.");
  const key = publishableKey();
  if (!key) throw new Error("Supabase publishable/anon key is not configured for Edge Functions.");
  const client = createClient(Deno.env.get("SUPABASE_URL")!, key, {
    global: { headers: { Authorization: auth } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) throw new Error("Your session could not be verified. Please sign in again.");
  return data.user;
}

export function clean(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

export function htmlEscape(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

export async function sendResendEmail(to: string, subject: string, html: string, replyTo?: string) {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("MAIL_FROM");
  if (!apiKey || !from) return { sent: false, reason: "Resend is not configured" };
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!response.ok) return { sent: false, reason: `Email provider returned ${response.status}: ${(await response.text()).slice(0, 400)}` };
  return { sent: true, data: await response.json() };
}
