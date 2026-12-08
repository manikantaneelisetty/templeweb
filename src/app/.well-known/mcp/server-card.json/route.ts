import { NextResponse } from "next/server";

export function GET() {
  const card = {
    $schema: "https://modelcontextprotocol.io/schemas/server-card/1.0.json",
    name: "temple-sanctuary-eyeingta",
    version: "1.0.0",
    title: "Temple Sanctuary (eyeingta.in)",
    description:
      "Public information endpoint for Temple Sanctuary in Hyderabad: daily darshan timings, sacred seva offerings, festivals, and visitor details.",
    serverInfo: {
      name: "temple-sanctuary-eyeingta",
      version: "1.0.0",
    },
    endpoint: "https://eyeingta.in/llms.txt",
    transport: {
      type: "streamable-http",
      url: "https://eyeingta.in/llms.txt",
    },
    capabilities: {
      resources: {
        subscribe: false,
        listChanged: false,
      },
      tools: {
        listChanged: false,
      },
      prompts: {
        listChanged: false,
      },
    },
    documentationUrl: "https://eyeingta.in/llms.txt",
    homepageUrl: "https://eyeingta.in",
  };

  return NextResponse.json(card, {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=3600",
    },
  });
}
