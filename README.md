# Cyrune Website

Official website for **Cyrune** — a team of five AI assistants (Cookies: Nila, Ori, Milo, Luma, and Tavi) that reply to customer enquiries in about a minute, book appointments, and follow up while the owner stays in control from their phone.

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite + React Router + Tailwind CSS + Framer Motion
- **Backend API:** Node.js + Express (`server/index.ts`) handling `/api/contact`, rate limiting, Turnstile verification, security headers, Supabase persistence, and Telegram lead alerts
- **Database:** Supabase (Docker / Self-hosted or Cloud) via `website_leads` table

## Pages Implemented

- `/` — Home (Hero with Nila 9:47 pm phone mockup, HBR 7× problem stat, Meet the Cookies, Animated How it works flow, Interactive Owner Control, Industries, Founding Customers, Final CTA)
- `/how-it-works` — Full message journey, Telegram approval loop, FAQ
- `/cookies` — Dedicated sections & conversation previews for Nila, Ori, Milo, Luma, and Tavi
- `/industries` — Clinics, Salons, Coaching institutes, Real estate, Travel, Showrooms, Home services
- `/pricing` — Plan explanation (no prices/numbers), founding customer free setup, quote CTA
- `/about` — Mission and founders (John Kothapalli, Prudvini Naidu)
- `/book-demo` — 30-min IST demo booking (or Cal.com / Google Calendar embed via `VITE_CAL_EMBED_URL`) + backup contact form with Turnstile
- `/privacy`, `/terms` — Placeholder legal pages aligned with India's DPDP Act (pending final copy)
- `*` — 404 page

## Connecting to Your Supabase Docker Container

1. **Apply the SQL migration** to your Supabase Docker Postgres instance:
   Run `supabase/migrations/001_website_leads.sql` in Supabase Studio SQL Editor or via `psql`:
   ```bash
   psql "<your-supabase-postgres-connection-string>" -f supabase/migrations/001_website_leads.sql
   ```
2. **Create `.env`** from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Set:
   - `SUPABASE_URL` — your Supabase Docker Kong/API URL (e.g. `http://localhost:8000` locally or `http://host.docker.internal:8000` / `http://supabase-kong:8000` from Docker)
   - `SUPABASE_SERVICE_KEY` — your Supabase `service_role` key (server-only, never exposed in browser bundle)
   - `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` — for instant lead alerts to the Cyrune team Telegram group
   - `VITE_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` — optional Cloudflare Turnstile keys
   - `VITE_CAL_EMBED_URL` — optional Cal.com or Google Calendar appointment schedule URL

3. **Run in development**:
   ```bash
   npm run dev
   ```
   - Web app: `http://localhost:5173`
   - API server: `http://localhost:8787`

4. **Run in production / Docker**:
   ```bash
   docker compose up --build -d
   ```
