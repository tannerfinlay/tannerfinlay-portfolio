import { ImageResponse } from "next/og";

export const runtime = "edge";

export function GET() {
  return new ImageResponse(
    <div tw="flex flex-col w-full h-full justify-center bg-white px-24">
      <div tw="flex text-7xl font-bold tracking-tight">Tanner Finlay</div>
      <div tw="flex mt-6 text-4xl text-neutral-600">
        Frontend & Full Stack Software Engineer
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
    },
  );
}
