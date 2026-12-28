# Setup and deployment

The website is one static Next.js page. Its content is edited at `/admin` and saved in a Neon database; thumbnails and the resume are kept in Vercel Blob. Visitors get a saved copy of the page, which is rebuilt when something is saved.

## On your computer

1. Fill in the three values in `.env.local`: `DATABASE_URL`, `BLOB_READ_WRITE_TOKEN` and `ADMIN_PASSWORD`.
2. Run `npm run dev` and open `http://localhost:3000/admin`.
3. Sign in with `ADMIN_PASSWORD` and press **Copy my content** once.

## On the live site

1. In the Vercel project, under **Settings > Environment Variables**, make sure the same three names exist for **Production**.
2. Deploy. Deploy again after changing any of them.
3. Open `/admin` on the live address.

## Good to know

- Five wrong passwords block that visitor for 15 minutes. Changing `ADMIN_PASSWORD` signs everyone out.
- If local and live use the same database, a change saved locally reaches the live site within about an hour. A change saved in the live admin shows straight away.
- `lib/default-content.ts` is only the starting content. After setup, edit in `/admin`.
- To add a field, change `lib/schema.ts` and `lib/admin-fields.ts`, then show it in the matching component.
- The `NEXT_PUBLIC_EMAILJS_*` variables from the previous site are no longer used.
