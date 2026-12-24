import { NextRequest, NextResponse } from 'next/server';
import {
  ACCESS_COOKIE_NAME,
  getExpectedToken,
  verifyAccessCode,
} from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const code = typeof body.code === 'string' ? body.code : '';

    if (!process.env.ACCESS_CODE) {
      return NextResponse.json(
        { error: 'ACCESS_CODE is not configured in .env.' },
        { status: 500 }
      );
    }

    if (!verifyAccessCode(code)) {
      return NextResponse.json(
        { error: 'Incorrect access code. Please try again.' },
        { status: 401 }
      );
    }

    const token = getExpectedToken()!;
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ACCESS_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ACCESS_COOKIE_NAME);
  return res;
}
