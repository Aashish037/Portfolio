# Deployment

The site is one static Next.js page with no backend and no environment variables.

1. Push to GitHub. Vercel builds and deploys the connected branch.
2. To check locally first, run `bun install`, `bun run build` and `bun run start`.

- Copy, projects, skills and links: `lib/content.ts`
- Resume: replace `public/resume.pdf`, keeping the same file name
- The `NEXT_PUBLIC_EMAILJS_*` variables from the previous site are no longer used
