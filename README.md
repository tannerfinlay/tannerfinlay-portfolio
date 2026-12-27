# tannerfinlay.dev

Personal portfolio with my experience and resume.

**Live site:** [tannerfinlay.dev](https://tannerfinlay.dev)

## Built with

- React, Next.js (App Router), and TypeScript
- Tailwind CSS
- Cloudflare for hosting, with the resume PDF served from a storage bucket

## Run locally

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The resume link needs the Cloudflare bucket, so it won't work locally.

Format the code with `pnpm format`.

## Where things are

- `src/app`: routes, including the resume download (`api`) and link preview image (`og`)
- `src/views`: page content
- `src/components`: shared UI
- `src/data`: experience content

## Hosting notes

**Prefetch loop (fixed 2026-12-26):** after pinning `vercel` to 47.0.4, every open tab re-requested the navbar pages nonstop and nearly used up Cloudflare's daily request limit. Turning off prefetching stopped it. Until the migration below, keep `prefetch={false}` on every `<Link>`, and check the browser's network tab after changing `next` or `vercel`.

**To do: replace `@cloudflare/next-on-pages`**, which is deprecated.

- OpenNext (`@opennextjs/cloudflare`) is Cloudflare's recommended replacement. An earlier attempt was reverted in `1493c2a`.
- A static export is simpler, but `/api` (resume), `/og` (preview image) and the `/` redirect would need replacing.
- Afterwards, remove the `vercel` pin and retest with prefetching on.

## Contact

[LinkedIn](https://www.linkedin.com/in/tannerfinlay) | business@tannerfinlay.dev
