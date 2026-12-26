# tannerfinlay.dev

Personal portfolio with my experience, projects, and resume.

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

## Where things are

- `app/about` and `app/work`: pages
- `app/assets`: experience and project content
- `app/api/route.ts`: resume download
- `app/components`: shared UI

## Contact

[LinkedIn](https://www.linkedin.com/in/tannerfinlay) | business@tannerfinlay.dev
