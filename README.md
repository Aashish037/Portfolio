# Asish Singh: portfolio and CMS

[![Checks](https://github.com/Aashish037/Portfolio/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/Aashish037/Portfolio/actions/workflows/checks.yml)

My portfolio website, with a private admin panel for editing everything on it.

**Live site: [asishsingh.vercel.app](https://asishsingh.vercel.app)**

![The top of the website, with a diagram of its deployment pipeline](docs/screenshot.png)

## What it does

- Shows my experience, projects, skills, education and resume on one page, in light and dark themes, from small phones to desktop.
- Lets me add, edit, copy, reorder, hide and delete content at `/admin`. Saved changes appear on the site without a new deployment.
- Resizes uploaded project images in the browser, and can show them inside a moving browser window or phone.
- Exports all saved text and settings as a JSON backup.

## Built with

| Part              | Technology                                               |
| ----------------- | -------------------------------------------------------- |
| Website and admin | Next.js 15 (App Router), React 19, TypeScript, plain CSS |
| Content           | Neon Postgres, validated with Zod                        |
| Images and resume | Vercel Blob                                              |
| Checks            | GitHub Actions                                           |
| Hosting           | Vercel                                                   |

## How a change goes live

1. A push starts [GitHub Actions](.github/workflows/checks.yml), which runs lint, type checks and a production build in parallel.
2. A push to `main` also starts a Vercel deployment. Its build repeats the lint and type checks.
3. If the Vercel build fails, the previous version stays live.

The two run separately: Vercel doesn't wait for GitHub Actions.

## How content works

The public page is cached, so visitors don't wait for the database. Saving in the admin refreshes that cache. If the database is unavailable, the site keeps serving the last good page.

## Security

- The admin uses one password and a signed, HTTP-only session cookie that lasts seven days.
- Five wrong passwords block a visitor for 15 minutes.
- Every admin action checks the session on the server and validates its input.
- Upload types are detected from the file contents, not the file name.
- A Content Security Policy and other security headers apply to every page.

## Run it locally

You need [Bun](https://bun.sh).

```bash
git clone https://github.com/Aashish037/Portfolio.git
cd Portfolio
bun install
bun run dev
```

Open <http://localhost:3000>. The website works without any keys and shows its built-in content.

To use the admin, copy `.env.example` to `.env.local` and fill in:

| Name                    | What it is                             |
| ----------------------- | -------------------------------------- |
| `DATABASE_URL`          | Neon Postgres connection string        |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token, for uploads         |
| `ADMIN_PASSWORD`        | Admin password, at least 12 characters |

See the [setup and deployment guide](PRODUCTION_DEPLOYMENT.md) for the remaining steps.

### Commands

| Command             | What it does                    |
| ------------------- | ------------------------------- |
| `bun run dev`       | Starts the site for development |
| `bun run lint`      | Checks the code style           |
| `bun run typecheck` | Checks the types                |
| `bun run build`     | Makes a production build        |

## Where things are

```text
app/            Pages, admin routes and styles
components/     Page sections, drawings and admin forms
lib/            Content schema, database, sign-in and uploads
public/         Default resume and thumbnails
.github/        Automated checks
```

## Contact

[LinkedIn](https://www.linkedin.com/in/asish037/) · [GitHub](https://github.com/Aashish037)
