import { NextRequest, NextResponse } from 'next/server';
import { execFileSync } from 'child_process';
import path from 'path';

interface SingleChartRequest {
  name?: string;
  dob: string;    // YYYY-MM-DD
  tob: string;    // HH:MM
  place?: string; // City, Country
  lat?: number;
  lon?: number;
  timezone?: string;
}

export async function POST(req: NextRequest) {
  try {
    const data: SingleChartRequest = await req.json();

    if (!data.dob || !data.tob) {
      return NextResponse.json({ error: 'Date of birth and time of birth are required' }, { status: 400 });
    }

    const pythonScript = path.join(process.cwd(), 'src', 'lib', 'swisseph_single.py');
    const input = JSON.stringify(data);

    // Configure Python path via environment variable or default system python/python3
    const pythonPath = process.env.PYTHON_PATH || 'python';

    let result: string;
    try {
      result = execFileSync(pythonPath, [pythonScript], {
        input,
        encoding: 'utf8',
        maxBuffer: 10 * 1024 * 1024,
        timeout: 10000,
      });
    } catch (execErr: any) {
      console.error('Python Swiss Ephemeris execution failed:', execErr.message || execErr);
      return NextResponse.json({
        error: 'Astronomical calculation failed. Ensure Python and pyswisseph are installed and PYTHON_PATH is configured.'
      }, { status: 500 });
    }

    const parsed = JSON.parse(result);
    if (parsed.error) {
      return NextResponse.json({ error: parsed.error }, { status: 500 });
    }

    return NextResponse.json(parsed, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Calculation failed' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Swiss Ephemeris Kundli API',
    endpoints: ['POST /api/kundli'],
  });
}
