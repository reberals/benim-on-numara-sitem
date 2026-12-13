# Membership, Google sign-in, email questions and browser notifications

This upgrade keeps the site static on its existing host and uses Supabase Edge Functions for trusted server operations. Deploy it to the real HTTPS domain before testing Google sign-in or push notifications; opening pages from a local `file:///` path does not support OAuth callbacks or service workers. The route quiz, budget calculator and personal bucket list work in the browser immediately. Google authentication, saved member preferences, question forwarding and live notifications become active after the setup below.

## What is included

- Optional Google sign-in via Supabase Auth. No Google password is collected by this website.
- A private member profile and separate opt-ins for culture and travel-news emails/browser notifications.
- A member question form. Authenticated questions are saved in the database and forwarded to **rybarmhmd24@gmail.com** using Resend.
- A public editorial update feed and a server-protected editor form. The site editor publishes a sourced culture/news item; it is sent only to members who opted in to that category.
- Browser Web Push with a service worker and VAPID keys. HTTPS and explicit browser permission are required.
- “Find my route” quiz (budget + month + interest), editable USD trip budget estimate, and “My Travel List”, which saves locally for guests and syncs privately to the signed-in member's account after the second migration is applied.

## 1. Create a Supabase project and apply the database schema

1. Create a project in Supabase and keep the project URL and public anon/publishable key available.
2. Open the Supabase SQL Editor.
3. Run `supabase/migrations/202612120001_member_system.sql`.
4. Run `supabase/migrations/202612120002_member_saved_places.sql` to create the private cloud-synced travel list.
5. In Authentication settings, enable Google as a provider. The database trigger creates a member profile when a Google account first signs in.
6. In Authentication → URL Configuration, set the Site URL to `https://riberseyahaticin.com` and add these Redirect URLs:
   - `https://riberseyahaticin.com/member.html`
   - `https://www.riberseyahaticin.com/member.html` if the www hostname is used
   - Your local development URL, for example `http://localhost:8000/member.html`
   Add any deployment preview URL you genuinely use. Do not add wildcard URLs unless needed.

## 2. Configure Google OAuth

1. In Google Cloud Console, create/select a project and configure the OAuth consent screen for the website.
2. Create an OAuth Client ID of type **Web application**.
3. Add the Supabase callback URL shown in the Supabase Google provider settings as an Authorized redirect URI. It normally has this form: `https://YOUR-PROJECT-REF.supabase.co/auth/v1/callback`.
4. Copy the Google Client ID and Client Secret into Supabase → Authentication → Providers → Google.
5. Save and test sign-in using the deployed HTTPS domain. Google OAuth must use the callback displayed in your Supabase dashboard; do not substitute the member page URL for the provider callback.

## 3. Add the browser-safe Supabase settings

Edit `app-config.js`:

```js
window.WORLD_APP_CONFIG = {
  supabaseUrl: "https://YOUR-PROJECT-REF.supabase.co",
  supabaseAnonKey: "YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY",
  vapidPublicKey: "YOUR_WEB_PUSH_PUBLIC_KEY",
  siteUrl: "https://riberseyahaticin.com",
  adminEmail: "rybarmhmd24@gmail.com"
};
```

The anon/publishable key is designed for browser use when Row Level Security is enabled. **Never paste a Supabase service-role/secret key, Google Client Secret, Resend API key or VAPID private key into `app-config.js`, HTML or JavaScript served to visitors.**

## 4. Set up the email sender

The question form forwards to `rybarmhmd24@gmail.com`. The sending service is Resend; it sends from a domain you verify, while replies go to the signed-in member's email.

1. Create a Resend account and verify a sender domain that you control.
2. Create an API key.
3. Choose a sender such as `World Places <updates@your-verified-domain.com>` using the verified domain. Do not use a Gmail password or Google App Password in the website.
4. If you do not have a domain for sending yet, finish domain verification before telling visitors email forwarding is live.

## 5. Generate browser push keys

Run this on your own computer from the extracted site folder:

```bash
deno run -A scripts/generate-vapid-keys.ts
```

The command prints a public browser key and a private JSON JWK. Put only the **public** key in `app-config.js` as `vapidPublicKey`. Store the private JSON JWK only as the Supabase secret `VAPID_PRIVATE_KEY`. The Edge Function uses the Deno/WebCrypto-compatible `@daaku/webpush` package.

## 6. Deploy the Edge Functions and secrets

Install the Supabase CLI, log in, link the project and set the production secrets. Use the real values from your accounts:

```bash
supabase login
supabase link --project-ref YOUR-PROJECT-REF
supabase secrets set ADMIN_EMAIL=rybarmhmd24@gmail.com
supabase secrets set RESEND_API_KEY=re_XXXXXXXXXXXXXXXX
supabase secrets set MAIL_FROM='World Places <updates@your-verified-domain.com>'
supabase secrets set SITE_URL=https://riberseyahaticin.com
supabase secrets set VAPID_PUBLIC_KEY=YOUR_PUBLIC_KEY
supabase secrets set VAPID_PRIVATE_KEY='YOUR_PRIVATE_JSON_JWK'
supabase secrets set VAPID_CONTACT=mailto:rybarmhmd24@gmail.com
supabase functions deploy send-question
supabase functions deploy publish-update
```

Supabase automatically provides its project URL and server-side keys to deployed Edge Functions. Keep the functions' server secret only on Supabase; the SQL policies intentionally do not let browsers insert questions or publish updates.

## 7. Test before announcing membership

1. Deploy the website to the HTTPS domain.
2. Sign in with a test Google account. Check that a row appears in `member_profiles`.
3. Send a test question from My Travel Space. Confirm it appears in `member_questions` and reaches `rybarmhmd24@gmail.com`.
4. Enable one email preference and one push preference using a test account. Browser notifications need permission and an HTTPS origin. Some mobile browsers require the website to be installed to the home screen.
5. Sign in with the administrator Google account (`rybarmhmd24@gmail.com`) and publish a test item with a real source URL. Confirm only opted-in users receive it.
6. Test sign-out, mobile layout, route quiz, calculator and bucket list in a second browser.

## Important behaviour and privacy notes

- No email or push updates are sent until the visitor actively opts in. Preferences are separate for culture and travel news.
- The editor must add a real source URL and review the content before publishing. This system does not invent or automatically verify news stories.
- The bucket list is stored in localStorage on the visitor's device and is not cloud-synced. Clearing browser data may erase it.
- Browser push requires HTTPS, a supported browser and user permission. Delivery depends on the browser/device push service; it cannot be guaranteed.
- The question endpoint enforces sign-in and a basic hourly submission limit. Further abuse protection (CAPTCHA, moderation and monitoring) should be added if spam appears.
- Update the Privacy Policy and Terms if you change data retention, notification frequency, providers or account deletion handling. Provide a working process for account/data deletion before public launch.
