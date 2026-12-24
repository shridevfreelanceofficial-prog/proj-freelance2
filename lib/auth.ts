import crypto from 'crypto';

export const ACCESS_COOKIE_NAME = 'site_access';

export function getExpectedToken(): string | null {
  const code = process.env.ACCESS_CODE;
  if (!code) return null;
  return crypto.createHash('sha256').update(`site-gate:${code}`).digest('hex');
}

export function isValidAccessToken(token: string | undefined): boolean {
  const expected = getExpectedToken();
  if (!expected || !token) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyAccessCode(input: string): boolean {
  const code = process.env.ACCESS_CODE;
  if (!code) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(code);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
