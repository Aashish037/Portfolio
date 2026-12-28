# Setup and deployment

The website is one static Next.js page. Its content is edited at `/admin` and saved in a Neon database; thumbnails and the resume are kept in Vercel Blob. Visitors get a saved copy of the page, which is rebuilt when something is saved.

## First-time setup

1. In the Vercel project, open **Storage** and connect a Neon database and a **public** Blob store. This adds `DATABASE_URL` and `BLOB_READ_WRITE_TOKEN`.
2. On GitHub, open **Settings > Developer settings > OAuth Apps** and create two apps. GitHub allows one callback address per app.

   | App | Homepage URL | Authorization callback URL |
   |---|---|---|
   | Local | `http://localhost:3000` | `http://localhost:3000/api/auth/callback/github` |
   | Live | `https://asishsingh.vercel.app` | `https://asishsingh.vercel.app/api/auth/callback/github` |

3. In Vercel, under **Settings > Environment Variables**, add `GITHUB_ID`, `GITHUB_SECRET` and `NEXTAUTH_SECRET`. Use the Local app's values for **Development** and the Live app's values for **Production**. `NEXTAUTH_SECRET` is any long random text, different in each.
4. Run `npx vercel link`, then `npx vercel env pull .env.local`.
5. Run `npm run dev`, open `http://localhost:3000/admin`, sign in, and press **Copy my content** once.

Deploy again after adding or changing variables in Vercel.

## Good to know

- Only the GitHub account whose ID is in `lib/auth.ts` can sign in.
- If local and live use the same database, a change saved locally reaches the live site within about an hour. A change saved in the live admin shows straight away.
- `lib/default-content.ts` is only the starting content. After setup, edit in `/admin`.
- To add a field, change `lib/schema.ts` and `lib/admin-fields.ts`, then show it in the matching component.
- The `NEXT_PUBLIC_EMAILJS_*` variables from the previous site are no longer used.
