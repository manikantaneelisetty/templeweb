import { NextResponse } from "next/server";

export function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "",
    "Sitemap: https://eyeingta.in/sitemap.xml",
    "",
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
