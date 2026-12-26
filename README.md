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

## Contact

[LinkedIn](https://www.linkedin.com/in/tannerfinlay) | business@tannerfinlay.dev
