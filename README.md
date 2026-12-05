# C & E Law LLP Advocates — Public Website (`celawllp.com`)

Server-rendered public website for **C & E Law LLP Advocates** (Diani Beach, Kwale County, Kenya), powered by TanStack Start, React 19, Tailwind CSS v4, and Vercel.

## Architecture.
- **Zero-auth public site**: Staff login in the footer links directly to `https://app.celawllp.com/auth` (protected by Cloudflare Turnstile and `@celawllp.com`-only Supabase Auth).
- **Live CMS content**: `/attorneys` and `/blog` read published entries from the shared Supabase backend managed inside `celawllp-management`.
- **Hardened consultation intake**: `/contact` posts to the shared `submit-consultation` Supabase Edge Function with Cloudflare Turnstile verification and automatic Resend email notifications.

## Local Development
```bash
cp .env.example .env
pnpm install
pnpm dev
```

## Quality Checks
```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```
