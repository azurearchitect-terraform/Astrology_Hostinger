import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    name: 'Tattva Sangam Spiritual Guidance MCP',
    status: 'online',
    version: '1.0.0',
    endpoints: {
      sse: 'https://tattvasangam.com/api/mcp',
    },
    capabilities: {
      resources: true,
      tools: true,
      prompts: true,
    },
  });
}

export async function POST() {
  return NextResponse.json({
    jsonrpc: '2.0',
    result: {
      status: 'connected',
    },
  });
}
