import { NextResponse } from "next/server";

export const runtime = "edge";

const RESUME_FILE = "Finlay_Matthew_Resume.pdf";

// The parts of the Cloudflare R2 bucket binding used here
interface ResumeBucket {
  get(key: string): Promise<{
    body: ReadableStream;
    writeHttpMetadata(headers: Headers): void;
  } | null>;
}

export async function GET() {
  try {
    const bucket = process.env.RESUME_BUCKET as unknown as
      ResumeBucket | undefined;

    if (!bucket) {
      return new NextResponse("Bucket missing", { status: 500 });
    }
    const response = await bucket.get(RESUME_FILE);

    if (!response) {
      return new NextResponse("Resume file not found", { status: 404 });
    }

    const headers = new Headers();
    response.writeHttpMetadata(headers);
    headers.set("Content-Type", "application/pdf");
    headers.set("Content-Disposition", 'inline; filename="Resume.pdf"');
    headers.set("Cache-Control", "no-cache, no-store, must-revalidate");

    return new Response(response.body, { headers });
  } catch {
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
