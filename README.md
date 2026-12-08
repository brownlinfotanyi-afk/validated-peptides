# Validated Peptides

A GitHub-ready React + TypeScript + Vite starter for the Validated Peptides website.

## Included

- Premium responsive brand website
- Homepage, catalog, product detail, cart, about, quality and contact pages
- Admin sign-in screen
- Supabase client setup
- Supabase schema with Row Level Security
- Secure admin provisioning Edge Function with `email_confirm: true`

## Important status

The catalog contains sample display entries only. Prices, batch IDs, purity claims and test documents are intentionally omitted. Cart and checkout are non-purchasable placeholders until the business has verified product authorization, inventory records, pricing and compliance requirements.

The admin dashboard is a sign-in foundation, not yet a complete live order-management interface. The production order-creation Edge Function and admin CRUD workflows must be implemented and tested before accepting customer orders.

## Run locally

Requirements: Node.js 20+

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your Supabase project URL and anon key to `.env.local`.

## Build

```bash
npm run build
```

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL Editor.
3. Deploy `supabase/functions/provision-admin`.
4. Set Edge Function secrets:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_BOOTSTRAP_SECRET`
5. Invoke the function once from a trusted server/admin environment with the bootstrap secret, the designated admin email and a strong password (14+ characters).
6. Never put the service-role key or bootstrap secret in browser code or GitHub.

The provisioning function creates `chargepointplus@gmail.com` with `email_confirm: true` and adds its auth user ID to `admin_users`.

## GitHub import

Create a new empty GitHub repository, then upload the contents of this folder or push with:

```bash
git init
git add .
git commit -m "Initial Validated Peptides website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Then import the repository into Lovable or connect it to Vercel.

## Before launch

- Verify the legal status of every product and destination market.
- Add only genuine inventory, pricing and laboratory records.
- Implement and test server-side order creation and admin CRUD.
- Add privacy, terms, shipping and refund policies appropriate to the business.
- Configure a real business WhatsApp number.
- Test RLS policies and all privileged operations.
- Configure domain and production environment variables.
