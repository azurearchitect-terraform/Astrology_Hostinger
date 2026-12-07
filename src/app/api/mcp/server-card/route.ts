import { NextResponse } from 'next/server';

export async function GET() {
  const serverCard = {
    $schema: 'https://modelcontextprotocol.io/schema/server-card.json',
    name: 'Tattva Sangam Spiritual Guidance MCP',
    description: 'MCP server and agent-ready endpoint for Tattva Sangam - offering Astrology, Tarot, Vastu Shastra, Tantra, Hoodoo, and Demonology guidance and sacred objects.',
    version: '1.0.0',
    transport: {
      type: 'sse',
      url: 'https://tattvasangam.com/api/mcp',
    },
    capabilities: {
      resources: true,
      tools: true,
      prompts: true,
    },
    provider: {
      name: 'Tattva Sangam',
      url: 'https://tattvasangam.com',
    },
  };

  return NextResponse.json(serverCard, {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
