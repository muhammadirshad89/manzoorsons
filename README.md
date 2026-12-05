# Manzoor Sons website — Phase 1 + Phase 2

## Status
Phase 2 code has NOT been through `next build`, ESLint, a full type check or a real Prisma connection where it was written (no package access). Run those before deploying.

## Admin setup
1. Back up the database, then run `npx prisma migrate status` and `npm run db:migrate`. Migration `0002_admin_gallery` only adds tables and the 19 gallery rows. Never use `migrate reset` or `db push` on production.
   If status lists `0001_init` as pending but the inquiry tables already exist, first run `npx prisma migrate resolve --applied 0001_init`.
2. Set `HASH_SECRET` (32+ random characters).
3. Run `npm run admin:create` with `.env` pointing at the target database. Running it again for the same email resets that password.
4. Sign in at `/admin/login`.
5. Optional uploads: set the three `CLOUDINARY_*` variables and redeploy.

Pending on the dashboard means Contacted, Under Discussion or Quotation Sent. Every new admin page, server action and route must call `requireAdmin()` / `getAdmin()` itself.

## Local setup (Node 20.9+, PostgreSQL)
    npm install            # creates package-lock.json: commit it
    cp .env.example .env   # fill in the values
    npx prisma validate
    npm run db:migrate
    npx prisma generate
    npm run typecheck && npm run lint && npm test
    npm run build && npm start
    npm run dev            # for development

Check the hand-written migration against the schema:

    npx prisma migrate diff --from-url "$DIRECT_URL" --to-schema-datamodel prisma/schema.prisma --script

An empty migration means they match.

## Vercel
1. Push to your GitHub repository and import it in Vercel.
2. Create a hosted PostgreSQL database (Neon, Supabase or Vercel Marketplace).
3. Set the variables from `.env.example` in Vercel project settings.
4. Run `npm run db:migrate` against production before the first deploy.
5. Add your domain, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

Never commit `.env`. Turn on your database provider's automatic backups.

## Structure
`src/app` pages and server action · `src/components` UI · `src/content` business text and portfolio · `src/lib` database, validation, SEO · `prisma` schema and migrations.

## Remaining
- Not yet built: visitor reference-image upload on the quote form, new-inquiry notification.
- Phase 3: services, portfolio, testimonials and content management; gallery categories and projects management.
- Phase 4: blog, SEO management, ad placements, further structured data.
- Phase 5: CSP, stronger rate limiting, end-to-end and authorization tests, device and performance testing.
- Phase 6: final ZIP and documentation.

## Owner to confirm before launch
- Is 0308 2821474 on WhatsApp? If so set `NEXT_PUBLIC_BUSINESS_WHATSAPP=923082821474`.
- Permission to publish photos with identifiable people and the University of Karachi convocation setup.
- Photo credit: one Mehndi photo carries an "aliyah ashraf Photography" watermark.
- All service descriptions, and that every photo is Manzoor Sons work.
- Legal pages (draft text, have them reviewed).
