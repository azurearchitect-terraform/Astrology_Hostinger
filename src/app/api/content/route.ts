import { NextRequest, NextResponse } from 'next/server';

let content = {
  note: 'Keep your words soft this week. Mercury asks for patience.',
  aries: 'Energy is high today. Start the task you have been avoiding; avoid arguments after sunset.',
  taurus: 'Steady progress. Good day for practical matters.',
  gemini: 'Social energy high. Good for communication.',
  cancer: 'Emotions run deep. Focus on home and family.',
  leo: 'Confidence shines. Good for creative projects.',
  virgo: 'Attention to detail. Organize your space.',
  libra: 'Social harmony. Good for relationships.',
  scorpio: 'Deep transformation. Intense energy.',
  sagittarius: 'Philosophy and learning. Explore new ideas.',
  capricorn: 'Ambition pays off. Strategic thinking.',
  aquarius: 'Innovative thinking. Group activities.',
  pisces: 'Intuitive day. Trust your feelings.',
};

export async function GET() {
  return NextResponse.json(content);
}

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();
    content = { ...content, ...data };
    return NextResponse.json(content);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}