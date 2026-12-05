# Manzoor Sons website — Phase 1

## Status
Written but NOT yet installed, built, type-checked or linted with Next.js/Prisma (no package access where it was written).
Run the commands below before treating it as working.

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
Until the admin panel exists, read inquiries with `npx prisma studio`.

## Structure
`src/app` pages and server action · `src/components` UI · `src/content` business text and portfolio · `src/lib` database, validation, SEO · `prisma` schema and migrations.

## Remaining
- Phase 2: admin login, dashboard, inquiry management, CSV export, reference image upload, new-inquiry notification.
- Phase 3: services, portfolio, gallery, testimonials and content management; image storage; seed script.
- Phase 4: blog, SEO management, ad placements, further structured data.
- Phase 5: CSP, stronger rate limiting, end-to-end and authorization tests, device and performance testing.
- Phase 6: final ZIP and documentation.

## Owner to confirm before launch
- Is 0308 2821474 on WhatsApp? If so set `NEXT_PUBLIC_BUSINESS_WHATSAPP=923082821474`.
- Permission to publish photos with identifiable people and the University of Karachi convocation setup.
- Photo credit: one Mehndi photo carries an "aliyah ashraf Photography" watermark.
- All service descriptions, and that every photo is Manzoor Sons work.
- Legal pages (draft text, have them reviewed).
