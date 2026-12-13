// Run with Deno: deno run -A scripts/generate-vapid-keys.ts
// The output is a public browser key and a private JSON JWK for the server only.
import { generateVapidKey, vapidPublicKey } from "jsr:@daaku/webpush@0.2.0";
const privateKey = await generateVapidKey();
console.log("PUBLIC VAPID KEY (app-config.js):\n" + vapidPublicKey(privateKey));
console.log("PRIVATE VAPID JWK (Supabase secret VAPID_PRIVATE_KEY only):\n" + JSON.stringify(privateKey));
